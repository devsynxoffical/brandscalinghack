# Writer brief, phases 2 to 4 (11 December 2026)

Read docs/global-locations-2026-12/WRITER-BRIEF.md first. Every rule there applies. This file only lists what changes for this batch.

## Changes from the first brief
- Dates: use `published: '2026-12-11'` and `updated: '2026-12-11'`, and write "checked on 11 December 2026" where a rate or rule is quoted. Verify every local fact today with WebSearch (official sources first).
- US STATE pages: model is the /locations/united-kingdom entry in src/data/pages/locations-global-1.js for depth, adapted to a state. Use `location: { state: '<State name>', region: '<State name>', country: 'US' }` (no `city`). Primary keyword pattern: "ecommerce marketing agency <state>". A state page covers state-level rules: state sales tax rate and what local add-ons exist, economic nexus threshold for remote sellers, the state consumer privacy law if one is in force (name, who it applies to), time zone(s) and overlap with New York, state sales tax holidays if any. It links down to its city pages and up to /locations. For New York State, note that our office is in New York City and link /locations/new-york; do not repeat that page.
- US CITY pages: model is /locations/austin in src/data/pages/locations-us.js plus the uniqueness rule. Use `location: { city, region: '<State>', country: 'US' }`. A city page covers the combined local sales tax rate in that city, time zone and working overlap with New York, and points to the state page for state rules. Primary keyword pattern: pick the most natural of "ecommerce marketing agency <city>" or "shopify agency <city>".
- Second cities outside the US: same rules as the Manchester, Melbourne, Vancouver, Berlin and Dubai pages (src/data/pages/locations-global-*.js). Link up to the existing country page and across to the sibling city.
- Do not invent facts about the local business scene, local brands, neighbourhoods, events or market size. No "home to many DTC brands" style claims unless an official source supports it and is cited.
- No claim of a local office, team, meeting or local client result. No published result exists for any of these places.
- Valid internal URLs: docs/kw-plan-2026-12-01/valid-internal-urls.txt plus every /locations path listed below. Note that /klaviyo-agency and /ecommerce-ppc-agency are the current URLs for email and PPC.
- Create only your own file. Do not edit other files. Do not run npm build or git.

## All location paths you may link to
Existing: /locations, /locations/new-york, /locations/los-angeles, /locations/miami, /locations/austin, /locations/dallas, /locations/united-kingdom, /locations/london, /locations/manchester, /locations/australia, /locations/sydney, /locations/melbourne, /locations/canada, /locations/toronto, /locations/vancouver, /locations/germany, /locations/berlin, /locations/united-arab-emirates, /locations/dubai
New in this batch: /locations/california, /locations/texas, /locations/florida, /locations/new-york-state, /locations/illinois, /locations/san-francisco, /locations/chicago, /locations/san-diego, /locations/seattle, /locations/boston, /locations/atlanta, /locations/birmingham, /locations/leeds, /locations/brisbane, /locations/perth, /locations/montreal, /locations/calgary, /locations/munich, /locations/hamburg, /locations/abu-dhabi

## Validate and report as in the first brief
Also report, per page, the word count and the list of facts you left out because you could not verify them.
