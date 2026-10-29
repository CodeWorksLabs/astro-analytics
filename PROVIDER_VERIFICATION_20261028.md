# Sandbox provider verification — 2026-10-28

## COMPLETED — Fathom and Matomo follow-up, 2026-10-29

The pending provider-side follow-up is now complete for BOTH sandboxes.
This section supersedes every incomplete/expired-session note below.

After Phil renewed the expired Matomo login, fresh signed-in report reads
independently confirmed the stored last verification run. No new site visits
or test events were generated in this completion turn, and no provider
setting was changed. No source changes, commits, pushes or deployments.

| Provider | Astro sandbox | Starlight sandbox |
| --- | --- | --- |
| Fathom, Last 7 Days Oct 23–29 UTC | 6 pageviews; exact cwl_astro_journey_continued, 1 unique / 2 completions | 4 pageviews; exact cwl_starlight_journey_continued, 1 unique / 2 completions; landing and destination 2 views each |
| Matomo, day 2026-10-29 | 11 pageviews; stored landing -> cwl_astro_journey_continued -> destination sequences, including the last run | 12 pageviews; stored landing -> cwl_starlight_journey_continued -> destination sequences, including the last run |

Matomo site 2 latest stored sequence (provider report/server time): landing
04:37:18, exact named event between the page actions, destination 04:37:45.
The other post-change sequence is 04:35:44 -> named event -> 04:36:52.
Matomo site 3 latest stored sequence: landing 04:37:48 -> exact named event ->
destination 04:37:55; other post-change sequence 04:36:53 -> named event ->
04:37:05. Full URLs match the correct sandbox hostname and clean
/analytics/ and /analytics/next/ routes. These are provider-maintained visit
log entries, independent of the browser acceptance receipts.

This closes ingestion verification for the last bounded run across Fathom,
Plausible, GA4 and Matomo on both sites. Prior Plausible goal conversion and
GA4 event evidence remains at its separately recorded observation. This does
not close the separate Chrome Fathom adapter-not-loaded observation, every
privacy/withdrawal gate or a product release gate. Umami's provider report was
not freshly read in this turn. No further traffic or settings action is needed
to complete this specific Fathom/Matomo verification request.

## Read-only completion follow-up — 2026-10-29

Phil requested finishing Fathom/Matomo for both sandboxes with no further
provider setting changes. No new sandbox visits or test events generated.

Fathom independently freshly confirmed BOTH sites in Last 7 Days (Oct 23–29,
UTC report):

- Astro KVFDQBQP: 6 pageviews and 2 event completions;
  cwl_astro_journey_continued explicitly shown, 1 unique / 2 completions.
- Starlight FRMRGPFB: 4 pageviews, /analytics/ 2 and /analytics/next/ 2;
  cwl_starlight_journey_continued explicitly shown, 1 unique / 2 completions.
- These close the pending Fathom follow-up: event totals rose from the
  original 1 per site to 2 after the prior bounded verification run.
- Astro Pages detail panel returned a refreshable report error during this
  read, while overall pageviews and its exact named event table loaded.
  Do not describe that report-panel error as a tracking failure. Earlier
  route-level evidence remains preserved. Optional full-page screenshot failed;
  no new Fathom screenshot is claimed from that attempt.

Matomo signed-in session has expired due to inactivity. Fresh dated Starlight
report navigation showed the sign-in page and explicit session-expired error.
An async user-input request asks Phil to sign in again at
https://matomo.codeworkslabs.net/; the login tab was marked handoff. No
credentials retrieved/entered, no settings changed. Matomo completion is
pending sign-in; fresh final checks must NOT be claimed yet. Continue reading
stored Oct 29 reports for site 2 and 3 after access is restored; no more test
traffic needed. Original counts were 3 named events each before the final
run; Astro subsequently rose to 5 category events. Inspect exact named action
counts and landing/event/destination sequences for both to close the gate.

## Current result after authorized provider corrections

All four requested provider changes are complete and verified saved:

- GA4 Astro G-BZRRREHHE5 and Starlight G-SW9Z74X4XT: Page changes based on
  browser history events OFF. Overall Enhanced Measurement ON, Page loads ON,
  all other existing event options unchanged. Each saved state was independently
  reopened/read, Astro in a separate fresh tab. This closes the observed
  mismatch with historyPageviewsDisabled: true; it does not claim every wider
  privacy/withdrawal/native-navigation gate has been executed.
- Plausible: exact cwl_astro_journey_continued and
  cwl_starlight_journey_continued goals created only in their corresponding
  sandbox properties, individually, after checking for duplicates. Saved lists
  verified. No old spaced event, bulk detected-event additions, custom-property
  constraints, revenue or other tracking settings changed.

Fresh post-change verification:

- One real Chrome journey per site, selecting Plausible; four adapters accepted,
  Fathom reported adapter-not-loaded. One separate real IAB journey per site
  selecting Fathom; all five accepted. Both routes reached clean destinations.
  Do not repeat traffic merely because report automation failed.
- Plausible Realtime independently confirms BOTH exact named goal conversions:
  1 unique / 2 total each, four route pageviews each. Actual goal counts, not
  merely the earlier received-event suggestions. Both landing/destination
  routes observed in provider reports.
- GA4 Realtime independently confirms both named events and both sites'
  distinct landing/destination titles after these fresh journeys. Counts at
  observation: Astro event 2, Starlight event 1; ingestion latency/count parity
  is not guaranteed. No claim that missing historical attempts were recovered.
- Fathom Astro report shows event completions 1 -> 2 and each journey route
  views 1 -> 2. Matomo Astro event category count 3 -> 5. Reading their final
  exact named follow-ups and Starlight's fresh Fathom/Matomo reports was blocked
  by repeated CDP deadlines / Debugger unattached / CUA kernel resets, including
  a final fresh-tab recovery. Those remaining fresh report checks are INCOMPLETE.
  Earlier independent Fathom/Matomo named-event ingestion for both sites remains
  valid historical evidence; their settings were not changed. Do not describe
  all post-change provider reporting as freshly complete.
- Umami was not freshly inspected in this turn; prior provider ingestion is
  historical, and fresh IAB receipts accepted its events. No setting changed.

No application source, lockfiles, commits, pushes, deployments, credentials or
unrelated provider changes. Only continuity records edited locally. Existing
Chrome Fathom load failure remains an unresolved browser-specific observation.

Remaining next action when browser control is healthy: read the already-created
Fathom/Matomo events for both sites, without generating more traffic or changing
settings. No additional approval needed for these scoped read-only checks.
The chronological working notes below retain the exact partial-action history;
this section supersedes their pending/superseded boundaries and statuses.

## Next authorization — wait for Codex update

RESUMED after update: Phil said "back, please proceed". Work is now active.
UPDATE 3: BOTH GA4 history settings are now independently verified persisted
OFF. Astro was checked in a separate fresh tab after saving; screenshot
ga4-astro-history-disabled-20261028.png exists alongside Starlight's screenshot.
Overall Enhanced Measurement remains ON on both, with all other options on.
Both matching Plausible goals are saved. Fresh post-change Chrome journeys
and separate IAB journeys completed for each site. IAB receipts show all five
adapters accepted; Chrome receipts show four accepted, Fathom not loaded.
Plausible Realtime shows named goal conversions for BOTH sites: 1 unique,
2 total, four pageviews, correct landing/destination routes per site.
Starlight conversion screenshot exists; Astro conversion screenshot attempted
just before a kernel-reset timeout, file existence must be checked.
GA4 Realtime post-change shows both named events (Astro 2, Starlight 1 at
observation) and distinct landing/destination titles for both. Fathom Astro
event completions rose from 1 to 2, routes each from 1 to 2 views. Matomo
Astro category event count rose from 3 to 5. Exact named report follow-up,
Fathom Starlight and Matomo Starlight fresh counts still being finalized.
One tool call timed out and reset the CUA kernel while reading these reports;
do not repeat journeys. Provider changes are complete; remaining actions are
read-only report confirmation, saved evidence and final continuity updates.
UPDATE 2: Starlight GA4 history-change pageviews were unchecked and Save
submitted. Reopening the editor independently confirmed the persisted history
checkbox is unchecked, Page loads remains checked/disabled, and overall
Enhanced Measurement remains enabled. All other six event switches stayed on.
Screenshot ga4-starlight-history-disabled-20261028.png saved in the evidence
directory. Starlight now also shows Receiving traffic in past 48 hours, closing
the earlier conflicting administration indicator. The same recovered tab has
navigated to Astro stream 15764265298 for its pending persistence check.
Both Plausible saved-goal screenshots now exist; the Starlight capture was
successfully repeated from an independent fresh settings tab after recovery.
UPDATE: Both matching Plausible custom-event goals are now saved and visible
in their respective goal lists. Only cwl_astro_journey_continued and
cwl_starlight_journey_continued were added; no bulk import of detected events.
Astro saved-goal screenshot exists as plausible-astro-goal-saved-20261028.png
in the existing visualization evidence directory. Starlight screenshot attempt
failed with Debugger unattached; its saved list was independently read first.
Fresh post-goal browser journeys and conversion report verification pending.
GA browser and then Plausible CDP control have reported Debugger unattached.
Do not assume subsequent operations succeeded or repeat saves blindly.
Astro stream G-BZRRREHHE5 was freshly identified; its history-change checkbox
was checked, then explicitly unchecked. Other six Enhanced Measurement
switches remained checked, and Page loads remained checked/disabled. Save was
clicked and the editor closed. Persisted-state verification is still pending
because subsequent CDP input operations timed out. Do not blindly repeat Save
or assume full completion. A fresh GA tab at the Astro stream detail URL is
loading. Starlight GA4 history setting has NOT been changed in this turn.
Continue from fresh visible UI state.

Phil is updating Codex and explicitly authorized the following work AFTER
returning from that update. Do not start these mutations before he returns:

1. Disable only Page changes based on browser history events on both GA4 web
   streams: Astro G-BZRRREHHE5 and Starlight G-SW9Z74X4XT. Leave overall
   Enhanced Measurement and its other options unchanged.
2. Add only the matching Plausible custom-event journey goal for each site:
   astro.sandbox.codeworkslabs.dev -> cwl_astro_journey_continued;
   stockstarlight.sandbox.codeworkslabs.dev -> cwl_starlight_journey_continued.
   Inspect existing goals first to avoid duplicates; do not add the historical
   spaced Astro event or unrelated detected events in bulk.
3. Verify both saved GA4 history-checkbox states and both goal definitions,
   then run bounded real browser journeys and confirm provider-side results
   for both sandboxes again. Preserve distinctions between local adapter
   acceptance, received-event evidence and goal conversion counts.

This supersedes the previous no-provider-setting-changes boundary for these
specific changes only. No new source changes, push, deployment, credentials,
permissions or unrelated provider changes are authorized. Maintain the current
checkpoint after mutations and leave screenshot evidence of saved settings.

Current continuation checkpoint (America/Los_Angeles). Phil lifted the old
cease and explicitly requested provider-side confirmation for both deployed
sandboxes, with no provider setting changes. This is a read-only reporting
phase plus bounded real browser journey tests; no new push or deployment.

## Deployed identities

- Astro: CodeWorksLabs/astro-sandbox-codeworkslabs-dev main
  0701b0078f30a7fe4db48ef4f7467d34f477bea0. GitHub Verify 40797610557 and
  Cloudflare build 9f74076b-6671-4a43-9da9-e489a8ddd252 succeeded.
- Starlight: CodeWorksLabs/stockstarlight-sandbox-codeworkslabs-dev main
  8e10b4c711ecaf7eb786eccd10e8a93e395cd660. GitHub Verify 40797674618 and
  Cloudflare build bdd288bd-84e8-4b9e-bbf9-395d959e5247 succeeded.
- Both use the exact Alpha.23 artifact SHA-256
  190408df5cc9b34462081ed213669cbf1149d84e11123969cc82624a87691127.
- Product source remains at 20ab007c597d1750c2a6234741d368d36665ce4c;
  this verification does not publish or push product source.

## Fresh provider evidence

Follow-up verification after Phil signed into Matomo: 2026-10-28 local /
2026-10-29 UTC. This follow-up supersedes the pending states below where
explicitly stated. No provider settings were changed.

- Matomo complete for both sites. Astro site 2 shows 7 pageviews and 3 events;
  Event Actions names cwl_astro_journey_continued with count 3. Its visit log
  independently shows landing -> named event -> destination. Starlight site 3
  shows 6 pageviews and 3 named cwl_starlight_journey_continued events in its
  visit log, between the correct full landing/destination URLs. Matomo report
  date Today is Oct 29 in its reporting timezone; initial Yesterday omitted
  the live tests. Do not confuse this with the local Oct 28 date.
- GA4 now independently displays cwl_starlight_journey_continued (count 1)
  in Realtime with Starlight landing and destination titles, after one bounded
  follow-up UI journey. Astro event was independently confirmed earlier.
  Earlier Starlight attempts were absent; no proven cause established. The
  code calls gtag then immediately navigates without a completion callback,
  which is a possible delivery race, not a demonstrated root cause. Do not
  claim a code fix was made or all earlier events were eventually received.
- Plausible goal lists for both sites contain only Form: Submission, File
  Download, Outbound Link: Click, and 404. The matching journey goals are
  absent. Official docs require matching custom-event goals for dashboard
  display: https://plausible.io/docs/custom-event-goals and
  https://plausible.io/docs/goal-conversions. The unsubmitted goal form's
  detected-event suggestions independently expose cwl_astro_journey_continued
  as received but unconfigured, alongside the historical spaced event name.
  Starlight detected-event dialog reports one received unconfigured event;
  its name suggestion independently confirms
  cwl_starlight_journey_continued. Both named events' ingestion is therefore
  confirmed, although no goal conversion counts are available. No goal was added,
  form submitted, text value entered, switch toggled, or Save clicked.

## Current GA4 configuration discrepancy

Phil's earlier report that history pageviews were disabled remains valid
historical operator evidence. In this follow-up Phil checked, without changing
anything, and reported Enhanced Measurement currently enabled on both streams.
Read-only UI inspection independently shows overall Enhanced Measurement ON
AND Page changes based on browser history events CHECKED for BOTH streams:
Astro G-BZRRREHHE5 and Starlight G-SW9Z74X4XT. Editors were closed unsaved.
No claim is made about who/what changed the state or when.

Both deployed configurations still specify pageviews: astro and
historyPageviewsDisabled: true. That assertion no longer matches the observed
provider settings. This is an unresolved configuration prerequisite for the
Astro-owned history/privacy contract, even though ingestion is demonstrated.
Do not treat ingestion evidence as complete compatibility/privacy acceptance.
No setting or code correction is authorized by this read-only investigation.

The Starlight stream administration panel also says no data received in past
48 hours, while the same property's Realtime independently contains the
Starlight journey/pageviews. Preserve this conflicting UI indicator; do not
use it to negate the stronger received-event/URL evidence or assert its cause.

## Follow-up completion and next work

The requested provider-side ingestion verification is complete: Fathom,
Plausible, GA4 and Matomo each have independently observed evidence for both
sites' pageviews and named journey events. Umami was confirmed earlier too.
Plausible evidence is its provider-maintained detected-event suggestions;
goal dashboard conversion counts remain unavailable until separately authorized
goal creation. No settings were changed, including Enhanced Measurement.

Saved screenshots outside repositories:
ga4-starlight-event-confirmed-20261028.png and
plausible-starlight-received-event-20261028.png under
C:\Users\Owner\.codex\visualizations\2026\09\08\01a08227-74e2-7f00-834f-3c524153e8cc.
The empty Plausible form was left by navigating back to its site report;
nothing was submitted. Browser automation recovered after repeated timeouts;
no DevTools network evidence was acquired. No further traffic loops needed.

Separate next decisions: reconcile both GA4 history-pageview settings with
the deployed Astro-owned mode; optionally create the two matching Plausible
custom-event goals to expose conversion counts. Both require separate provider
change authorization. Do not silently change either to complete a green gate.

No source/config/lock edits, commits, pushes, publication, deployment, provider
changes or credentials work were performed in this follow-up. Only continuity
records were edited. Product record changes remain local and uncommitted.

### Historical observations retained below

Fathom: both property reports show /analytics/ and /analytics/next/ pageviews
and one corresponding named cwl_astro_journey_continued or
cwl_starlight_journey_continued event completion. Last 7 Days was selected;
provider timezone spans Oct 23–29. Actual provider ingestion confirmed.

Plausible: Astro Today (Oct 28) shows six pageviews, including landing and
destination routes. Starlight Realtime shows one visitor and two pageviews,
with /analytics/ and /analytics/next/ after one regular Chrome journey.
Default Last 28 Days initially showed zero while today's traffic was visible;
Realtime directly confirmed new ingestion. Named custom events have not been
confirmed in Goals; do not create goals or change provider settings.

GA4: Realtime shows both sites' distinct landing and destination page titles
(four pageviews after the first two regular Chrome journeys). Drilling into
page_view -> page_location independently displayed all four full URLs, with
the correct sandbox hostnames and clean /analytics/ and /analytics/next/
paths. Astro's named journey event is visible. Starlight's named event remains
pending confirmation. One additional Starlight journey explicitly selected
GA4 and received adapter acceptance; do not repeatedly generate traffic.

Matomo: signed out, empty login form. Phil was asked through the async input
tool to sign in at https://matomo.codeworkslabs.net/; no credentials requested
in chat, retrieved, or entered. Provider-side ingestion remains unconfirmed.

Umami: both named journey events and landing/destination pageviews were
confirmed in signed-in provider reports earlier in this same rollout phase.

## Execution limits and next action

Both regular Chrome journeys accepted Plausible, GA4, Matomo and Umami;
Fathom reported adapter-not-loaded. Separate in-app browser journeys accepted
all five, and Fathom provider reports independently confirm ingestion. Cause
of the Chrome Fathom load failure remains unestablished. Adapter acceptance
alone never establishes ingestion.

Use existing CUA Chrome advanced tabs API; automatic AX snapshots during
createBrowserTab frequently time out. Current browser runtime handles:
providerBrowser, fathomReport, plausibleReport, gaReport, matomoReport,
astroChromeTest, starlightChromeTest. No network/HAR capability is available.
Continue GA4 report checks, then Matomo after user sign-in. No settings,
credentials, consent defaults, filters, tracking IDs or account access changed.

Site-specific ROLLOUT_20261028.md and SUCCESSOR_CHECKPOINT.md records were
updated locally in the prior rollout turn and remain uncommitted. Do not push
record changes casually: these site repositories deploy automatically on push.
The older product checkpoint below is historical for the product freeze;
its claims that sandboxes remain on Alpha.21 are superseded by this record.
