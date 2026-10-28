# Astro Analytics successor checkpoint

Updated: 2026-10-27

## Current correction work

The Alpha.22 material below is historical frozen-candidate evidence. The
independent comparison gate concluded BLOCK (P1 5, P2 1), acknowledged by Astro
Boss. Phil through Astro Boss authorized a product-only Alpha.23 correction.
Implementation and local verification are in progress. Read
`ALPHA23_CORRECTION_RECORD.md` for the accepted contract, complete finding queue,
scope and next gate. No consumer/provider change or remote operation is allowed.
Do not treat this working tree as a review freeze until its final source and
package identities have been recorded.

## Authority and boundary

Phil authorized a product-repository-only Alpha.22 correction implementing
runtime consent transitions and revising GA4 pageview ownership. No live-site
repository, provider console, credential, npm publication, push, deployment, or
other external state was changed. The exact candidate now requires a fresh
doctrine-complete review; no prior review disposition carries forward.

## Candidate identity

- Branch: `main`
- Base remote commit: `1fd93c02a86d7ec4b6427a9c3995fa3fdb1c9a67`
- Executable Alpha.22 commit:
  `5a539aca85f9c358b10fedb36492764f9d910b3a`
- Executable tree: `efb624aac2c16557b2a2c70bc5aa3a6cffcbf5cf`
- Version: `0.1.0-alpha.22`
- Local `main` contains the unpushed executable and checkpoint commits; nothing
  was pushed.

Exact local package:

- Filename: `codeworkslabs-astro-analytics-0.1.0-alpha.22.tgz`
- Members: 19
- Packed size: 31,148 bytes
- Unpacked size: 119,346 bytes
- SHA-1: `f523df9b53f7f660985e25d068f3902df510504d`
- SHA-256:
  `d4bce68fb766987a4411dffa5871d8fd114a34a4fc38880f46f58aba3ec98496`
- Integrity:
  `sha512-4CI9WdKqO3xFBKwc/+I5K+TlxG/PC7fte4R9lSdX/La1VpUIUnR7oTk1KcKcweGd/N3xcucoixEXBi6POkalXA==`
- Local artifact path:
  `C:\Users\Owner\AppData\Local\Temp\astro-analytics-alpha22-freeze\codeworkslabs-astro-analytics-0.1.0-alpha.22.tgz`

## Contract and behavior

- The shared browser client is available for consent/status control even when
  custom events are disabled.
- `consentStatuses()` and `window.astroAnalytics.consent()` report per-provider
  `pending`, `granted`, or `denied` state.
- `setConsent("granted" | "denied")` works through imported and direct clients.
- Deferred/external modes implement zero-load basic consent until grant.
- Grant activates all supported adapters without reload. Denial before grant
  creates no vendor script/global. Withdrawal blocks later package events and
  manual pageviews; regrant resumes from the latest confirmed allowed route.
- GA4 receives Consent Mode updates after it has loaded. Other providers expose
  no shared unload/retraction API; already-executed code and previously sent
  data cannot be undone.
- GA4 `pageviews: "provider"` is now ordinary native ownership: config retains
  its normal pageview and Enhanced Measurement owns history changes.
- GA4 `pageviews: "astro"` is explicit manual ownership and forces
  `send_page_view: false`; operators must disable GA history-based page changes.
- GA4 `pageviews: "none"` disables config and manual pageviews.
- `provider.config.send_page_view` is rejected so ownership cannot be silently
  overridden.
- GA4 provider-owned pageviews are rejected with `blockedQueryParameters`,
  because native history tracking cannot honor the package route boundary.
- Fathom, Plausible, Matomo, and Umami retain package-owned confirmed-route
  behavior for both `provider` and `astro`; their differences are documented.

## Fresh verification

- `npm run typecheck`: PASS.
- `npm test`: 38/38 PASS.
- Covered immediate/granted, pending/denied zero-load, denied-to-granted,
  granted-to-denied, repeated transitions, regrant, initial and ClientRouter
  routes, events around transitions, all five providers, plain Astro, and
  Starlight.
- Package dry run and exact pack: PASS; inventory and identities above.
- `npm audit --omit=dev --json`: zero vulnerabilities.
- Full development audit: UNAVAILABLE after two npm registry audit-endpoint
  failures; do not represent it as a clean result.
- `git diff --check`: PASS with expected CRLF-to-LF policy notices only.

## Consumer state

No consumer was edited. Both current CodeWorksLabs sandbox repositories remain
on the exact Alpha.21 artifact and workflows pinned to product commit
`40713fc7f52ac1b3a0e968d995de10640f851934`. Alpha.22 changes the GA4 default
and rejects GA4 provider ownership with blocked-query privacy, so each consumer
must make an explicit ownership decision before a later trial. Site-specific
Measurement IDs remain site-side.

## Gate and exact next action

Freeze this candidate and commission simultaneous internal and external
doctrine-complete review against the executable commit, tree, package bytes,
tests, public contracts, and consumer interaction risks above. Do not alter the
candidate, push, publish, update consumers, deploy, or contact providers before
review disposition and Phil's next authorization.
