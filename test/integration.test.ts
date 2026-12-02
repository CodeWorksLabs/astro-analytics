import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import type { AstroIntegration } from "astro";
import astroAnalytics from "../src/index.ts";
import { starlightAnalytics } from "../src/starlight/index.ts";
import {
  createBootstrapScript,
  createFathomBootstrapScript,
  createGoogleAnalyticsBootstrapScript,
  createMatomoBootstrapScript,
  createPlausibleBootstrapScript,
  createUmamiBootstrapScript,
  FATHOM_SCRIPT_ID,
} from "../src/runtime.ts";

type SetupHook = NonNullable<AstroIntegration["hooks"]["astro:config:setup"]>;
type SetupContext = Parameters<SetupHook>[0];

function injectedBy(integration: ReturnType<typeof astroAnalytics>, command: SetupContext["command"] = "build"): string[] {
  const injected: string[] = [];
  integration.hooks["astro:config:setup"]?.({
    command,
    injectScript(stage, content) { injected.push(`${stage}:${content}`); },
  } as SetupContext);
  return injected;
}

function harness(router = false) {
  const appended: Record<string, any>[] = [];
  const listeners = new Map<string, Array<() => void>>();
  const windowListeners = new Map<string, Array<(event: any) => void>>();
  const document = {
    title: "Home",
    referrer: "https://referrer.example/start",
    prerendering: false,
    addEventListener(name: string, listener: () => void) {
      listeners.set(name, [...(listeners.get(name) ?? []), listener]);
    },
    removeEventListener(name: string, listener: () => void) {
      listeners.set(name, (listeners.get(name) ?? []).filter((candidate) => candidate !== listener));
    },
    querySelector(selector: string) {
      return router && selector === '[name="astro-view-transitions-enabled"]' ? {} : null;
    },
    createElement(tag: string) {
      assert.equal(tag, "script");
      const attributes: Record<string, string> = {};
      const scriptListeners = new Map<string, Array<() => void>>();
      return {
        async: true, defer: false, id: "", src: "", isConnected: false,
        addEventListener(name: string, listener: () => void) {
          scriptListeners.set(name, [...(scriptListeners.get(name) ?? []), listener]);
        },
        dispatch(name: string) { for (const listener of scriptListeners.get(name) ?? []) listener(); },
        getAttribute(name: string) { return attributes[name] ?? null; },
        setAttribute(name: string, value: string) { attributes[name] = value; },
        remove() { this.isConnected = false; },
        attributes,
      };
    },
    getElementById(id: string) { return appended.find((item) => item.id === id && item.isConnected) ?? null; },
    head: { appendChild(script: Record<string, any>) { script.isConnected = true; appended.push(script); } },
  };
  const context = vm.createContext({
    URL,
    console,
    document,
    location: { href: "https://example.test/" },
    addEventListener(name: string, listener: (event: any) => void) {
      windowListeners.set(name, [...(windowListeners.get(name) ?? []), listener]);
    },
    removeEventListener(name: string, listener: (event: any) => void) {
      windowListeners.set(name, (windowListeners.get(name) ?? []).filter((candidate) => candidate !== listener));
    },
  });
  const emit = (name: string) => { for (const listener of [...(listeners.get(name) ?? [])]) listener(); };
  const emitWindow = (name: string, event: object) => {
    for (const listener of [...(windowListeners.get(name) ?? [])]) listener(event);
  };
  return { appended, context, document, emit, emitWindow, listeners, windowListeners };
}

const run = (script: string, context: vm.Context) => vm.runInContext(script, context, { timeout: 1_000 });

const consentFixtures = [
  { name: "fathom", siteId: "ABCDEFG" },
  { name: "plausible", scriptSrc: "https://fake.example/plausible.js" },
  { name: "google-analytics", measurementId: "G-TEST123", pageviews: "astro", historyPageviewsDisabled: true },
  { name: "matomo", trackerUrl: "https://fake.example/matomo.php", siteId: "1", eventCategory: "Test" },
  { name: "umami", scriptSrc: "https://fake.example/umami.js", websiteId: "e676c9b4-11e4-4ef1-a4d7-87001773e9f2" },
] as const;

function consentScript(provider: typeof consentFixtures[number], mode: "immediate" | "deferred" | "external", starlight = false) {
  const config = {
    providers: [{ ...provider, consent: { mode } }],
    events: true,
    blockedQueryParameters: ["token"],
  };
  let integration = astroAnalytics(config);
  if (starlight) starlightAnalytics(config).hooks["config:setup"]?.({
    addIntegration(value: AstroIntegration) { integration = value; },
  } as never);
  return injectedBy(integration)[0]!.slice(5);
}

function readyFixture(h: ReturnType<typeof harness>, name: string) {
  const calls: unknown[] = [];
  h.context.fathom = { trackPageview: (...args: unknown[]) => calls.push(args), trackEvent: (...args: unknown[]) => calls.push(args) };
  if (name === "plausible") {
    const vendor: any = (...args: unknown[]) => calls.push(args);
    vendor.l = true;
    h.context.plausible = vendor;
  }
  h.context.umami = { track: (factory: (payload: object) => object) => calls.push(factory({})) };
  h.appended.at(-1)!.dispatch("load");
  return calls;
}

for (const provider of consentFixtures) {
  test(`${provider.name}: BFCache restores count completed visits while respecting consent and URL policy`, () => {
    const h = harness();
    const code = consentScript(provider, "deferred");
    run(code, h.context);
    h.emitWindow("pageshow", { persisted: false });
    assert.equal(h.appended.length, 0);
    h.context.astroAnalytics.setConsent("granted");
    const calls = readyFixture(h, provider.name);
    const commands = h.context.dataLayer ?? h.context._paq;
    const views = () => provider.name === "google-analytics"
      ? commands.filter((args: ArrayLike<unknown>) => args[0] === "event" && args[1] === "page_view").length
      : provider.name === "matomo"
        ? commands.filter((args: unknown[]) => args[0] === "trackPageView").length
        : calls.length;
    assert.equal(views(), 1);
    h.emitWindow("pageshow", { persisted: false });
    assert.equal(views(), 1);
    h.emitWindow("pageshow", { persisted: true });
    h.emitWindow("pageshow", { persisted: true });
    assert.equal(views(), 3);
    assert.equal(h.appended.length, 1);
    h.context.astroAnalytics.setConsent("denied");
    h.emitWindow("pageshow", { persisted: true });
    assert.equal(views(), 3);
    h.context.astroAnalytics.setConsent("granted");
    assert.equal(views(), 4);
    h.context.location.href = "https://example.test/private?token=SECRET";
    h.emitWindow("pageshow", { persisted: true });
    assert.equal(views(), 4);
    h.context.location.href = "https://example.test/clean";
    h.emitWindow("pageshow", { persisted: true });
    assert.equal(views(), 5);
    h.appended[0]!.dispatch("error");
    assert.equal(h.windowListeners.get("pageshow")?.length, 0);
    h.emitWindow("pageshow", { persisted: true });
    assert.equal(views(), 5);
  });
  for (const mode of ["deferred", "external"] as const) {
    test(`${provider.name} ${mode}: blocked initial document starts no client or vendor`, () => {
      const h = harness(true);
      h.context.location.href = "https://example.test/?token=SECRET";
      run(consentScript(provider, mode, true), h.context);
      assert.equal(h.context.astroAnalytics, undefined);
      assert.equal(h.appended.length, 0);
      h.context.location.href = "https://example.test/clean";
      h.emit("astro:page-load");
      const client = run("astroAnalytics", h.context);
      assert.equal(client.consent()[provider.name], "pending");
      assert.equal(h.appended.length, 0);
      client.setConsent("granted");
      assert.equal(h.appended.length, 1);
    });
    test(`${provider.name} ${mode}: grant stays zero-load while blocked and resumes on allowed completion`, () => {
      for (const router of [false, true]) {
        const h = harness(router);
        run(consentScript(provider, mode, router), h.context);
        h.emit("astro:before-preparation");
        h.context.location.href = "https://example.test/private?token=SECRET";
        h.emit("astro:page-load");
        assert.equal(h.context.astroAnalytics.setConsent("granted").ok, true);
        h.context.astroAnalytics.setConsent("granted");
        assert.equal(h.appended.length, 0);
        for (const global of ["gtag", "dataLayer", "plausible", "_paq", "umami"]) assert.equal(h.context[global], undefined);
        assert.equal(h.context.astroAnalytics.track("blocked").ok, false);
        h.emit("astro:before-preparation");
        h.context.location.href = "https://example.test/clean";
        assert.equal(h.appended.length, 0);
        h.emit("astro:page-load");
        assert.equal(h.appended.length, 1);
        readyFixture(h, provider.name);
        assert.equal(h.context.astroAnalytics.status()[provider.name], "ready");
        assert.equal(h.context.astroAnalytics.track("allowed").ok, true);
        assert.equal(JSON.stringify(h.context.dataLayer ?? h.context._paq ?? []).includes("SECRET"), false);
      }
    });
  }

  test(`${provider.name}: denial survives errors and matching bootstrap retries`, () => {
    const h = harness(true);
    const code = consentScript(provider, "immediate", true);
    run(code, h.context);
    assert.equal(h.appended.length, 1);
    assert.equal(h.context.astroAnalytics.setConsent("denied").ok, true);
    h.appended[0]!.dispatch("error");
    for (let attempt = 0; attempt < 3; attempt++) {
      run(code, h.context);
      assert.equal(h.appended.length, 1);
      assert.equal(h.context.astroAnalytics.consent()[provider.name], "denied");
      assert.equal(h.context.astroAnalytics.track("after_denial").reason, "consent-denied");
    }
    assert.equal(h.context.astroAnalytics.setConsent("granted").ok, true);
    assert.equal(h.appended.length, 2);
  });

  test(`${provider.name}: withdrawal blocks loaded dispatch until explicit regrant`, () => {
    const h = harness(true);
    run(consentScript(provider, "immediate", true), h.context);
    const calls = readyFixture(h, provider.name);
    h.emit("astro:page-load");
    assert.equal(h.context.astroAnalytics.track("before_denial").ok, true);
    assert.equal(h.context.astroAnalytics.setConsent("denied").ok, true);
    const count = () => calls.length + (h.context.dataLayer?.length ?? 0) + (h.context._paq?.length ?? 0);
    const deniedCount = count();
    h.context.location.href = "https://example.test/withdrawn";
    h.emit("astro:page-load");
    assert.equal(h.context.astroAnalytics.track("after_denial").reason, "consent-denied");
    h.context.astroAnalytics.setConsent("denied");
    assert.equal(count(), deniedCount);
    h.context.astroAnalytics.setConsent("granted");
    assert.equal(h.context.astroAnalytics.track("after_regrant").ok, true);
    const resumedCount = count();
    assert.ok(resumedCount > deniedCount);
    h.context.astroAnalytics.setConsent("granted");
    assert.equal(count(), resumedCount);
    assert.equal(h.appended.length, 1);
  });

  test(`${provider.name}: grant during navigation or prerendering waits for activation`, () => {
    const h = harness(true);
    run(consentScript(provider, "deferred"), h.context);
    h.document.prerendering = true;
    h.emit("astro:before-preparation");
    h.context.astroAnalytics.setConsent("granted");
    assert.equal(h.appended.length, 0);
    h.emit("astro:page-load");
    assert.equal(h.appended.length, 0);
    h.document.prerendering = false;
    h.emit("prerenderingchange");
    assert.equal(h.appended.length, 1);
  });
}

test("Google local denial wins when vendor notification is missing, replaced or throws", () => {
  for (const fault of ["missing", "replaced", "throwing"] as const) {
    const h = harness(true);
    run(consentScript(consentFixtures[2], "immediate"), h.context);
    h.appended[0]!.dispatch("load");
    h.emit("astro:page-load");
    const original = h.context.gtag;
    const originalPush = h.context.dataLayer.push;
    if (fault === "missing") delete h.context.gtag;
    else if (fault === "throwing") h.context.dataLayer.push = () => { throw new Error("vendor failed"); };
    else h.context.gtag = () => {};
    assert.equal(h.context.astroAnalytics.setConsent("denied").ok, true);
    h.context.gtag = original;
    h.context.dataLayer.push = originalPush;
    const commandCount = h.context.dataLayer.length;
    h.context.location.href = "https://example.test/withdrawn";
    h.emit("astro:page-load");
    assert.equal(h.context.astroAnalytics.status()["google-analytics"], "consent-denied");
    assert.equal(h.context.astroAnalytics.track("after_denial").reason, "consent-denied");
    assert.equal(h.context.dataLayer.length, commandCount);
    h.context.astroAnalytics.setConsent("granted");
    assert.equal(h.context.astroAnalytics.track("after_regrant").ok, true);
  }
});

test("Google recovery applies the explicit retained grant after configured consent defaults", () => {
  const h = harness(true);
  const code = injectedBy(astroAnalytics({
    providers: [{ ...consentFixtures[2], consent: { mode: "immediate", initial: { analyticsStorage: "denied", adStorage: "denied" } } }],
    events: true,
  }))[0]!.slice(5);
  run(code, h.context);
  h.context.astroAnalytics.setConsent("denied");
  h.appended[0]!.dispatch("error");
  run(code, h.context);
  assert.equal(h.appended.length, 1);
  h.context.astroAnalytics.setConsent("granted");
  assert.equal(h.appended.length, 2);
  const commands = h.context.dataLayer.map((args: ArrayLike<unknown>) => Array.from(args));
  assert.equal(commands[0][1], "default");
  assert.equal(commands[0][2].analytics_storage, "denied");
  assert.equal(commands[1][1], "update");
  assert.equal(commands[1][2].analytics_storage, "granted");
  assert.equal(commands[2][0], "js");
});

test("Astro integration injects once with all five providers", () => {
  const integration = astroAnalytics({
    providers: [
      { name: "fathom", siteId: "ABCDEFG" },
      { name: "plausible", scriptSrc: "https://plausible.example/script.js" },
      { name: "google-analytics", measurementId: "G-TEST123", consent: { mode: "immediate" } },
      { name: "matomo", trackerUrl: "https://analytics.example/matomo.php", siteId: "1", eventCategory: "Astro" },
      { name: "umami", websiteId: "e676c9b4-11e4-4ef1-a4d7-87001773e9f2", scriptSrc: "https://analytics.example/script.js" },
    ],
    events: true,
  });
  const injected = injectedBy(integration);
  assert.equal(injected.length, 1);
  assert.match(injected[0]!, /fathom/);
  assert.match(injected[0]!, /plausible/);
  assert.match(injected[0]!, /google-analytics/);
  assert.match(injected[0]!, /matomo/);
  assert.match(injected[0]!, /umami/);
  assert.equal(injectedBy(integration).length, 0);
});

test("environment and disabled-provider policy suppress injection", () => {
  assert.deepEqual(injectedBy(astroAnalytics({ providers: false })), []);
  assert.deepEqual(injectedBy(astroAnalytics({ providers: [{ name: "fathom", siteId: "ABCDEFG" }] }), "dev"), []);
});

test("plain Astro pageview-only output keeps the consent client", () => {
  const h = harness();
  const injected = injectedBy(astroAnalytics({
    providers: [{ name: "fathom", siteId: "ABCDEFG", consent: { mode: "deferred" } }],
    events: false,
  }))[0]!.slice(5);
  run(injected, h.context);
  assert.equal(h.context.astroAnalytics.consent().fathom, "pending");
  assert.equal(h.appended.length, 0);
  assert.equal(h.context.astroAnalytics.setConsent("granted").ok, true);
  assert.equal(h.appended.length, 1);
  assert.equal(h.context.astroAnalytics.track("disabled-event").providers.fathom.reason, "adapter-not-loaded");
});

test("blocked initial routes do not create a client or provider script", () => {
  const h = harness(true);
  h.context.location.href = "https://example.test/?preview=yes";
  const injected = injectedBy(astroAnalytics({
    providers: [{ name: "fathom", siteId: "ABCDEFG" }],
    events: true,
    blockedQueryParameters: ["preview"],
  }))[0]!.slice(5);
  run(injected, h.context);
  assert.equal(h.context.astroAnalytics, undefined);
  assert.equal(h.appended.length, 0);
  h.context.location.href = "https://example.test/clean";
  h.emit("astro:page-load");
  assert.equal(h.appended.length, 1);
  assert.deepEqual(Array.from((h.context.astroAnalytics as any).providers), ["fathom"]);
});

test("Fathom loads official attributes and tracks completed routes and events", () => {
  const h = harness();
  const pageviews: unknown[] = [];
  const events: unknown[] = [];
  run(createBootstrapScript({ events: true, providers: ["fathom"], runtimeToken: "token" }), h.context);
  run(createFathomBootstrapScript({ events: true, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
  const script = h.appended[0]!;
  assert.equal(script.id, FATHOM_SCRIPT_ID);
  assert.equal(script.attributes["data-site"], "ABCDEFG");
  h.context.fathom = { trackPageview(value: unknown) { pageviews.push(value); }, trackEvent(...args: unknown[]) { events.push(args); } };
  script.dispatch("load");
  assert.equal(pageviews.length, 1);
  assert.equal(h.context.astroAnalytics.track("signup", { _value: 250 }).providers.fathom.ok, true);
  assert.equal(events.length, 1);
  h.context.location.href = "https://example.test/next";
  h.document.title = "Next";
  h.emit("astro:page-load");
  assert.equal(pageviews.length, 2);
  assert.equal(h.context.astroAnalytics.setConsent("denied").providers.fathom, "denied");
  assert.equal(h.context.astroAnalytics.track("after-withdrawal").reason, "consent-denied");
  h.context.location.href = "https://example.test/withdrawn";
  h.emit("astro:page-load");
  assert.equal(pageviews.length, 2);
  assert.equal(h.context.astroAnalytics.setConsent("granted").providers.fathom, "granted");
  assert.equal(pageviews.length, 3);
  h.context.astroAnalytics.setConsent("granted");
  assert.equal(pageviews.length, 3);
});

test("ClientRouter pageviews wait for Astro page-load and preserve virtual referrers", () => {
  const h = harness(true);
  const pageviews: any[] = [];
  run(createFathomBootstrapScript({ events: false, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
  h.context.fathom = { trackPageview(value: unknown) { pageviews.push(value); } };
  h.appended[0]!.dispatch("load");
  assert.equal(pageviews.length, 0);
  h.emit("astro:page-load");
  h.context.location.href = "https://example.test/next";
  h.emit("astro:before-preparation");
  assert.equal(pageviews.length, 1);
  h.emit("astro:page-load");
  assert.equal(pageviews[1].referrer, "https://example.test/");
});

test("deferred and external consent load no vendor until grant", () => {
  for (const consentMode of ["deferred", "external"] as const) {
    const h = harness();
    run(createBootstrapScript({ events: true, providers: ["fathom"], runtimeToken: "token" }), h.context);
    run(createFathomBootstrapScript({ consentMode, events: true, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
    assert.equal(h.appended.length, 0);
    assert.equal(h.context.astroAnalytics.consent().fathom, "pending");
    assert.equal(h.context.astroAnalytics.status().fathom, "consent-pending");
    assert.equal(h.context.astroAnalytics.track("signup").reason, "consent-pending");
    assert.equal(h.context.astroAnalytics.setConsent("denied").providers.fathom, "denied");
    assert.equal(h.context.astroAnalytics.setConsent("denied").providers.fathom, "denied");
    assert.equal(h.appended.length, 0);
    assert.equal(h.context.astroAnalytics.status().fathom, "consent-denied");
    assert.equal(h.context.astroAnalytics.track("signup").reason, "consent-denied");
    assert.equal(h.context.astroAnalytics.setConsent("granted").providers.fathom, "granted");
    assert.equal(h.appended.length, 1);
  }
});

test("Plausible configures manual pageviews and bounded props", () => {
  const h = harness();
  run(createBootstrapScript({ events: true, providers: ["plausible"], runtimeToken: "token" }), h.context);
  run(createPlausibleBootstrapScript({ events: true, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://plausible.example/script.js" }), h.context);
  const script = h.appended[0]!;
  const options = h.context.plausible.o;
  const queue = h.context.plausible.q;
  const plausible: any = (...args: unknown[]) => queue.push(args);
  plausible.l = true;
  h.context.plausible = plausible;
  script.dispatch("load");
  assert.equal(options.autoCapturePageviews, false);
  assert.equal(h.context.astroAnalytics.track("signup", { plan: "pro" }).ok, true);
  assert.equal(queue.some((call: unknown[]) => call[0] === "pageview"), true);
});

test("Plausible does not accept its bootstrap queue as loaded vendor readiness", () => {
  const h = harness();
  run(createBootstrapScript({ events: true, providers: ["plausible"], runtimeToken: "token" }), h.context);
  run(createPlausibleBootstrapScript({ events: true, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://plausible.example/script.js" }), h.context);
  h.appended[0]!.dispatch("load");
  assert.equal(h.appended[0]!.isConnected, false);
  assert.equal(h.context.astroAnalytics.status().plausible, "adapter-not-loaded");
});

test("GA4 provider-owned mode keeps the ordinary config pageview", () => {
  const h = harness(true);
  run(createBootstrapScript({ events: true, providers: ["google-analytics"], runtimeToken: "token" }), h.context);
  run(createGoogleAnalyticsBootstrapScript({ consentInitial: { analyticsStorage: "granted", adStorage: "denied" }, consentMode: "immediate", events: true, measurementId: "G-TEST123", pageviews: "provider", runtimeToken: "token", scriptSrc: "https://www.googletagmanager.com/gtag/js?id=G-TEST123" }), h.context);
  h.appended[0]!.dispatch("load");
  const consentCommand = h.context.dataLayer.find((call: ArrayLike<unknown>) => call[0] === "consent");
  assert.equal(Array.isArray(consentCommand), false);
  assert.equal(Object.prototype.toString.call(consentCommand), "[object Arguments]");
  assert.equal(consentCommand[1], "default");
  const configCommand = h.context.dataLayer.find((call: any[]) => call[0] === "config");
  assert.equal(Object.hasOwn(configCommand[2], "send_page_view"), false);
  h.emit("astro:page-load");
  h.context.location.href = "https://example.test/next";
  h.emit("astro:page-load");
  assert.equal(h.context.dataLayer.some((call: any[]) => call[0] === "event" && call[1] === "page_view"), false);
  assert.equal(h.context.astroAnalytics.track("signup", { plan: "pro" }).ok, true);
});

test("GA4 Astro-owned mode disables the config pageview", () => {
  for (const pageviews of ["astro"] as const) {
    const h = harness(true);
    run(createBootstrapScript({ events: false, providers: ["google-analytics"], runtimeToken: "token" }), h.context);
    run(createGoogleAnalyticsBootstrapScript({ consentMode: "immediate", events: false, measurementId: "G-TEST123", pageviews, runtimeToken: "token", scriptSrc: "https://www.googletagmanager.com/gtag/js?id=G-TEST123" }), h.context);
    const configCommand = h.context.dataLayer.find((call: any[]) => call[0] === "config");
    assert.equal(configCommand[2].send_page_view, false);
    h.appended[0]!.dispatch("load");
    h.emit("astro:page-load");
    const manual = h.context.dataLayer.filter((call: any[]) => call[0] === "event" && call[1] === "page_view");
    assert.equal(manual.length, 1);
  }
});

test("GA4 basic consent grants without reload and updates on withdrawal", () => {
  const h = harness(true);
  run(createBootstrapScript({ events: true, providers: ["google-analytics"], runtimeToken: "token" }), h.context);
  run(createGoogleAnalyticsBootstrapScript({ consentMode: "deferred", events: true, measurementId: "G-TEST123", pageviews: "astro", runtimeToken: "token", scriptSrc: "https://www.googletagmanager.com/gtag/js?id=G-TEST123" }), h.context);
  h.emit("astro:page-load");
  assert.equal(h.appended.length, 0);
  assert.equal(h.context.gtag, undefined);
  assert.equal(h.context.astroAnalytics.setConsent("denied").providers["google-analytics"], "denied");
  assert.equal(h.appended.length, 0);
  assert.equal(h.context.astroAnalytics.setConsent("granted").providers["google-analytics"], "granted");
  assert.equal(h.appended.length, 1);
  assert.equal(h.context.dataLayer.filter((call: any[]) => call[0] === "consent" && call[1] === "default").length, 1);
  assert.equal(h.context.dataLayer.filter((call: any[]) => call[0] === "consent" && call[1] === "update").length, 1);
  h.appended[0]!.dispatch("load");
  assert.equal(h.context.dataLayer.filter((call: any[]) => call[0] === "event" && call[1] === "page_view").length, 1);
  assert.equal(h.context.astroAnalytics.track("signup").ok, true);
  assert.equal(h.context.astroAnalytics.setConsent("denied").providers["google-analytics"], "denied");
  assert.equal(h.context.astroAnalytics.setConsent("denied").providers["google-analytics"], "denied");
  assert.equal(h.context.dataLayer.filter((call: any[]) => call[0] === "consent" && call[1] === "update").length, 2);
  assert.equal(h.context.astroAnalytics.track("after_withdrawal").reason, "consent-denied");
  h.context.location.href = "https://example.test/after-withdrawal";
  h.emit("astro:page-load");
  assert.equal(h.context.dataLayer.filter((call: any[]) => call[0] === "event" && call[1] === "page_view").length, 1);
  assert.equal(h.context.astroAnalytics.setConsent("granted").providers["google-analytics"], "granted");
  assert.equal(h.context.dataLayer.filter((call: any[]) => call[0] === "event" && call[1] === "page_view").length, 2);
});

test("Matomo maintains route context in pageview-none mode", () => {
  const h = harness();
  run(createBootstrapScript({ events: true, providers: ["matomo"], runtimeToken: "token" }), h.context);
  run(createMatomoBootstrapScript({ eventCategory: "Astro", events: true, pageviews: "none", runtimeToken: "token", scriptSrc: "https://analytics.example/matomo.js", siteId: "1", trackerUrl: "https://analytics.example/matomo.php" }), h.context);
  h.appended[0]!.dispatch("load");
  assert.equal(h.context._paq.some((command: unknown[]) => command[0] === "trackPageView"), false);
  assert.equal(h.context._paq.some((command: unknown[]) => command[0] === "setCustomUrl"), true);
  assert.equal(h.context.astroAnalytics.track("signup", { _name: "Plan", _value: 2 }).ok, true);
  assert.equal(h.context._paq.some((command: unknown[]) => command[0] === "trackEvent"), true);
});

test("Umami disables automatic pageviews and receives route-aware payload factories", () => {
  const h = harness();
  const payloads: any[] = [];
  run(createBootstrapScript({ events: true, providers: ["umami"], runtimeToken: "token" }), h.context);
  run(createUmamiBootstrapScript({ events: true, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://analytics.example/script.js", websiteId: "e676c9b4-11e4-4ef1-a4d7-87001773e9f2" }), h.context);
  const script = h.appended[0]!;
  assert.equal(script.attributes["data-auto-pageview"], "false");
  h.context.umami = { track(factory: (payload: object) => object) { payloads.push(factory({ hostname: "example.test" })); } };
  script.dispatch("load");
  assert.equal(payloads[0].url, "https://example.test/");
  assert.equal(h.context.astroAnalytics.track("signup", { plan: "pro" }).ok, true);
  assert.equal(payloads[1].name, "signup");
});

test("Umami accepts four-place decimals without rounding over-precision and preserves fanout", () => {
  const h = harness();
  const payloads: any[] = [];
  let fathomCalls = 0;
  run(createBootstrapScript({ events: true, providers: ["fathom", "umami"], runtimeToken: "token" }), h.context);
  run(createFathomBootstrapScript({ events: true, pageviews: "none", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
  run(createUmamiBootstrapScript({ events: true, pageviews: "none", runtimeToken: "token", scriptSrc: "https://analytics.example/script.js", websiteId: "e676c9b4-11e4-4ef1-a4d7-87001773e9f2" }), h.context);
  h.context.fathom = { trackEvent() { fathomCalls += 1; } };
  h.context.umami = { track(factory: (payload: object) => object) { payloads.push(factory({})); } };
  for (const script of h.appended) script.dispatch("load");
  for (const amount of [0, -0, 0.07, -0.07, 0.0003, -0.0003, 1.2345, -1.2345, 10_000, 1e21]) {
    const before = payloads.length;
    const result = h.context.astroAnalytics.track("purchase", { amount });
    assert.equal(result.ok, true, `valid amount ${amount}`);
    assert.equal(result.providers.umami.ok, true);
    assert.equal(payloads.length, before + 1);
    assert.equal(payloads.at(-1).data.amount, amount);
  }
  for (const amount of [1.23456, -1.23456, 0.00001, 0.07000000000000002]) {
    const before = payloads.length;
    const callsBefore = fathomCalls;
    const result = h.context.astroAnalytics.track("purchase", { amount });
    assert.equal(result.ok, false, `over-precision amount ${amount}`);
    assert.equal(result.providers.umami.reason, "invalid-event");
    assert.equal(result.providers.fathom.ok, true);
    assert.equal(payloads.length, before);
    assert.equal(fathomCalls, callsBefore + 1);
    assert.equal("reason" in result, false);
  }
  for (const amount of [Number.NaN, Infinity, -Infinity]) {
    const before = payloads.length;
    const callsBefore = fathomCalls;
    assert.equal(h.context.astroAnalytics.track("purchase", { amount }).reason, "invalid-event");
    assert.equal(payloads.length, before);
    assert.equal(fathomCalls, callsBefore);
  }
});

test("multi-provider client keeps independent outcomes", () => {
  const h = harness();
  run(createBootstrapScript({ events: true, providers: ["fathom", "plausible"], runtimeToken: "token" }), h.context);
  run(createFathomBootstrapScript({ consentMode: "deferred", events: true, pageviews: "none", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
  run(createPlausibleBootstrapScript({ events: true, pageviews: "none", runtimeToken: "token", scriptSrc: "https://plausible.example/script.js" }), h.context);
  const plausible: any = (...args: unknown[]) => h.context.plausibleCalls = [...(h.context.plausibleCalls ?? []), args];
  plausible.l = true;
  h.context.plausible = plausible;
  h.appended[0]!.dispatch("load");
  const result = h.context.astroAnalytics.track("signup");
  assert.equal(result.ok, false);
  assert.equal(result.providers.fathom.ok, false);
  assert.equal(result.providers.fathom.reason, "consent-pending");
  assert.equal(result.providers.plausible.ok, true);
  assert.equal("reason" in result, false);
});

test("one consent decision activates every supported provider idempotently", () => {
  const h = harness();
  const providers = ["fathom", "plausible", "google-analytics", "matomo", "umami"];
  run(createBootstrapScript({ events: true, providers, runtimeToken: "token" }), h.context);
  run(createFathomBootstrapScript({ consentMode: "deferred", events: true, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
  run(createPlausibleBootstrapScript({ consentMode: "deferred", events: true, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://plausible.example/script.js" }), h.context);
  run(createGoogleAnalyticsBootstrapScript({ consentMode: "deferred", events: true, measurementId: "G-TEST123", pageviews: "provider", runtimeToken: "token", scriptSrc: "https://www.googletagmanager.com/gtag/js?id=G-TEST123" }), h.context);
  run(createMatomoBootstrapScript({ consentMode: "deferred", eventCategory: "Astro", events: true, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://analytics.example/matomo.js", siteId: "1", trackerUrl: "https://analytics.example/matomo.php" }), h.context);
  run(createUmamiBootstrapScript({ consentMode: "deferred", events: true, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://analytics.example/script.js", websiteId: "e676c9b4-11e4-4ef1-a4d7-87001773e9f2" }), h.context);
  assert.equal(h.appended.length, 0);
  assert.equal(h.context.gtag, undefined);
  assert.equal(h.context.plausible, undefined);
  assert.equal(h.context._paq, undefined);
  assert.deepEqual(Array.from(Object.values(h.context.astroAnalytics.consent())), providers.map(() => "pending"));
  h.context.astroAnalytics.setConsent("denied");
  assert.equal(h.appended.length, 0);
  assert.deepEqual(Array.from(Object.values(h.context.astroAnalytics.consent())), providers.map(() => "denied"));
  h.context.astroAnalytics.setConsent("granted");
  assert.equal(h.appended.length, 5);
  h.context.astroAnalytics.setConsent("granted");
  assert.equal(h.appended.length, 5);
  assert.deepEqual(Array.from(Object.values(h.context.astroAnalytics.consent())), providers.map(() => "granted"));
});

test("direct browser events enforce the same property-record boundary", () => {
  const h = harness();
  const received: unknown[] = [];
  run(createBootstrapScript({ events: true, providers: ["fathom"], runtimeToken: "token" }), h.context);
  run(createFathomBootstrapScript({ events: true, pageviews: "none", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
  h.context.fathom = { trackEvent(...args: unknown[]) { received.push(args); } };
  h.appended[0]!.dispatch("load");

  const invalid = [new Date(), new Map(), new Set(), /value/, Object("value"), [], null];
  for (const properties of invalid) {
    assert.equal(h.context.astroAnalytics.track("event", properties).reason, "invalid-event");
  }
  const symbolBag = { [Symbol("hidden")]: "value" };
  const nonEnumerableBag = {};
  Object.defineProperty(nonEnumerableBag, "hidden", { enumerable: false, value: "value" });
  const accessorBag = {};
  Object.defineProperty(accessorBag, "value", { enumerable: true, get: () => "value" });
  const fakeObjectPrototype = Object.create(null);
  Object.defineProperty(fakeObjectPrototype, "constructor", {
    configurable: true,
    value: function Object() {},
    writable: true,
  });
  const customPrototypeBag = Object.assign(Object.create(fakeObjectPrototype), { plan: "pro" });
  const borrowedConstructorBag = Object.assign(Object.create(
    Object.defineProperty(Object.create(null), "constructor", { value: Object }),
  ), { plan: "pro" });
  for (const properties of [symbolBag, nonEnumerableBag, accessorBag, customPrototypeBag, borrowedConstructorBag]) {
    assert.equal(h.context.astroAnalytics.track("event", properties).reason, "invalid-event");
  }
  const nullPrototype = Object.assign(Object.create(null), { plan: "pro" });
  assert.equal(h.context.astroAnalytics.track("event", nullPrototype).ok, true);
  assert.equal(h.context.astroAnalytics.track("event", { plan: "pro" }).ok, true);
  assert.equal(received.length, 2);
});

test("script errors clean owned state and permit a clean retry", () => {
  const h = harness();
  const options = { events: false, pageviews: "provider" as const, runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" };
  run(createFathomBootstrapScript(options), h.context);
  h.appended[0]!.dispatch("error");
  assert.equal(h.appended[0]!.isConnected, false);
  run(createFathomBootstrapScript(options), h.context);
  assert.equal(h.appended.length, 2);
  assert.equal(h.appended[1]!.isConnected, true);
});

test("vendor pageview exceptions are contained and the completed route is retried", () => {
  const h = harness();
  let attempts = 0;
  run(createFathomBootstrapScript({ events: false, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
  h.context.fathom = { trackPageview() { attempts += 1; if (attempts === 1) throw new Error("temporary"); } };
  assert.doesNotThrow(() => h.appended[0]!.dispatch("load"));
  assert.equal(attempts, 1);
  run(createFathomBootstrapScript({ events: false, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
  assert.equal(attempts, 2);
});

test("prerendered completions wait for activation", () => {
  const h = harness();
  h.document.prerendering = true;
  let calls = 0;
  run(createFathomBootstrapScript({ events: false, pageviews: "provider", runtimeToken: "token", scriptSrc: "https://cdn.usefathom.com/script.js", siteId: "ABCDEFG" }), h.context);
  h.context.fathom = { trackPageview() { calls += 1; } };
  assert.equal(h.appended.length, 0);
  assert.equal(calls, 0);
  h.document.prerendering = false;
  h.emit("prerenderingchange");
  h.appended[0]!.dispatch("load");
  assert.equal(calls, 1);
});
