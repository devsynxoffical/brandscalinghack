# Writer brief: international country and city pages (7 December 2026)

You are writing location pages for www.brandscalinghacks.com (Brand Scaling, a New York DTC marketing agency, founder Gaurav Kapoor). Repo: /home/user/brandscalinghack. Pages are JS data objects.

## Model to copy exactly
Read src/data/pages/locations-intl.js (the /locations/london entry is the gold standard) and copy its structure and tone: path, kind 'location', primaryKeyword, location {city?, region?, country (ISO-2)}, titleTag, metaDescription, h1, eyebrow, quickAnswer {question, answer}, intro, sections [{id,h2,content,list?,table?,sources?}], proof, faqs, related, cta, serviceType. Add `published: '2026-12-07'` and `updated: '2026-12-07'`. For a COUNTRY page omit `city` in location (use `{ region: '<Country name>', country: 'XX' }`).

## Hard rules
1. Honesty about presence. Brand Scaling's ONLY office is 27 W 24th Street, Suite 702, New York, NY 10010. It has no office, team or meetings in any other country or city. Every page must say this plainly in the intro and in an FAQ ("Do you have an office in X?" answer: No ...). Work is remote from New York.
2. Real facts only. Never invent results, clients, statistics, market sizes, prices or testimonials. The ONLY country-specific result that exists is the UK one: a UK skincare brand, EUR 118,000 in its first month, /cases/118k-first-month-scaling-uk-skincare-brand. For every other country say plainly that we have no published result from that country yet, and use agency-wide proof only:
   - $50M+ Meta ad spend managed (link /meta-ads-agency)
   - 30 to 50+ new ad creatives a month (link /creative-strategy-agency)
   - $2.3M in sales at 11.6x ROAS on $200K Meta spend, full year: /cases/dtc-case-study-2-3m-sales-at-11-6x-roas
   - $146,184 in 27 days at 3.64x ROAS, skincare: /cases/skincare-case-study-146184-in-27-days
   - Works with brands spending at least $10K to $20K a month on ads; pricing quoted after a free Brand Growth Audit; four phases: Foundation days 1 to 14, Test days 15 to 45, Optimize days 45 to 90, Scale from day 90.
3. Local facts (VAT/GST/sales tax rates, consent and privacy law names, public holidays and sale days, currency, time zone offsets from New York, carriers) must be verified TODAY with WebSearch, preferring official sources (government, tax authority, regulator). Put each source in that section's `sources: [{ href, text }]` and say "checked on 7 December 2026" in the text where a rate or rule is quoted. If you cannot verify a fact, leave it out. Do not quote market-size or ecommerce-penetration statistics.
4. Language: all pages are in English. For Germany and the UAE, say we work in English; do NOT claim German or Arabic ad copy capability. Say local-language copy needs a native writer or reviewer on the brand's side.
5. No legal or tax advice: include one line that tax and privacy points are general information, not legal or tax advice.
6. No em dashes, no en dashes (use commas, colons or "to"). American English spelling in our own voice. Short sentences. No hype words. No emojis.
7. Page standard:
   - titleTag: 60 characters or fewer including " | Brand Scaling" (drop the suffix if needed); starts with the primary keyword.
   - metaDescription: 155 characters or fewer.
   - h1 contains the primary keyword.
   - quickAnswer.answer: 40 to 60 words.
   - 5 or 6 sections, about 1,000 to 1,500 words in total; at least one `table` ({headers, rows}) or `list` per page.
   - 5 FAQs, each answer 40 to 80 words.
   - `proof`: 3 items like the London page (value, label, note, href), agency-wide unless UK.
   - `related`: 5 to 7 internal URLs from docs/kw-plan-2026-12-01/valid-internal-urls.txt, plus the other new pages listed below. A city page must link to its country page; a country page must link to its city pages and to /locations.
   - cta {heading, text} for the free Brand Growth Audit over video.
8. Uniqueness. A city page must NOT repeat its country page. At least 60% of a city page must be specific to that city or its state/province: time zone and the working overlap with New York, state or provincial tax differences, regional public holidays and sale days, local delivery expectations. The country page covers the national rules (tax system, privacy law, national calendar, currency, cross-border selling from the US). If a section would be the same as the country page, replace it with a short pointer to the country page.
9. Do NOT edit any existing file. Do NOT run npm build or git. Create only your own file, as `// header comment` then `export default [ ... ];`.

## New pages in this batch (you may link to all of them)
/locations/united-kingdom, /locations/manchester, /locations/australia, /locations/melbourne, /locations/canada, /locations/vancouver, /locations/germany, /locations/berlin, /locations/united-arab-emirates, /locations/dubai
Existing: /locations, /locations/new-york, /locations/london, /locations/toronto, /locations/sydney

## Validate before you finish
- `node -e "import('/home/user/brandscalinghack/<file>').then(m=>console.log(m.default.length))"` loads.
- With a small node script check: titleTag <= 60, metaDescription <= 155, quickAnswer 40 to 60 words, 5 FAQs of 40 to 80 words, no "—" or "–", every related URL is valid.

## Report back
File path; each page's path, title and primary keyword; every source used; any fact you could not verify and left out.
