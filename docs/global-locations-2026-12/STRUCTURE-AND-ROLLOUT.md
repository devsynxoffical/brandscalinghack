# Global location pages: structure and rollout

Started 7 December 2026. The USA stays the primary market. Our only office is New York, and every page says so.

## URL structure

All location pages sit in one flat folder under the `/locations` hub. Each country page links down to its cities, and each city page links up to its country.

| Level | Pattern | Example |
|---|---|---|
| Hub | `/locations` | `/locations` |
| Country | `/locations/{country}` | `/locations/united-kingdom` |
| State or region | `/locations/{region}` | `/locations/california` |
| City | `/locations/{city}` | `/locations/manchester` |

## Phase 1 (live 7 December 2026)

| Country page | City pages |
|---|---|
| `/locations/united-kingdom` | London (existing), Manchester (new) |
| `/locations/australia` | Sydney (existing), Melbourne (new) |
| `/locations/canada` | Toronto (existing), Vancouver (new) |
| `/locations/germany` | Berlin (new) |
| `/locations/united-arab-emirates` | Dubai (new) |
| United States (homepage is the country page) | New York, Los Angeles, Miami, Austin, Dallas (existing) |

## Phases 2 to 4 (live 11 December 2026)

| Group | Pages |
|---|---|
| USA states | California, Texas, Florida, New York State, Illinois |
| USA cities | San Francisco, San Diego, Chicago, Seattle, Boston, Atlanta |
| Second cities | Birmingham and Leeds (UK), Brisbane and Perth (AU), Montreal and Calgary (CA), Munich and Hamburg (DE), Abu Dhabi (UAE) |

Structure added with this batch: the hub groups pages by country, city pages carry a parent level in breadcrumbs (country, or state in the USA), and state pages use State markup.

## Next phases

Each phase ships once the pages of the phase before it are indexed in Google.

| Phase | Pages |
|---|---|
| 5: new countries | Ireland, New Zealand, Netherlands, Singapore, Saudi Arabia |
| 6: regions | England, Scotland, New South Wales, Victoria, Ontario, British Columbia, Bavaria |

## Page standard

Every location page must pass these before it goes live.

- At least 60% of the copy is specific to that place: tax, privacy law, currency, time overlap with New York, local sales calendar, delivery norms.
- Every local fact is checked against an official source on the day of writing.
- No claim of a local office, team or local client result that does not exist.
- Pages are in English. No German or Arabic service claims.
- Title 60 characters or fewer, description 155 or fewer, an answer-first block of 40 to 60 words, and 5 FAQs.
- LocalBusiness schema carries the New York address, with the country or city as the area served.
