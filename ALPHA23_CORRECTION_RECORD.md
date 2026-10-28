# Alpha.23 correction control

Updated: 2026-10-27, America/Los_Angeles.

Owner: Astro Analytics. Requester/contract authority: Phil through Astro Boss.
Controlling doctrine: C:\CodeProjects\Governance\Boss\CODE_REVIEW_DOCTRINE.md,
52,273 bytes, SHA-256
5610f2ab5b2e9dc2cd649e2e11321dec6b5f1bacd174a1c32babd49174888c5d.
The coordinator read it completely, including its appendix. Method audit was
not commissioned.

## Prior gate and evidence

Comparative review AFA-REGRESSION-20261027-01 concluded BLOCK for its bounded
static/in-memory subgates. Independent reports A (dispatch), B (consent/privacy)
and C (consumer compatibility) supplied controls, coverage/threat/evidence
ledgers and closing identities. The deduplicated census was P0 0, P1 5, P2 1,
P3 0. Astro Boss acknowledged receipt and evaluated that bounded disposition.
No complete-product, browser/provider, consumer-migration or release acceptance
was established.

Frozen Alpha.22 executable:
5a539aca85f9c358b10fedb36492764f9d910b3a, tree
efb624aac2c16557b2a2c70bc5aa3a6cffcbf5cf; checkpoint commit
7463f448c28388e17254df171d4831bc076640c9, tree
6f1629f15b45344c809f40569cd720bf6b6be061.
Exact package SHA-256:
d4bce68fb766987a4411dffa5871d8fd114a34a4fc38880f46f58aba3ec98496.
Those commits/package and the comparative dossier remain immutable evidence.
Dossier location:
C:\Users\Owner\AppData\Local\Temp\astro-analytics-comparison-d4755c2f7249435dbaa57bd65f1ce75a\REGRESSION_DOSSIER.md
Dossier SHA-256:
1332de0493775af08a6508a3f72fc95272a6735c5990459d3418c6a068932e67.

## Accepted correction queue

Before implementation the queue and scope were declared visibly in the task;
Astro Boss's subsequent product/correction authorization controls this batch.

| ID | Confirmed trigger/consequence | Required property / affected paths |
| --- | --- | --- |
| P1-1 | First grant on a blocked route starts all five vendors | Route/privacy gating before every activation, retained grant resumes on allowed completion; runtime and regressions |
| P1-2 | Failed Google update preserves local grant after denial | Revoke locally independently of vendor notification; runtime and regressions |
| P1-3 | Script failure/re-entry changes denied to granted | Retain latest decision through provider recovery; coordinator/runtime and regressions |
| P1-4 | Both unchanged Alpha.21 consumers reject Alpha.22 | Separate consumer migration gate, excluded from this correction; no silent privacy weakening |
| P1-5 | GA4 none cannot establish no native history pageviews | Reject GA4 none publicly; explicit unverified operator assertion for advanced manual mode; config/types/docs/tests |
| P2-1 | Forged custom prototype borrows native Object constructor | Reject forged prototype while preserving real cross-realm/null records; shared validation/parity tests |

The three lifecycle defects were independently reproduced in memory. Consumer
rejection was independently replayed by two reviewers. The Google none finding
is a corroborated source/assurance defect, not a newly captured native request.
P2-1 predates Alpha.22 and was reproduced in both exact packages. No inherited
data leak was shown.

## Product contract

`providers: false` remains the canonical completely-off configuration. The
singular provider input remains rejected; no compatibility alias is introduced.
GA4 provider ownership remains the ordinary zero-admin default with no package
blocked-query promise. GA4 Astro ownership requires
`historyPageviewsDisabled: true`, an operator assertion that Google history
pageviews are disabled. The package cannot inspect or enforce that setting.
GA4 public none is rejected, including with blocked-query privacy. Non-GA modes
retain their existing behavior. No total GA events-without-pageviews guarantee
is claimed. Local denial survives provider errors; only explicit grant may
resume package dispatch, and startup waits for an allowed active route.

Both existing consumers remain on Alpha.21 with site-side IDs unchanged. Their
later migration target is Astro ownership retaining cwl_journey, after the
provider prerequisite is confirmed and a separate migration candidate is
authorized. Their current UI/receipt handling of consent-denied is also a
prospective migration requirement, not a deployed failure.

## Verification and gate

This correction has completed local source verification, not independent review
acceptance. Regression coverage includes all five providers, both deferred and
external modes, plain Astro/Starlight, blocked grants and clean return,
navigation/prerendering, denied vendor failures/re-entry, explicit regrant,
public mode validation and imported/direct property-bag parity.

Fresh local results: direct TypeScript compiler command
`node node_modules/typescript/bin/tsc --noEmit --project tsconfig.json` exited 0.
`node --test --test-concurrency=1` passed 75/75, exit 0. `npm pack --dry-run
--json` passed with 19 members. `git diff --check` passed. Earlier ordinary
`npm run verify`/`npm run typecheck` attempts encountered Node/V8 memory/startup
failures; those commands are not represented as green. A host memory diagnostic
was access-denied. No unrelated process or dependency was changed.

Logs and disposable npm cache are under
C:\Users\Owner\AppData\Local\Temp\astro-analytics-alpha23-7405efc261434c288595748ab424f395.
The lockfile differs from Alpha.22 only in the two root package version fields;
dependency versions/integrities are unchanged. The earlier production audit is
historical evidence with that limited unchanged-dependency impact analysis;
no fresh audit or network request was performed for Alpha.23.

Proposed independent gate: composite correction-candidate review, with separate
dispatch/consent-privacy and config/package/API/consumer-interaction subgates.
Review the entire affected batch, retain P1-4 as an unclosed migration gate,
replay all five-provider negative cases and baseline equivalence, and distinguish
operator assertion semantics from externally verified provider behavior. No
prior review disposition carries forward. This proposes packets; it does not
commission a new review or close any finding.

No consumer edits, provider access, network validation, push, publication,
deployment or migration is authorized. Native Google Enhanced Measurement and
real browser request/route timing remain unexecuted. The baseline disposable
consumer builds encountered Vite-cache EPERM; no later build success is implied.
After local gates, freeze exact source/package/evidence and propose independent
correction-review packets. Do not self-approve or inherit prior dispositions.

## Documentation-only replacement phase

The independent correction review AFA-ALPHA23-CORRECTION-20261027-01 concluded
PASS for A/C and PASS WITH P2/P3 FINDINGS for B, limited to its static/in-memory
subgates. Astro Boss acknowledged receipt/evaluation and required the two
documentation findings to be corrected before product-candidate acceptance.
P1-4 remains a separate open migration gate; no browser/provider, migration,
release, deployment or complete-product acceptance followed.

Authorized queue: P2-B1 distinguishes first activation suppression from later
package tracking suppression while initialized scripts/globals/client remain;
P3-B2 removes the stale public GA no-pageview-mode reference. Reconcile matching
README/table/changelog claims, without runtime/test/API/config behavior changes.

Shipped changes are only README.md, CHANGELOG.md, docs/configuration.md and
docs/runtime-and-safety.md. Control/checkpoint updates are non-shipped continuity
records. Version remains Alpha.23; the prior exact artifact is preserved.
All 19 prior package members were inspected in memory; every executable member
remains byte-identical, and only those four documentation members differ.
The complete src/test/package/lock/workflow Git boundary is unchanged from
8879497e60b95e34558bd398c1590b65607a03ef.

Consistency/byte-comparison output and exact replacement package evidence:
C:\Users\Owner\AppData\Local\Temp\astro-analytics-alpha23-docs-797c1e286a6d40eea477c3d9da1e09c4.
The deterministic documentation check passed, inspecting all 11 shipped Markdown
documents and all 19 package members. git diff --check passed. No dependency,
runtime or tests were changed; their earlier verification is historical with
explicit unchanged-member/dependency impact analysis, not a newly inherited
PASS. Actual doc claims, package identity/inventory and focused review must be
refreshed. Next: freeze replacement doc/package/checkpoint identity and obtain
independent focused documentation correction review across all shipped docs.
No downstream action is authorized.
