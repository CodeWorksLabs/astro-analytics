# Independent code-review report

**Decision:** All three commissioned subgates are satisfied for the exact frozen Alpha.24 candidate. No P0–P3 findings were identified.

## Control record

| Field | Value |
|---|---|
| Review ID | `AFA-ALPHA24-RC-PREPARATION-20261029-01` |
| Report identity | `AFA-ALPHA24-RC-PREPARATION-20261029-01-UCR-FINAL-20261029` |
| Review type | Composite candidate review |
| Candidate | `3bfd887f79efafe8d427fb98ac1f82761f58c07b` |
| Tree | `8c853cbce885e760ad15ea94164afd761dd2e57f` |
| Package | `@codeworkslabs/astro-analytics@0.1.0-alpha.24` |
| Artifact SHA-256 | `2c9975f974c4f4416670f2d3fe4376d5c1110bb1eb376bef385f299f809000aa` |
| Execution profile | Extended Review, read-only canonical/frozen inputs |
| Method audit | Not commissioned |
| Final state | Disposition issued |

The complete [review request](</C:/CodeProjects/Products/Astro Analytics/ALPHA24_REVIEW_REQUEST.md>) was read and verified at its expected SHA-256. The complete [Code Review Doctrine](</C:/CodeProjects/Governance/Boss/CODE_REVIEW_DOCTRINE.md>)—all 1,114 lines including the appendix—was read and verified as the controlling 52,273-byte document with SHA-256 `5610f2ab5b2e9dc2cd649e2e11321dec6b5f1bacd174a1c32babd49174888c5d`.

I inspected prior records as investigation inputs but did not inherit any earlier disposition. I did not exchange findings with the simultaneous independent reviewer. The requester’s only mid-review clarification concerned isolated npm-cache use.

## Threat model

The review covered:

- Package integrity, configuration validation, consent and pageview ownership, event input safety, URL/referrer privacy, lifecycle recovery, and vendor-failure isolation.
- Host/browser, Astro lifecycle, vendor scripts and globals, npm/registry, Git/export/tarball, prepared consumers, docs mirror, and provider dashboards as separate trust zones.
- Hostile configuration and event objects, cross-realm/prototype inputs, blocked routes, query identifiers, pre-existing globals, script errors, vendor replacement, stale manifests, artifact substitution, and dependency tampering.
- Persistence through the document coordinator, consent decision, session storage, vendor globals, generated output, package locks, and documentation provenance.
- Astro 7, supported Starlight versions, Node toolchains, both prepared consumers, and the public documentation mirror.
- Accessibility and authentication boundaries: the package creates no user-facing consent UI; provider IDs are public configuration, while credentials and account mutations remain excluded.

## Coverage and outcomes

| Subgate | Coverage | Outcome |
|---|---|---|
| A — product source/runtime/docs | Complete source and test inspection; validation, lifecycle, five adapters, consent, blocked-route behavior, event boundary, public API, workflow and operator docs | Satisfied |
| B — artifact/dependencies/consumers | Exact tarball, inventory, lock graph, supply-chain evidence, Astro consumer, Starlight consumer, generated runtime output | Satisfied |
| C — docs mirror/qualification | Eleven commit-pinned pages, provenance manifest, mirror tests, corrected Brand Navigation test boundary, offline build and static checks | Satisfied |

No deployment, publication, npm release, provider mutation, credentials work, or product-behavior change was performed. This disposition does not designate the package as an RC or authorize release.

## Evidence ledger

Freshly reproduced:

- Product TypeScript check and all **75/75 tests**.
- Both consumers: **16/16 tests each**, zero-error static checks, and successful builds.
- Fresh generated output contained the expected runtime token, blocked-query policy, and each consumer’s correct provider identities.
- Docs: eleven-page verification, **9/9 mirror-integrity tests**, **27/27 Brand Navigation tests**, offline build, and zero-error static check using Node `24.19.0`.
- The eleven documentation pages were regenerated from the exact product commit and matched the frozen mirror byte-for-byte.
- Artifact inventory: all 20 regular tar members reconciled directly to the exact Git commit bytes.
- Closing freeze replay: **462 ledger members**, zero missing files and zero byte/hash mismatches.

Received evidence independently inspected and validated:

- Exact-toolchain clean-install logs for product, both consumers, and docs.
- Full and production audit results with zero findings.
- Four native Chrome lifecycle fixtures across Astro/Starlight and deferred/external consent.
- Live provider records for both sandboxes, including corrected GA history-pageview settings, Plausible goals, and independently observed provider ingestion.

Carry-forward analysis:

- Alpha.24 changes documentation, package version, and development dependency graph.
- Runtime source, public API, peer eligibility, and behavioral tests are unchanged from Alpha.23.
- Live Alpha.23 provider evidence was therefore admitted only through explicit executable-member equivalence; the prior disposition itself was not inherited.
- Native browser fixtures imported candidate source directly, while exact tarball-to-source reconciliation and prepared-consumer builds closed the package-substitution boundary.

Fresh `npm ci` in the isolated reviewer cache twice encountered npm 11.12.1’s internal “Exit handler never called” failure. This was not treated as candidate evidence. Exact frozen clean-install logs remained available and verified, and fresh execution was performed in reviewer copies using dependency trees from those clean-installed environments.

## Freeze and queue

Opening and closing identity matched:

- HEAD `3bfd887f79efafe8d427fb98ac1f82761f58c07b`
- Tree `8c853cbce885e760ad15ea94164afd761dd2e57f`
- Freeze ledger SHA-256 `0880e3f41e87dc24e64046ca9d710a42501fd6cc8b0ee9485986a1166b191c5b`
- Artifact SHA-256 `2c9975f974c4f4416670f2d3fe4376d5c1110bb1eb376bef385f299f809000aa`

The only product-worktree changes were the expressly excluded RC preparation, successor checkpoint, and review packet records. No frozen implementation input changed, candidate editing remained stopped, and the implementation change queue remained empty.

## Finding census and residual observations

- P0: none.
- P1: none.
- P2: none.
- P3: none.

The Chrome-only Fathom `ERR_BLOCKED_BY_CLIENT` observation remains an environmental/browser-specific residual observation with no established package defect. Separate browser acceptance and provider-maintained ingestion evidence succeeded. Documentation also correctly limits claims about vendor autonomy after scripts have loaded.

Reviewer-owned disposable residue remains at:

`C:\Users\Owner\AppData\Local\Temp\afa-code-reviewer-20261029-01`

It contains review copies, copied dependency trees, generated builds, the isolated npm cache, and npm failure logs. It is not part of the candidate or acceptance evidence.

The requesting lane may now reconcile this report with the other independent review. Any RC designation, publication, deployment, or release remains a separate authorization and gate.

INTERNAL CODE REVIEW PASS
