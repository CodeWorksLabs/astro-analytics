# Alpha.24 RC preparation — independent internal review

**Completed Composite candidate review with nonblocking findings.**
Review: AFA-ALPHA24-RC-PREPARATION-20261029-01 / internal.
Census: **P0 0 · P1 0 · P2 3 · P3 2**. All five findings below are actionable;
none is represented as an active compromise or a release-blocking failure.

| Subgate | Outcome |
| --- | --- |
| A — product source/runtime/API and shipped documentation | Pass with P2/P3 findings |
| B — exact artifact, dependency graph and both prepared consumers | Pass |
| C — prepared documentation mirror and qualification | Pass with the mirrored documentation findings |

This is the declared preparation review, not a complete product-family review,
RC designation, publication approval, or verification of current provider-account
settings. No earlier PASS was inherited. The Alpha.24 delta introduced no
runtime/API/test change; the findings below are present in the unchanged runtime
or retained documentation, rather than new runtime regressions in this delta.

## Control record and identity

Requester: Phil through the Analytics product chat. Candidate owner: Analytics
product lane. Review owner: /root/rc_alpha24_review, independent internal agent.
Execution: bounded Extended Verification under Doctrine §3.3, described as
“Extended Review” in the packet: read-only inspection, reviewer-owned disposable
copies, ordinary npm registry install/advisory reads, tests/builds/dry-runs.
No implementation, candidate edits, credentials, provider/account interaction,
push, publication or deployment was performed. Method audit: **not commissioned**.

I verified and completely read the controlling doctrine and operational appendix:
C:/CodeProjects/Governance/Boss/CODE_REVIEW_DOCTRINE.md, 52,273 bytes,
SHA256 5610f2ab5b2e9dc2cd649e2e11321dec6b5f1bacd174a1c32babd49174888c5d,
Phil-approved 2026-08-27. Packet SHA256:
862f4c2dd1d7383bbe2248a92e1c4ac265d4882fe7ac0fa7dc0c929ece0ac27b.
All required artifacts are present: accepted packet/contract, source, exact tar,
locks/workflows/manifests, prepared consumer/docs inputs, generated outputs and
qualification evidence. Containers, databases, protected credentials and live
provider access are not applicable to the authorized gate. Native/provider
operator reports are present as supplied evidence, not my fresh observations.

Source: C:/CodeProjects/Products/Astro Analytics, main,
HEAD 3bfd887f79efafe8d427fb98ac1f82761f58c07b,
tree 8c853cbce885e760ad15ea94164afd761dd2e57f,
local origin/main 1fd93c02a86d7ec4b6427a9c3995fa3fdb1c9a67.
Version 0.1.0-alpha.24, private true, unpublished. No remote refresh is claimed.
Exact package: codeworkslabs-astro-analytics-0.1.0-alpha.24.tgz, 35,535 bytes,
20 members; SHA256
2c9975f974c4f4416670f2d3fe4376d5c1110bb1eb376bef385f299f809000aa.
All unpacked members independently matched the source commit's Git blobs;
all 20 installed members in each independently installed consumer matched too.

The complete frozen member ledger is
C:/Users/Owner/AppData/Local/Temp/afa-rc-preparation-20261029/alpha24-freeze.json,
SHA256 0880e3f41e87dc24e64046ca9d710a42501fd6cc8b0ee9485986a1166b191c5b.
Both opening and closing replays matched every frozen source, consumer, docs,
native-fixture, generated-output and supplied-evidence member (91 evidence
files). Implementation stopped, queue empty, no replacement or integrity event.
Product status at both replays: modified RC_PREPARATION_20261029.md and
SUCCESSOR_CHECKPOINT.md, untracked ALPHA24_REVIEW_REQUEST.md; staged state empty.
Those declared control-record exceptions do not change implementation inputs.
No nested repository/submodule was found in the product boundary; no gitlinks.

Prepared consumer baselines: Astro 0701b0078f30a7fe4db48ef4f7467d34f477bea0;
Starlight 8e10b4c711ecaf7eb786eccd10e8a93e395cd660. Prepared docs baseline:
7e77e80faa178ebce0f20d5274c063b1d20698a3. Closing canonical HEAD/upstream values
still match those baselines. Both canonical consumers retain only their declared
preexisting checkpoint/rollout-record changes, with nothing staged. Canonical
docs is clean. Prepared copies, not canonical sites, select Alpha.24.

Independence disclosure: I inherited the implementer conversation and supplied
prior findings/advice, including the maintained-copy test diagnosis. I authored
no candidate or correction and exchanged no findings with the external reviewer.
I independently traced/replayed the findings below; this was independent of
implementation authorship, not a blind review. RC intent is known; no deadline
or severity exception was supplied.

## Findings

### P2-1 — Umami rejects ordinary valid four-decimal numeric values

Location: C:/CodeProjects/Products/Astro Analytics/src/runtime.ts:567,
umamiAdapter.event; the matching numeric promise is in docs/events.md and
configuration.md. Trigger: an otherwise valid event containing amount: 0.07 or
amount: 0.0003 after Umami is ready and consent is granted.

The exact serialized runtime compares Math.round(value * 10000) against the
unrounded binary product. These products are 700.0000000000001 and
2.9999999999999996, so both events return Umami invalid-event and make zero
vendor calls. Controls 0.01 and 1.2345 are accepted; 1.23456 is rejected.
This is independently reproduced in memory against the frozen source, not an
inference about Umami's server. It loses an otherwise documented valid local
call and can make the aggregate fail while other adapters accept it. Rejection
is explicit and fail-closed, so it is P2 rather than a hidden delivery guarantee
failure or privacy blocker.

Correction property: recognize the intended decimal-precision contract without
rejecting common values solely because of binary floating-point representation,
while still rejecting genuinely over-precision/nonfinite values and preserving
per-provider results. A particular numerical algorithm is advisory, not mandated.
Regression evidence: emitted-runtime cases for 0.07, 0.0003, ordinary four-place
values and a five-place value, with vendor-call counts and aggregate results.
Owner: Analytics product lane. Evidence: focused-negative-results.json,
umamiNumbers, freshly executed 2026-10-29.

### P2-2 — Matomo's detailed recovery documentation promises history the runtime does not retain

Location: C:/CodeProjects/Products/Astro Analytics/docs/configuration.md:299–313;
implementation at src/runtime.ts:255–264 and 335–354. The docs say route history
is observed for a coordinator's full document lifetime, describe a singleton
navigation observer, and promise clearing the first recovered referrer after
an observer gap.

The actual coordinator retains consent, not global navigation history. Each
provider registers its own listeners; fail() removes them and deletes its state.
Reinitialization has no previous route. In the replay, initial script failure,
a ClientRouter completion during failure, matching re-entry and a later observed
completion produce setReferrerUrl('https://initial.example/entry'), not the
explicitly promised empty referrer. The synthetic queue captures actual package
commands; no real Matomo request is claimed. Attribution can use the original
external document referrer after the lost interval. No blocked-query leak was
demonstrated; the ordinary location policy still filters a blocked referrer.

Correction property: reconcile these specific recovery/observer/referrer claims
with the accepted implementation. If the stronger behavior is retained as a
product requirement, implement and prove it; otherwise accurately document the
current gap and fallback semantics with product authority. Do not invent an
immutable singleton history that the code lacks. Refresh the mirrored paragraph.
Evidence gate: failure → navigation during gap → re-entry → first observed
completion, inspecting the exact URL/title/referrer commands; a documentation-only
resolution instead needs claim-to-code reconciliation and mirror integrity checks.
Owner: Analytics product/docs lane. Evidence: focused-negative-results.json,
matomoGap; independently reproduced and statically confirmed, 2026-10-29.

### P2-3 — Umami's documentation overstates how tracker authorship is established

Location: C:/CodeProjects/Products/Astro Analytics/docs/configuration.md:367–369;
implementation at src/runtime.ts:556–559 and provider load callback at 371–377.
The docs claim the configured script must assign the tracker during its own
execution and that unrelated globals cannot claim readiness.

prepare() checks that window.umami is initially absent. The load callback later
checks only that the current window.umami has a track function. There is no
assignment-origin or current-script check. In the in-memory replay, an unrelated
object assigned after append but before that load callback becomes ready and
receives the explicit event, without any simulated execution of the configured
script. This confirms the documentary guarantee is stronger than the code.
An ordinary overlapping integration can therefore be mistaken for the configured
tracker in this timing window. This is not a claim of security against arbitrary
same-origin code; that broader boundary is correctly disclaimed elsewhere.

Correction property: state the actual initial-global/load/API-shape checks and
limits, or implement/prove a stronger accepted ownership property if required.
Keep the existing pre-start collision protection. Refresh the mirrored wording.
Regression evidence for a code change: preexisting and late-assigned foreign
tracker cases, correct configured execution, failed loading and re-entry. For a
docs-only correction, verify every current ownership claim against the code.
Owner: Analytics product/docs lane. Evidence: focused-negative-results.json,
umamiLateForeign; independent in-memory reproduction and static tracing.

### P3-1 — Imported helpers accept semantically inconsistent client summaries

Location: C:/CodeProjects/Products/Astro Analytics/src/events.ts:103–118 and 177.
Trigger: a malformed replacement client returns failures A/B/A plus top-level
reason A, or returns ok:true with provider consent states that contradict the
requested decision. The helper preserves the mixed-failure summary reason and
accepts setConsent('granted') as ok:true while returning fathom:'denied'.

The first case occurs because sharedReason resets to undefined on a mismatch
and then adopts a later reason; there is also no all-providers-failed check at
the summary boundary. Consent success checks map shape but not agreement with
the requested decision. Both are independently reproduced in focused-negative-
results.json. The genuine frozen browser coordinator does not emit those
inconsistent results, and same-origin replacement is not a security boundary;
this is localized defensive-result hardening, not a proven active authorization
failure.

Correction property: normalize/reject contradictory aggregate and consent-success
semantics while preserving valid mixed provider results. Add A/B/A, mixed success/
failure with a reason, and mismatched consent-success regressions. Owner:
Analytics product lane. Evidence class: independently reproduced, 2026-10-29.

### P3-2 — The exported blocked-query JSDoc still claims whole-runtime suppression

Location: C:/CodeProjects/Products/Astro Analytics/src/config.ts:87.
The public type says it suppresses the entire browser runtime whenever a named
parameter is present. After prior activation, the implementation intentionally
retains initialized scripts/globals/client while gating package dispatch. The
README and runtime/configuration guides now explain that distinction correctly.

Correction property: align this exported type comment with initial activation
versus later dispatch suppression. This is statically confirmed wording drift;
no new runtime or provider reproduction is needed. Evidence gate: reconcile the
public comment and generated documentation with the implemented policy. Owner:
Analytics product/docs lane.

## Threat model and material coverage

Assets: URL/query/referrer privacy, event and local-consent correctness, host
availability, reproducible package/workflow identity and honest operator docs.
Trust zones: build-time operator configuration; same-origin host/CMP/client;
attacker-influenced URL and caller event bags; third-party SDK/network; package
registry/build tooling. Actors: visitors, site operators, CI identities and SDK
providers. No protected/live credentials were used. The package retains document
state/globals/queues/listeners; the host owns cross-document consent persistence.
Cloudflare static Astro/Starlight builds are the qualification environment.
The package adds scripts, not a consent UI; consumer controls and docs have
separate semantic/accessibility obligations. Arbitrary same-origin JavaScript
is explicitly outside the package's security boundary.

| Boundary / effect | Direct tracing and evidence | Result / limits |
| --- | --- | --- |
| Configuration → generated browser code | Every validator, provider identity/URL, exact keys, GA4 ownership/assertion gate, environment/off policy, serialization escaping and Starlight addIntegration hook; source negative tests and real type fixture | No additional finding; operator assertions are not provider enforcement |
| Event caller → shared coordinator → adapters | Record descriptors/prototypes/cross-realm checks, bounds/copying, per-provider result fanout, failure precedence and normalization; hostile-bag source tests and focused malformed-client replays | P3-1; no success/delivery conflation accepted |
| Consent/navigation/prerender → script loading/dispatch/recovery | Every shared state transition, delayed completion, pending route, local withdrawal, failed vendor notification, retained decision, matching/conflicting re-entry, owned cleanup and blocked/referrer paths | Source/consumer negative tests passed; P2-2 and P3-2 identify overstated documentation |
| Five distinct SDK boundaries | Fathom attributes/cents; Plausible owned queue/init/readiness/props/referrer transform; GA4 consent-before-config, manual/native separation and send_to quotas; Matomo queue/proxy/context/name/value; Umami factory metadata/automation/limits | All five inspected directly, not sampled; P2-1 and P2-3; vendor transport/autonomy excluded |
| Source package → installed consumers → generated runtime | Full 20-member Git-blob/installed-byte comparison, exact pins/lock/integrity/workflow agreements, fresh installs/checks/builds/audits/dry-runs | B passes; both consumers' generated JS/HTML matched all frozen author outputs byte-for-byte |
| Journey selection → receipt → analytics-free handoff → destination | Both entry points and UI scripts, exact result sets/selected success, same-origin paths, one-time identity, expiry, storage postconditions, clean history replacement before redirect, replay/no-op/failure cleanup; both 16-test suites | No additional finding; textContent rendering, labelled selector/status, keyboard click guard and focus styles inspected; local receipt is not provider ingestion |
| Product docs → exporter → pinned mirror → offline build | All shipped Markdown; exporter source/version/member/link transformation and manifest checks; nine mirror tests; maintained-copy positive/negative correction and unchanged verifier; full independent docs gates | C has the mirrored documentation findings; no new exporter or maintained-copy correction defect |

No unproven sampling discharges a unique boundary. Shared journey-receipt and
Node type-loader files are byte-identical across consumers and were inspected
once; consent fixtures differ only in the explicitly inspected Starlight wrapper
entry and VM timeout. Both distinct configurations/UI wrappers/workflows were
inspected and tested. Historical Alpha.21/Alpha.23 vendor tarballs remain dormant
and are not selected by the prepared dependency, lock, manifest or workflow.
Third-party Astro/Starlight/build tools and pinned GitHub actions are trusted
execution dependencies with recorded identities/roles, not exhaustively audited
third-party source. Workflows have contents-read permissions; the inspected
qualification paths use dry-runs and contain no provider-setting mutation.

## Evidence, freshness and carryover

Fresh independent evidence, 2026-10-29, under
C:/Users/Owner/AppData/Local/Temp/afa-review-internal-alpha24-20261029:

- opening-identity.json and closing-identity.json: full frozen hashes, HEAD/tree/
  upstream, staged/status/nested state and canonical baseline reconciliation.
- artifact-replay.json and installed-artifact-replay.json: every package Git blob,
  installed member and both consumers' generated outputs reconciled.
- fresh-command-results.json and source/astro/stockstarlight/docs/review-*.log:
  source ci/verify (75 tests + typecheck), both consumer ci/test (16 each)/check/
  build/dry-run, docs ci/mirror/nine mirror tests/27 Brand Navigation tests/check/
  build/dry-run, and full plus production audits for every graph — all exit 0.
  All audits had zero vulnerabilities. Node 22.22.2 / npm 11.12.1 for source and
  consumers; Node 24.19.0 / npm 11.12.1 for docs; separate reviewer-owned cache.
- focused-negatives.mjs and focused-negative-results.json: independently derived
  synthetic reproductions for the findings above; no vendor request was made.
- fixture-equivalence-diff.txt: exact shared-fixture differences, explicitly
  accounted for rather than assumed equivalent.

The supplied native browser matrix is an operator summary, not a raw browser
trace. Its exact fixture inputs/output hashes were independently checked; its
Chrome actions were not freshly replayed by this reviewer. The supplied live
provider record reports prior Oct 28–29 observations on deployed Alpha.23,
including saved GA4/Plausible corrections and basic ingestion. Those remain
supplied historical observations. Git comparison independently confirms src,
test and type fixtures are unchanged from 20ab007, supporting only the stated
unchanged-runtime carryover; my new installs/builds verify the changed artifact/
dependency boundary independently. No previous disposition was carried forward.

I did not inspect current authenticated reports, change providers, bypass the
Chrome Fathom client block, establish every peer-version/browser combination,
prove actual SDK-autonomous network silence after withdrawal, or guarantee event
delivery during unload. Those are explicit exclusions, not silently promoted
assurance. Browser network/default behavior of third-party SDKs was not newly
audited. The packet/docs' local-acceptance and autonomy limitations remain
necessary. No production privacy/compliance or full-family acceptance follows.

## Closure and next transition

State: DISPOSITION ISSUED. Known P0/P1 blockers: none. Remaining reviewed-scope
uncertainty is the explicit external/browser/version exclusions above; no
material requested component remains unreviewed. This report's census includes
all known findings, including the lesser defensive/documentation issues.

The product owner may address or explicitly accept P2/P3 residuals. Any correction
creates a new exact candidate and must receive a declared freeze and appropriate
fresh verification/review; this report is then historical for changed members.
It does not require an uncommissioned method audit or authorize a release action.
Requester owns routing, acceptance and any separately authorized implementation,
site integration, publication or deployment. I made no candidate correction.

Residue is preserved precisely in the reviewer-owned temporary directory above
(source archive/unpack, copied projects, installed dependencies, isolated npm
cache, build/dry-run outputs, scripts, logs, checkpoint and this report), plus
C:/Users/Owner/AppData/Local/Temp/afa-internal-review-preflight-20261029.mjs.
No preexisting user or frozen material was cleaned up. Operational note: one
read-output stream was stopped and reread in a raw batch, and an incorrect poll
identifier returned no process; neither altered candidate or evidence state.

INTERNAL CODE REVIEW PASS WITH P2/P3 FINDINGS