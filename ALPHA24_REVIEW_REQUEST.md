# Analytics for Astro — independent RC preparation review

Review ID: AFA-ALPHA24-RC-PREPARATION-20261029-01.
Status: frozen and ready for simultaneous independent commissioning. This
packet is controlling for both reviews; no candidate edits are queued.

## Authority and controlling method

Phil authorized documentation preparation, qualification and simultaneous
independent internal-subagent and external Code Reviewer reviews, with the same
instructions and mandate. Requester: Phil through the Analytics product chat.
Candidate owner: the Analytics product lane; review owners: each independent
reviewer for their own report. No supervisory Boss relationship is implied.

Controlling doctrine:
C:\CodeProjects\Governance\Boss\CODE_REVIEW_DOCTRINE.md,
52273 bytes, SHA256
5610f2ab5b2e9dc2cd649e2e11321dec6b5f1bacd174a1c32babd49174888c5d,
Phil-approved 2026-08-27. Commissioner previously read the complete doctrine
and freshly rechecked this hash. Each reviewer must verify identity, read the
complete doctrine and acknowledge that in their control record before review.
Method audit: **not commissioned** for this review; no automatic audit gate.

Controlling type: **Composite candidate review** of these separate subgates:

A. Reusable product source/API/configuration/runtime and all shipped docs.
B. Exact package identity, development supply chain and clean Astro/Starlight
   consumer qualification, including workflow/artifact/provenance consistency.
C. Analytics documentation mirror correctness, source pinning, offline integrity
   verification and docs-site qualification at the declared prepared boundary.

This gate informs RC readiness. It does not authorize a release, deployment,
provider setting, publication, credential change, push, site integration or
general system-wide acceptance. No previous review PASS is inherited.

Authorized profile: **Extended Review**, bounded to read-only source/evidence
inspection and local verification in reviewer-owned disposable directories.
Use existing tools or ordinary npm registry downloads/advisory reads solely
for exact candidate verification if needed. No provider/account interaction,
new credentials, remote writes or candidate implementation. Do not change any
canonical repo, frozen prepared input, frozen build output or original evidence
log. Copy to your own disposable directory for commands that generate files.
Report P0 immediately, continue safely under doctrine, group the full findings.
Return the report in the reviewing chat; do not message other chats without
Phil's direct authorization. The requester owns cross-chat routing.

## Exact candidate

Product root: C:\CodeProjects\Products\Astro Analytics.
Branch main; source commit 3bfd887f79efafe8d427fb98ac1f82761f58c07b;
tree 8c853cbce885e760ad15ea94164afd761dd2e57f.
Local origin/main reference: 1fd93c02a86d7ec4b6427a9c3995fa3fdb1c9a67;
this is a recorded local remote-tracking identity, not a freshly fetched claim.
Version 0.1.0-alpha.24; private true; unpublished. No RC tag or acceptance yet.

Qualification base:
C:\Users\Owner\AppData\Local\Temp\afa-rc-preparation-20261029.

Exact clean-Git-export package:
codeworkslabs-astro-analytics-0.1.0-alpha.24.tgz,
35535 compressed bytes, 20 members, unpacked size 134325;
SHA256 2c9975f974c4f4416670f2d3fe4376d5c1110bb1eb376bef385f299f809000aa.
alpha24-pack.json and alpha24-inventory.json bind every member to source blobs.
The tarball was not packed from the CRLF-normalized working tree.

Prepared consumer roots under the qualification base:

- alpha24-consumer-astro, exported from committed sandbox
  0701b0078f30a7fe4db48ef4f7467d34f477bea0.
- alpha24-consumer-stockstarlight, exported from committed sandbox
  8e10b4c711ecaf7eb786eccd10e8a93e395cd660.

Only these disposable copies select Alpha.24. Their package/lock/vendor manifest,
test constants and workflow pin were reconciled together. Canonical sandboxes
and deployed provider settings remain unchanged. Their preexisting local
SUCCESSOR_CHECKPOINT.md / ROLLOUT_20261028.md changes were not exported or touched.
qualification-origin.json records each baseline and opening status.

Prepared docs root: alpha24-docs, exported from docs repository
7e77e80faa178ebce0f20d5274c063b1d20698a3. Eleven Analytics pages pin the product
commit above. Exporter page allowlist, sidebar and Analytics mirror tests were
updated together. The canonical docs repo has not been changed or published.
The existing Brand Navigation test-contract mismatch was corrected test-only
in this disposable docs boundary, following New Bridge Boss's read-only advice.
The terminal-notice test now expects the specific wrapper error, a positive
body-edit test preserves the complete manifest, and stale matching-hash claims/
irrelevant generatedSha256 writes were removed from maintained-copy tests.
Verifier, source content and provenance inputs remain unchanged. All 27 tests
passed, including the ordinary offline build on the corrected candidate.

## Accepted contract and threat model seeds

The reviewer must independently develop the threat model and coverage ledger.
These are accepted scope/contract anchors, not a substitute for that work:

- providers is the sole configuration entry; five implemented providers can
  operate simultaneously. Public client acceptance is local, not delivery.
- Strict validation, provider ownership/global collisions, hostile event bags,
  URL/referrer handling, lifecycle ordering, availability and recovery matter.
- Deferred/external consent requires explicit host decisions; withdrawal gates
  package dispatch. Host consent restoration and vendor-autonomous activity
  have explicit limits; do not infer total network silence or vendor unloading.
- Direct blocked entry delays the client/runtime; after activation blocked
  routes suppress package dispatch while scripts/globals/readiness can persist.
- GA4 provider-owned pageviews are the ordinary default. Astro-owned mode
  requires historyPageviewsDisabled:true, an unverified operator assertion;
  public GA4 none is rejected. Only the history-change checkbox is required
  off for manual mode; the overall Enhanced Measurement switch may stay on.
- Plausible custom-event goals require exact configured names for reporting.
  Correct provider identity, reporting periods/timezones and observed receipt
  evidence must be kept distinct from local synchronous client outcomes.
- This candidate changes docs, package version and development graph. Product
  src/test/API/peer eligibility remain unchanged from the committed Alpha.23
  runtime; independently verify byte equivalence and assess evidence carryover.
- Third-party script trust, supply-chain integrity, self-contained repo inputs,
  exact artifacts/workflows, and docs provenance are material boundaries.

## Evidence received versus freshly replayed

Author qualification evidence is received evidence for the reviewers. Label
what you freshly reproduce, what you inspect, and what remains unavailable.

- source-pinned-verify.log: Node 22.22.2 / npm 11.12.1, typecheck and 75 tests.
- audit-after.json / audit-production-after.json: corrected product graph,
  zero findings. Earlier vulnerable graph and raw audits are preserved.
- alpha24-pinned-gates.json and each consumer's pinned-*.log: normal clean
  installs, 16 tests each, checks, builds, both audits, Wrangler dry-runs on
  Node 22.22.2 / npm 11.12.1. Earlier npm 10.9.7 gates and Astro identity-pin
  failure are retained and explicitly superseded for the final toolchain gate.
- Docs gate-results.json / *.log: Node 24.19.0 / npm 11.12.1, clean install,
  mirror integrity tests, check, build, audits and Wrangler dry-run. Earlier
  host-engine failures are not represented as passes. The later test-only
  Brand Navigation correction is validated by test-brand-navigation-corrected.log
  (27/27, including a fresh offline build). Other docs gates are carried over
  explicitly: their source/configuration/package/lock/verifier inputs did not
  change; only that test file changed. No repeated clean install was necessary
  for the test-only correction. The final freeze inventories its exact bytes.
- NATIVE_BROWSER_QUALIFICATION_20261029.md: actual Chrome + compiled Astro and
  Starlight + actual ClientRouter in four disposable consent fixtures. Fake SDK
  transport is intercepted locally; this is native lifecycle/DOM evidence, not
  actual provider transport/privacy qualification. Includes pending/grant/
  event/withdrawal/regrant, blocked direct/transition/return routes, new-document
  host restoration, mixed SDK failure/recovery and settled back/forward counts.
  This is an operator summary with tool DOM readbacks, not an exported raw trace.
- PROVIDER_VERIFICATION_20261028.md: separately observed live ingestion for both
  sandboxes through Oct 29, after authorized GA4/Plausible corrections. Runtime
  member equivalence is the explicit carryover premise; no new live-provider
  test or provider change is part of this preparation/review.
- Chrome live Fathom ERR_BLOCKED_BY_CLIENT is confirmed for one profile; exact
  protection cause is unknown. Do not bypass it or present that as package
  loader success. Separate IAB/provider evidence exists with its stated scope.

Inspect tests for meaningful coverage, not only green counts. Trace each
material claim to source and adequate evidence; distinguish static, in-memory,
native fake-SDK and live provider evidence. No exhaustive peer-range, browser,
provider-autonomous privacy or delivery guarantee is asserted by this packet.
Identify any assurance genuinely required for the declared gate that is missing.

## Freeze and report requirements

Final ledger: qualification-base/alpha24-freeze.json, SHA256
0880e3f41e87dc24e64046ca9d710a42501fd6cc8b0ee9485986a1166b191c5b.
Candidate editing has stopped. Known implementation queue: empty.
Ledger includes 34 Astro consumer input members / 8 generated JS+HTML members,
39 Starlight consumer input members / 23 generated members, 83 docs input
members / 52 generated members, plus product, artifact, native fixture and
qualification evidence inventories. Counts enumerate scope, not review proof.

At commissioning, frozen inputs include exact source, tarball, prepared consumer
and docs source inventories, selected generated HTML/runtime outputs, original
qualification evidence and accepted contract. Checkpoints, this request,
qualification summaries and new review reports are explicitly outside the
shipped/frozen implementation inputs and may be maintained without silently
changing the candidate. Do opening/closing identity/status/staged/nested/member
replay and compare frozen hashes. Stop/report integrity events under doctrine.

Do not implement fixes. Report coherent grouped correction properties, severity
census and evidence gates. Distinguish a previously present baseline defect
from an introduced regression, without ignoring an in-scope blocker. Give
individual subgate outcomes and one truthful overall disposition. Required
control record, artifact checklist, threat model, material-path coverage,
evidence classifications, opening/closing replay, queue/freeze handling and any
replacement record must accompany the report. Material unreviewed scope means
INCOMPLETE, even when known blockers are also listed.

End with exactly the applicable Section 20 INTERNAL CODE REVIEW disposition.
No method audit is commissioned; no release/deployment authority follows PASS.
