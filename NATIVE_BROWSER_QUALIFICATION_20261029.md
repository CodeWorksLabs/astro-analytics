# Native browser qualification — 2026-10-29

Executed through the Codex browser controls in Chrome (selected browser 3).
This is operator-observed native DOM/ClientRouter evidence with synthetic SDKs,
not live provider transport, autonomous vendor privacy, or packed-consumer
qualification. Live ingestion evidence is separately recorded in
PROVIDER_VERIFICATION_20261028.md. No provider settings were changed here.

## Build and source boundary

Canonical source: main at 20ab007c597d1750c2a6234741d368d36665ce4c,
with the RC preparation documentation/development-lock changes described in
RC_PREPARATION_20261029.md. No src/ changes in this phase.
Node 22.22.2, npm 11.12.1, Astro 7.3.3, Starlight 0.42.0.
Each disposable fixture has its own normal npm ci from the copied product lock.
All four production builds passed. Integration source is imported directly;
the package artifact is not the input to these particular builds.

Reproduction files and build logs:
C:\Users\Owner\AppData\Local\Temp\afa-rc-preparation-20261029.
browser-fixtures.mjs builds; serve-fixtures.mjs serves only loopback.
browser-fixture-ledger.json records roots, URLs and HTML hashes. Synthetic
vendor files were subsequently wrapped in IIFEs to isolate their classic-script
bindings; this changes only the fake SDK assets, not HTML or product runtime.
The same wrapper correction is in the generator for reproduction.

| Fixture | Loopback URL | Consent mode |
| --- | --- | --- |
| Astro | http://127.0.0.1:51170/ | deferred |
| Astro | http://127.0.0.1:51237/ | external |
| Starlight | http://127.0.0.1:51308/ | deferred |
| Starlight | http://127.0.0.1:51355/ | external |

All configure five adapters and manual Astro-owned GA4 pageviews. The host test
UI explicitly stores and restores consent in sessionStorage. Its head-insertion
instrumentation rewrites synthetic HTTPS script URLs to local fake SDK assets.
That interception and fake SDK readiness are evidence limitations; they do not
exercise real vendor script loading semantics or browser network privacy.

## Observed cases

The following passed in all four fixtures after correcting the harness:

| Case | Observed result |
| --- | --- |
| Initial pending consent | Zero script loads/calls; explicit event rejected as consent-pending by all five |
| Explicit grant | Five script loads, all statuses ready, one initial pageview per adapter |
| Event fanout | All five accepted qualification_event; fake SDK call captured for each |
| Withdrawal and event | All consent-denied; event rejected for all; GA consent-update command observed |
| Navigation while denied | Same document; no additional adapter pageview/event calls |
| Regrant | Current allowed route recorded once per adapter; no SDK reload |
| Navigate to blocked token query | No additional pageview; event rejected adapter-not-loaded; readiness can remain ready |
| Return to clean route | One pageview per adapter; blocked referrer supplied as empty, no synthetic blocked value in calls |
| Full-document next link | New document UUID; host restores grant; five SDK loads and one initial pageview per adapter |
| Synthetic Fathom script 404 | Fathom adapter-not-loaded; other four ready and accept event independently |
| Recover then reload | All five ready again; one initial pageview per adapter |
| Direct blocked-query entry in fresh tab | No client/consent/status exposed, zero SDK loads/calls |
| Blocked entry to clean route | Same document, pending consent, zero SDK loads until explicit grant; then five ready with safe referrers |

The explicit repeated-grant check in Astro deferred mode caused no additional
loads/calls. Other duplicate-completion/transition edge cases remain covered by
the source suite; this record does not claim every browser timing permutation.

Settled ClientRouter traversal was separately run in all four fixtures. Starting
at /next/, then Home, browser Back, browser Forward produced respectively
1, 2, 3, 4 total pageviews **for each of all five adapters**, with exactly five
SDK loads throughout and unchanged document UUIDs:

- Astro deferred: 769b660a-9e8f-4b4e-96f7-a56cb0a6a4a6.
- Astro external: 0c6d41de-2b4d-439f-a2a7-568922ef3870.
- Starlight deferred: 144c0508-52a4-4c48-9219-83a14337090f.
- Starlight external: f66b9979-7ed6-47ba-873b-15355de2f5c5.

Browser tool outputs contain the DOM readbacks; the live control-session
nativeEvidence collection held 93 labeled snapshots at completion of this
matrix. This Markdown is an operator summary, not a separately exported raw
browser trace. Temporary files must be retained through independent review.

## Harness corrections and limits

The parent/shared dependency layout failed Starlight rendering with an astro:
URL scheme error. Physical per-fixture installs resolved it without source
changes. The initial build/serve process ended before synthetic script loading;
that pass is excluded. A persistent hidden loopback server replaced it. Fake
SDK classic-script variable collisions were fixed with IIFEs before relying
on Matomo call capture. No product runtime correction was inferred from these.

An early rapid back/forward/same-URL exercise sampled intermediate states before
completion; it is not the settled traversal count gate above. Retain its outputs
as timing observations, not evidence of a precise one-action/one-call count.
No browser protections were disabled. Chrome's separate live Fathom
ERR_BLOCKED_BY_CLIENT remains a profile-specific limitation with unknown cause.

These results supplement static/in-memory tests. They do not establish vendor
silence after withdrawal, all admitted peer versions, every browser/profile,
delayed-network races, provider-owned GA4 navigation behavior, or production
privacy compliance. Those claims must remain bounded in docs/review.
