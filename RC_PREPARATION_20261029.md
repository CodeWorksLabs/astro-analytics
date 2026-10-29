# Analytics for Astro RC preparation — 2026-10-29

Owner: this Analytics for Astro chat, following Phil's acceptance of the docs,
browser-gap validation, exact-candidate qualification and simultaneous internal /
Code Reviewer review plan. This is preparation, not RC designation or acceptance.
Existing provider settings must not be changed further. Preserve all prior
provider evidence and unrelated work.

## Opening identity and scope

- Canonical product main HEAD: 20ab007c597d1750c2a6234741d368d36665ce4c.
- Version 0.1.0-alpha.23, private and npm-unpublished.
- Preexisting working changes: SUCCESSOR_CHECKPOINT.md and untracked
  PROVIDER_VERIFICATION_20261028.md; both belong to this ongoing task.
- Runtime, dependencies and deployed sandbox identities remain unchanged so far.
- Controlling review doctrine read in full across bounded reads:
  C:\CodeProjects\Governance\Boss\CODE_REVIEW_DOCTRINE.md. Exact identity must
  be refreshed in the final commissioning packet; no review is commissioned yet.
- Review candidate editing remains active; no freeze or PASS is claimed.

## Documentation batch in progress

Added docs/verification-and-troubleshooting.md; linked it from README and docs
index/event/configuration references; added the Unreleased changelog entry.
It covers exact Plausible goals, GA history checkbox versus overall Enhanced
Measurement, provider-side evidence versus synchronous acceptance, event/unload
timing, troubleshooting and separate lifecycle/privacy qualification.
Official Plausible and Google references freshly read 2026-10-29.

The local docs-site source manifest and exporter remain pinned to Alpha.20
ae6a9884e3cada297f11c641a90082f296380bcb. This is freshly observed local source,
not a claim about the remote deployed revision. The web reader could not access
the public configuration page. Reconcile and refresh the docs mirror against
the final frozen product source, including the new page allowlist, via its
existing repository build path. Do not edit generated pages without provenance.
The docs-site AGENTS.md says ordinary Brand Navigation verification is offline;
the earlier unconditional-download issue is historical and must not be revived.

## Validation queue

Progress: Chrome direct navigation to the actual Fathom script endpoint
https://cdn.usefathom.com/script.js returned net::ERR_BLOCKED_BY_CLIENT.
This independently establishes client-side blocking in that profile; the exact
extension/policy is unverified. Do not bypass it. Prior IAB/provider ingestion
is preserved. Missing Fathom script after loader failure is consistent with
the package cleanup path, not evidence for a speculative SDK change.

Fresh pre-correction typecheck passed; serial Node tests passed 75/75 on
Node 22.22.2 / npm 11.12.1. Raw logs and audits are in
C:\Users\Owner\AppData\Local\Temp\afa-rc-preparation-20261029.
Production-only audit passed with zero findings. Full development audit had
9 vulnerable packages (6 high, 2 moderate, 1 low). Raw audit-before.json and
audit-production-before.json preserve the advisory sources and exact ranges.

Development correction: Astro exact pin 7.3.2 -> 7.3.3, then targeted normal
lock refresh within declared ranges for devalue 5.9.4, selector parser 6.1.5,
sharp 0.35.5, smol-toml 1.9.1, undici 8.12.3, Vite 8.3.5 and Zod 4.6.7.
No overrides/force-fix, runtime API or peer-range edits. Lock-only resolution
used ignore-scripts; subsequent npm ci is a normal clean install. Fresh
post-correction audits and checks still required. No final freeze yet.

Post-correction results now freshly complete: normal npm ci passed, npm run
verify passed (typecheck and 75/75 tests), full audit and production audit both
zero findings. Logs: verify-after.log, audit-after.json,
audit-production-after.json. Node 22.22.2 / npm 11.12.1.

Native browser harness is disposable, not shipped:
C:\Users\Owner\AppData\Local\Temp\afa-rc-preparation-20261029\browser-fixtures.mjs.
It builds actual Astro/Starlight pages with ClientRouter and emitted product
integration runtime. HTTPS synthetic tracker URLs are rewritten by fixture
instrumentation to local fake SDK assets before insertion; this tests native
DOM/lifecycle/consent dispatch, not real vendor network/privacy behavior.
The first two harness mistakes (CLI path and missing synthetic Matomo category)
were corrected. Plain Astro fixtures build. Starlight MDX fixture formatting
was corrected; later build failed with ERR_UNSUPPORTED_ESM_URL_SCHEME astro:.
Do not classify that as a product defect without isolating the fixture's
workspace dependency junction. A clean copied package/lock graph is being
installed in the temp base, then builds will rerun using it. The generator
removes only its own verified dependency junctions, never canonical modules.
No native browser negative case has passed yet. There is no review freeze.

Continuation: the copied parent dependency graph still reproduced the Starlight
fixture error, including when the build's cwd was the fixture root. This does
not isolate a product defect. The harness now installs the exact copied lock
physically in each disposable fixture, sequentially, and builds with that local
Astro executable. Generated .astro/.vite directories are preserved; only old
verified dependency junctions are unlinked. Build stdout/stderr is retained in
fixture-run.log. Source checks remain passed, but native cases and packed
consumer qualification remain outstanding. Added exact development versions to
docs/development.md without claiming blanket peer-range coverage.

Native browser continuation is now complete for the declared four-fixture
matrix; see NATIVE_BROWSER_QUALIFICATION_20261029.md for exact observed cases,
UUID/count evidence, harness corrections and assurance limits. Physical
per-fixture installs resolved the Starlight build. No product src/ changes.
All five fake SDKs were exercised for pending/grant/event/withdrawal/regrant,
blocked/direct-entry routes, full documents, 404 mixed outcomes/recovery and
settled ClientRouter back/forward. This does not replace live vendor transport
or exact packed-consumer gates, which remain separate. No frozen candidate yet.

Current external review destination discovered: Updated Code Reviewer,
01a0eac3-ed6c-7241-8ce3-a41967a33108, host local. No request sent yet; wait
for a stable exact candidate and identical internal/external review packet.

1. Check docs links/contracts and validate source examples.
2. Investigate the Chrome Fathom load failure without assuming its cause or
   disabling browser/privacy protections. Current console observation: no
   captured warn/error entries; Fathom UI remains loading. Not a root cause.
3. Native browser lifecycle/consent/blocked-route checks for plain Astro and
   Starlight, distinguishing fake-provider local evidence from real-provider
   transport/ingestion evidence. Record unavailable coverage explicitly.
4. Fresh source checks, clean consumers, audits and exact package qualification;
   identify any dependency updates separately before changing pinned versions.
5. Stop editing, freeze exact candidate and evidence, commission both reviews
   simultaneously with identical doctrine mandate. No method audit commissioned.
6. Correct any authorized findings in a coherent batch, refreeze and rerun the
   affected gates. Designate RC only after no planned product changes or blockers.

No release publication, production integration or unrelated provider change is
part of this preparation. Any documentation deployment must use the established
GitHub path and the required docs-site checks.
