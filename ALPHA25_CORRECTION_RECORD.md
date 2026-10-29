# Alpha.25 — RC preparation correction

Active work, 2026-10-29. Phil authorized the bounded docs/qualification/review
phase, including coherent corrections and replacement freezes. No push,
publication, deployment, canonical site integration or provider setting change.
Use main; package remains private and unpublished. No RC designation yet.

## Received review and correction decision

Alpha.24 candidate: 3bfd887f79efafe8d427fb98ac1f82761f58c07b; artifact SHA256
2c9975f974c4f4416670f2d3fe4376d5c1110bb1eb376bef385f299f809000aa.
Its source export, tarball, ledger, prepared projects and evidence remain under
C:\Users\Owner\AppData\Local\Temp\afa-rc-preparation-20261029.

Both reports are complete and mechanically admissible under the controlling
doctrine. Method audit not commissioned. External report plus control-record
addendum: PASS, zero P0–P3. Internal: PASS WITH P2/P3 FINDINGS, P0 0 / P1 0 /
P2 3 / P3 2. Verbatim reports: ALPHA24_EXTERNAL_REVIEW_20261029.md, its ADDENDUM
and ALPHA24_INTERNAL_REVIEW_20261029.md. Internal original report SHA256:
5be9dacac058ee6411cb4a7fd145e85b2605f5baadd263f157dac0d292fa6455.
No old disposition carries forward to changed members.

All five findings are accepted for this correction rather than deferred:

| Finding | Correction | Evidence requirement |
| --- | --- | --- |
| P2-1 Umami rejects 0.07 / 0.0003 | Compare with a four-place decimal round trip; never round outgoing payloads | Emitted-runtime valid/over-precision/nonfinite cases, vendor counts and mixed fanout |
| P2-2 Matomo recovery history overclaim | Document per-provider listeners, lost observation gaps and document-referrer fallback | Claim-to-code reconciliation and refreshed mirror; no new history architecture |
| P2-3 Umami ownership overclaim | Describe initial-global absence plus load/API-shape checks and limits | Reconcile ownership claims; preserve pre-start collision protection |
| P3-1 contradictory imported summaries | Keep reason disagreement sticky; shared reason only for all-failed uniform results; reject success reasons/mismatched consent success | A/B/A, partial success with reason, valid mixed/uniform/success and both decisions |
| P3-2 blocked-query JSDoc | Distinguish first activation from later dispatch suppression | Public comment consistency |

Docs retain the accepted implementation and remove invented guarantees. Runtime
changes are limited to Umami numeric admission and imported-result consistency.
API shapes, peer ranges, consent/navigation/loading state machines, other
provider code and development graph are unchanged. The lock changes only root
version metadata from Alpha.24.

## Current verification and next transitions

All five corrections and three meaningful regression tests are implemented.
Pinned npm 11.12.1 / Node 22.22.2 npm run verify passed: typecheck and 78/78
tests. Initial new fixture omitted a required synthetic Fathom script URL;
typecheck caught it and it was corrected before this complete passing run.
git diff --check passed. Source is not independently accepted yet.

New evidence root:
C:\Users\Owner\AppData\Local\Temp\afa-rc-correction-20261029-alpha25.
Source log: verify.log. Disposable pinned toolchain is in the Alpha.24
qualification root/toolchain; no global runtime changes.

Next: local immutable source and clean-Git-export tarball; new exact artifact
in both clean consumer copies; refreshed 11-page docs mirror retaining the
qualified maintained-copy test correction; focused native numeric/client checks
where appropriate; new inventories/freeze and identical simultaneous independent
correction-candidate reviews. Carry unchanged-member evidence explicitly.
Do not repeat the entire native consent/navigation matrix to inflate counts:
unchanged lifecycle evidence remains historical with impact analysis, while
changed event/helper behavior requires fresh evidence.

Canonical sandbox/docs repositories and deployed providers are unchanged.
Preserve preexisting rollout/checkpoint work. Publication/deployment remains a
separate authorized action after a concrete reviewed candidate exists.
