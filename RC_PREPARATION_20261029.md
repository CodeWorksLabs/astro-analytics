# Analytics for Astro RC preparation — 2026-10-29

Current continuation: ALPHA25_CORRECTION_RECORD.md. Both Alpha.24 reports are
complete; five accepted P2/P3 findings are being corrected in Alpha.25. The
Alpha.24 freeze and progress log below are historical for changed members.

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

Alpha.24 preparation source is committed locally on main:
3bfd887f79efafe8d427fb98ac1f82761f58c07b. No push/publication/deployment.
Clean-Git-export tarball SHA256:
2c9975f974c4f4416670f2d3fe4376d5c1110bb1eb376bef385f299f809000aa.
20 members, 35535 compressed bytes; all unpacked members matched source Git
blobs. Evidence: alpha24-pack.json and alpha24-inventory.json in the temporary
qualification directory. Private remains true.

Both disposable committed-sandbox exports passed ci, 16/16 tests, check, build,
full/production audits and Wrangler dry-run with that artifact. The first Astro
test correctly rejected copied Alpha.23 manifest/workflow/test pins; those were
aligned coherently in the disposable copies, then 16/16 passed. Initial failure
and corrected logs retained. The orchestrator explicitly invoked Program Files
npm (10.9.7); do not mislabel it as pinned npm 11.12.1. Canonical sites unchanged.

Disposable docs export from 7e77e80faa178ebce0f20d5274c063b1d20698a3 has an
11-page Alpha.24 mirror, sidebar and exporter/test allowlist updates. Mirror
verification, all 9 tests and production audit passed. Check/build failed on
host Node 22.22.2: docs Astro 7.4.2 requires >=22.23.4. Dry-run failed because
that unsuccessful build produced no dist directory. Its CI already pins Node
24.19.0; disposable matching Node and npm 11.12.1 are being installed. Do not
claim these docs gates green yet. Final review freeze remains pending.

Docs continuation: disposable Node 24.19.0 and npm 11.12.1 installed under the
qualification temp/toolchain directory, with PATH scoped to child commands.
Fresh normal ci, mirror verification, all 9 mirror tests, check, build,
production audit and Wrangler dry-run passed. Additional full audit passed
with zero vulnerabilities. Original host-engine failures are retained in
gate-results-host-node.json. Canonical docs repository remains untouched.

Final source verify under pinned npm 11.12.1 / Node 22.22.2 passed (75 tests
and typecheck). Astro consumer's final pinned-toolchain ci/test/check/build/
full+production audits/dry-run all passed. Starlight's matching pass is running.
See alpha24-pinned-gates.json; do not relabel earlier npm 10 results as npm 11.
No product editing is queued; exact final evidence/consumer/docs inventory and
identical simultaneous review packet are the next preparation work.

All final pinned-toolchain source and both consumer commands passed. Docs
ordinary gates and full audit also passed. An extra replay of its required
Brand Navigation suite revealed a preexisting stale expectation: maintained
copies intentionally permit body edits and enforce a terminal provenance
wrapper, but the appended-tamper test expects the legacy generated-hash error.
With matching Node/PATH, ordinary offline build passes and the suite reports
24 pass / 2 fail (one leaf plus parent). Test/verifier/library equal baseline
Git blobs. Initial direct-Node run had inherited host Node for child builds;
that is corrected and distinguished in test-brand-navigation-pinned.log.

Reported to New Bridge Boss (019fea7b-ab97-7d72-9da6-31569c01a804) for advice,
following Phil's prior explicit instruction to route these docs-build issues
instead of working around them. It is investigating read-only. No Brand
Navigation files changed; no verifier weakening or immutable-body restoration.
This is an outstanding docs CI gate, not a newly shown Analytics runtime defect.
Wait for guidance, finish a bounded correction if appropriate, then freeze the
complete preparation boundary and send identical independent review packets.

New Bridge Boss independently confirmed the maintained-copy contract and
recommended a test-only correction. Implemented only in the disposable docs
candidate: specific terminal-wrapper rejection, explicit positive body-edit
case preserving complete manifest bytes, removal of stale generated-hash
claims/irrelevant field writes in two maintained-copy cases. Verifier/content/
provenance untouched. All 27 tests passed, including a fresh offline build.
Other docs gates carry forward explicitly because none of their checked
source/configuration/dependency inputs changed. No canonical site mutation.

Candidate editing stopped; implementation queue empty. Source 3bfd887 remains.
Freeze ledger: temp qualification-base/alpha24-freeze.json,
SHA256 0880e3f41e87dc24e64046ca9d710a42501fd6cc8b0ee9485986a1166b191c5b.
ALPHA24_REVIEW_REQUEST.md is the identical internal/external mandate, with
full scope/evidence/control boundaries. Reviews are being commissioned now.
No RC acceptance, tag, push, publication, deployment or provider change.

Reviews commissioned with identical verbatim requests after freezing:
- Internal subagent /root/rc_alpha24_review (visible in this chat).
- External Updated Code Reviewer, 01a0eac3-ed6c-7241-8ce3-a41967a33108.
Controlling request file SHA256:
862f4c2dd1d7383bbe2248a92e1c4ac265d4882fe7ac0fa7dc0c929ece0ac27b.
Both receive the same source/artifact/ledger identity, doctrine, Extended Review
limits, subgates, reporting mandate and no inherited PASS. Do not edit that
request or frozen inputs while reviewing. Only the predeclared continuity and
new report records may change. Next: receive both reports, mechanically check
doctrine admissibility before relying on dispositions, then handle any coherent
correction batch/refreeze. Do not declare RC from author qualification alone.

External review received: AFA-ALPHA24-RC-PREPARATION-20261029-01-UCR-FINAL-20261029,
plus UCR-ADDENDUM-01 completing explicit artifact-checklist/role/scope controls.
Verbatim copies: ALPHA24_EXTERNAL_REVIEW_20261029.md and
ALPHA24_EXTERNAL_REVIEW_ADDENDUM_20261029.md. Mechanical doctrine admissibility
is complete for the pair: exact candidate/closing identities, control record,
threat model, coverage/evidence classes, no prior PASS reliance, empty queue,
no method audit and Section 20 disposition are explicit. All three subgates
PASS, P0/P1/P2/P3 all zero. External fresh ci hit npm's internal exit-handler
failure; it transparently inspected the frozen clean-install/audit evidence and
replayed tests/builds in copies of those dependency trees. Internal independent
fresh ci/gates all passed; its closing ledger/final report remains pending.
No overall RC-preparation acceptance is declared until both admissible reports.

Historical discovery and initial work queue (superseded by the freeze above):
External review destination discovered: Updated Code Reviewer,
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
