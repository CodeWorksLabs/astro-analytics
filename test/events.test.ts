import assert from "node:assert/strict";
import test from "node:test";
import vm from "node:vm";
import { configuredProviders, consentStatuses, providerStatuses, setConsent, track } from "../src/events.ts";

const setClient = (value: unknown) => Object.defineProperty(globalThis, "window", {
  configurable: true,
  value: { astroAnalytics: value },
});
const clearClient = () => Reflect.deleteProperty(globalThis, "window");

test("SSR and an absent client return an explicit disabled result", () => {
  clearClient();
  assert.deepEqual(configuredProviders(), []);
  assert.deepEqual(consentStatuses(), {});
  assert.deepEqual(providerStatuses(), {});
  assert.deepEqual(setConsent("granted"), { ok: false, providers: {}, reason: "disabled" });
  assert.deepEqual(track("signup"), { ok: false, providers: {}, reason: "disabled" });
});

test("consent helpers preserve per-provider state and fail closed", () => {
  let decision: unknown;
  setClient({
    providers: ["fathom", "google-analytics"],
    consent: () => ({ fathom: "pending", "google-analytics": "granted" }),
    setConsent(value: unknown) {
      decision = value;
      return { ok: true, providers: { fathom: value, "google-analytics": value } };
    },
  });
  assert.deepEqual(consentStatuses(), { fathom: "pending", "google-analytics": "granted" });
  assert.deepEqual(setConsent("denied"), {
    ok: true,
    providers: { fathom: "denied", "google-analytics": "denied" },
  });
  assert.equal(decision, "denied");
  assert.deepEqual(setConsent("unknown" as never), { ok: false, providers: {}, reason: "invalid-consent" });
  setClient({ providers: ["fathom"], consent: () => ({ fathom: "unknown" }), setConsent: () => ({ ok: true, providers: {} }) });
  assert.deepEqual(consentStatuses(), {});
  assert.deepEqual(setConsent("granted"), { ok: false, providers: {}, reason: "disabled" });
  clearClient();
});

test("configured providers and statuses preserve the runtime contract", () => {
  setClient({
    providers: ["fathom", "plausible"],
    status: () => ({ fathom: "ready", plausible: "consent-pending" }),
  });
  assert.deepEqual(configuredProviders(), ["fathom", "plausible"]);
  assert.deepEqual(providerStatuses(), { fathom: "ready", plausible: "consent-pending" });
  clearClient();
});

test("invalid provider lists and status maps fail closed", () => {
  setClient({ providers: ["fathom", "fathom"], status: () => ({ fathom: "ready" }) });
  assert.deepEqual(configuredProviders(), []);
  assert.deepEqual(providerStatuses(), {});
  setClient({ providers: ["fathom"], status: () => ({ fathom: "unknown" }) });
  assert.deepEqual(providerStatuses(), {});
  clearClient();
});

test("event names and property bounds are enforced before dispatch", () => {
  let calls = 0;
  setClient({ providers: ["fathom"], track: () => { calls += 1; return { ok: true, providers: { fathom: { ok: true } } }; } });
  for (const result of [
    track("   "),
    track("x".repeat(129)),
    track("valid", { bad: Number.NaN }),
    track("valid", { bad: { nested: true } } as never),
  ]) {
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.reason, "invalid-event");
  }
  assert.equal(calls, 0);
  clearClient();
});

test("property bags require enumerable string-keyed plain records", () => {
  let calls = 0;
  setClient({
    providers: ["fathom"],
    track: () => {
      calls += 1;
      return { ok: true, providers: { fathom: { ok: true } } };
    },
  });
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
  for (const properties of [
    new Date(),
    new Map(),
    new Set(),
    /value/,
    Object("value"),
    [],
    null,
    symbolBag,
    nonEnumerableBag,
    accessorBag,
    customPrototypeBag,
    Object.assign(Object.create(Object.defineProperty(Object.create(null), "constructor", { value: Object })), { plan: "pro" }),
  ]) {
    const result = track("event", properties as never);
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.reason, "invalid-event");
  }
  const nullPrototype = Object.assign(Object.create(null), { plan: "pro" });
  assert.equal(track("event", nullPrototype).ok, true);
  assert.equal(track("event", { plan: "pro", value: 2, member: true }).ok, true);
  assert.equal(track("event", vm.runInNewContext('({ plan: "cross-realm" })')).ok, true);
  assert.equal(calls, 3);
  clearClient();
});

test("valid events normalize names and expose every provider result", () => {
  let received: unknown[] = [];
  setClient({
    providers: ["fathom", "plausible"],
    track(name: string, properties: unknown) {
      received = [name, properties];
      return { ok: false, providers: { fathom: { ok: true }, plausible: { ok: false, reason: "adapter-not-loaded" } } };
    },
  });
  assert.deepEqual(track("  signup  ", { plan: "pro" }), {
    ok: false,
    providers: { fathom: { ok: true }, plausible: { ok: false, reason: "adapter-not-loaded" } },
  });
  assert.deepEqual(received, ["signup", { plan: "pro" }]);
  clearClient();
});

test("malformed aggregate results fail closed without throwing", () => {
  setClient({ providers: ["fathom"], track: () => ({ ok: true, providers: {} }) });
  assert.deepEqual(track("signup"), {
    ok: false,
    providers: { fathom: { ok: false, reason: "adapter-not-loaded" } },
  });
  clearClient();
});
