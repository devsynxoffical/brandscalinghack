# SEO recovery plan: www.brandscalinghacks.com

Written 23 Dec 2026 (Day 0). Data: Search Console 24 Sep to 22 Dec 2026 (seo-ops/data), page inventory from the
built site (seo-ops/pages.csv, made by seo-ops/inventory.py), index status of the 99 indexable pages with no
impressions (seo-ops/data/index-status.csv). Nothing in sections 3 to 6 is applied until the owner approves it.

## 1. Where the site stands

- 337 pages built. 254 are indexable and in the sitemap, 81 thin case studies carry noindex by rule, 2 point to an original with a canonical.
- Of the 254 indexable pages: 191 are indexed (155 show impressions, 36 confirmed by URL Inspection), 33 are "Discovered, currently not indexed", 30 are "URL is unknown to Google".
- The 63 unindexed pages return 200, are in the sitemap and are linked from other pages (most from every page), so there is no technical block. Google is not spending crawl on them, which matches the low authority finding.
- Template similarity (share of a page's text found in its closest sibling): locations 27% average, 37% highest; industries 16%; comparisons 17%; tools 10%; blog 4%. No group is over the 40% line.
- Under 600 unique words: 44 of 45 indexable case studies (276 to 400 words each), 4 case study category hubs (157 to 224 unique words), /locations/austin (572) and /locations/dallas (591), plus /about, /book, /contact, /privacy-policy, /terms and the /glossary hub, which are not ranking pages.
- 90 days: 20 clicks, 13,040 impressions. Last 7 days (16 to 22 Dec): 3,461 impressions, 4 clicks. 7 days before: 3,760 impressions, 2 clicks.

## 2. Keep and improve (no approval needed, 3 a day under the 7-day rule)

Striking distance pages (position 4 to 30, by impressions), in the order they will be worked:

| Page | Impressions 90d | Position | Main queries | Earliest next edit |
|---|---|---|---|---|
| /blog/performance-marketing-agency | 1,569 | 27.9 | dtc marketing agency, dtc growth agency, dtc performance agency | 24 Dec |
| /blog/meta-ads-library | 684 | 21.6 | meta ad library, meta ads library | 28 Dec |
| /viral-creatives | 248 | 16.3 | video ad creative scaling | 25 Dec |
| /compare/autods-pricing | 233 | 22.2 | autods pricing, autods price | 29 Dec |
| /compare/omnisend-vs-klaviyo | 149 | 17.4 | omnisend vs klaviyo | 28 Dec |
| /compare/winning-hunter-review | 135 | 20.8 | winning hunter | now |
| /tools/markup-calculator | 85 | 28.1 | markup calculator | now |
| /compare/shopify-vs-squarespace | 64 | 25.7 | shopify vs squarespace cost | 24 Dec |
| /compare/koala-inspector-review | 48 | 12.6 | koala inspector | now |
| /compare/minea-review, /compare/ppspy-review | 41 each | 19.7, 17.7 | minea, ppspy | now |
| /blog/free-shopify-themes | 42 | 25.5 | free shopify themes | now |
| /compare/shophunter-review, /compare/meta-ads-vs-tiktok-ads, /compare/shopify-vs-etsy, /compare/agency-vs-in-house-media-buyer | 35 to 38 | 21 to 26 | | now |
| /for/supplements, /compare/ecomhunt-review, /roas-improvement-agency | 20 to 55 | 18.6 to 20.3 | | done 23 Dec, next 30 Dec |

Buyer pages far from page 1 that need depth and links, not only titles: /shopify-agency (574 impressions, 53.5; done 23 Dec),
/meta-ads-agency (203, 48.5), /cro-agency (73, 59.9), /tiktok-shop-agency (59, 61.8), /klaviyo-agency (27, 43.4), /locations/new-york (213, 62.8), /locations/london (257, 62.1).

Title rule kept from 20 Dec: a page already in the top 20 for its main query keeps its title and description (two such rewrites on 15 Dec were followed by drops and were reverted). Those pages get content, FAQs and links. Titles are rewritten only below position 20.

## 3. Noindex list (needs owner approval)

20 case studies are indexable, under 600 words and not indexed by Google. Proposal: set them to noindex, follow (same rule as the other 81), keep them live and listed on the hubs. This leaves 25 indexable case studies, all with impressions.

| Case study | Words | Google status |
|---|---|---|
| /cases/118k-first-month-scaling-uk-skincare-brand | 359 | URL is unknown to Google |
| /cases/dropshipping-case-study-10809-in-24-hours | 569 | URL is unknown to Google |
| /cases/dropshipping-case-study-117k-in-one-month | 276 | Discovered - currently not indexed |
| /cases/dropshipping-case-study-491798-in-one-month | 658 | URL is unknown to Google |
| /cases/dropshipping-case-study-80227-in-7-days | 460 | Discovered - currently not indexed |
| /cases/dropshipping-case-study-99576-in-5-days | 566 | Discovered - currently not indexed |
| /cases/drove-54k-7-days-using-manual-bidding-campaigns-jewelry | 616 | URL is unknown to Google |
| /cases/dtc-case-study-128k-in-14-days | 597 | Discovered - currently not indexed |
| /cases/dtc-case-study-153163-in-one-month | 570 | Discovered - currently not indexed |
| /cases/dtc-case-study-165k-in-22-days | 383 | Discovered - currently not indexed |
| /cases/dtc-case-study-16k-in-one-day | 562 | Discovered - currently not indexed |
| /cases/dtc-case-study-53387-in-one-day | 531 | Discovered - currently not indexed |
| /cases/dtc-case-study-61960-in-one-day | 615 | URL is unknown to Google |
| /cases/dtc-case-study-64000-in-24-days | 585 | URL is unknown to Google |
| /cases/dtc-case-study-68510-in-one-day | 448 | Discovered - currently not indexed |
| /cases/fitness-case-study-80k-in-24-hours | 305 | URL is unknown to Google |
| /cases/high-ticket-case-study-100k-in-23-days | 484 | Discovered - currently not indexed |
| /cases/high-ticket-case-study-40669-in-7-days | 529 | Discovered - currently not indexed |
| /cases/skincare-case-study-1-6m-in-one-year | 562 | Discovered - currently not indexed |
| /cases/skincare-case-study-100k-in-one-month | 413 | Discovered - currently not indexed |

## 4. Off-topic content (needs owner approval)

- "consumer packaged goods" and "cpg" queries (1,073 impressions, position 67, no buyers). The /glossary/cpg page was already merged into a glossary guide and redirected on 9 Dec. Proposal: remove the CPG term section from that guide so the site stops ranking for it. The redirect stays.
- /glossary/ltv (219 impressions, position 82) and /glossary/conversions-api (117, 51) were merged the same day; no action.

## 5. Merge, 404, 410 and redirect lists

- Merge: none new. 23 glossary pages were merged into 4 guides on 9 Dec.
- 404 or 410: none. The sweep finds 0 broken internal links and the sitemap lists only 200, indexable URLs.
- Redirects: none new. 200 redirects are in place; 0 internal links point to a redirected URL.

## 6. New page candidates (needs owner approval before building)

- DONE 2 Jan 2027 (owner prompt version 2, section 7.3). - /dtc-marketing-agency for "dtc marketing agency" (533 impressions at 34.8, buyer intent). Today the query lands on the blog guide /blog/performance-marketing-agency, not a service page. Risk: two pages competing for one keyword, so the guide would be retargeted to "dtc performance marketing" if this is built. Volume and difficulty: [[TODO: keyword tool]].

## 7. Pages Google has not indexed (owner action in Search Console)

Request indexing for these in Search Console, about 10 a day, money pages first. Case studies are in section 3.

| Page | Type | Google status |
|---|---|---|
| /bfcm-ads-management | core | URL is unknown to Google |
| /blog/black-friday-discount-strategy | blog | URL is unknown to Google |
| /blog/dtc-affiliate-program | blog | URL is unknown to Google |
| /blog/ecommerce-profit-margin | blog | Discovered - currently not indexed |
| /blog/how-much-does-a-dtc-agency-cost | blog | Discovered - currently not indexed |
| /blog/how-to-scale-a-dtc-brand | blog | Discovered - currently not indexed |
| /blog/how-to-scale-facebook-ads | blog | Discovered - currently not indexed |
| /blog/meta-ad-account-restricted | blog | Discovered - currently not indexed |
| /blog/meta-ads-creative-testing | blog | Discovered - currently not indexed |
| /blog/meta-ads-learning-phase | blog | Discovered - currently not indexed |
| /blog/meta-advantage-plus-guide | blog | Discovered - currently not indexed |
| /blog/q4-ecommerce-ads-strategy | blog | URL is unknown to Google |
| /blog/questions-to-ask-meta-ads-agency | blog | URL is unknown to Google |
| /blog/retargeting-for-dtc-brands | blog | URL is unknown to Google |
| /blog/scale-ugc-production | blog | Discovered - currently not indexed |
| /blog/shopify-conversion-rate-optimization | blog | URL is unknown to Google |
| /blog/tiktok-shop-vs-shopify | blog | URL is unknown to Google |
| /blog/ugc-ads-for-dtc | blog | Discovered - currently not indexed |
| /book | core | URL is unknown to Google |
| /case-studies/fitness-health | case-niche | URL is unknown to Google |
| /case-studies/supplements-nutrition | case-niche | URL is unknown to Google |
| /compare/brand-scaling-hacks-alternatives | comparison | URL is unknown to Google |
| /contact | core | URL is unknown to Google |
| /creative-strategy-agency | core | URL is unknown to Google |
| /dropshipping | core | Discovered - currently not indexed |
| /for/baby-products | industry | Discovered - currently not indexed |
| /for/outdoor | industry | URL is unknown to Google |
| /for/pet-brands | industry | Discovered - currently not indexed |
| /for/subscription-boxes | industry | URL is unknown to Google |
| /glossary/shopify-terms | glossary | Discovered - currently not indexed |
| /google-shopping-ads-agency | core | Discovered - currently not indexed |
| /meta-ads-audit | core | Discovered - currently not indexed |
| /tools/break-even-cpa-calculator | tool | Discovered - currently not indexed |
| /tools/break-even-roas-calculator | tool | URL is unknown to Google |
| /tools/cac-calculator | tool | URL is unknown to Google |
| /tools/cpc-calculator | tool | URL is unknown to Google |
| /tools/ctr-calculator | tool | Discovered - currently not indexed |
| /tools/etsy-fee-calculator | tool | URL is unknown to Google |
| /tools/fba-calculator | tool | Discovered - currently not indexed |
| /tools/ltv-calculator | tool | URL is unknown to Google |
| /tools/mer-calculator | tool | URL is unknown to Google |
| /tools/stripe-fee-calculator | tool | Discovered - currently not indexed |
| /tools/tiktok-shop-break-even-roas-calculator | tool | URL is unknown to Google |

## 8. Owner inputs still open

- [[TODO: owner input]] Confirm or remove the "0M+ ad spend managed" figure (about 35 places, including the /meta-ads-agency description).
- [[TODO: owner input]] Mark generate_lead, whatsapp_click, email_click and book_click as key events in Google Analytics.
- [[TODO: owner input]] Real links: Clutch, GoodFirms, DesignRush and Sortlist profiles, guest posts, journalist requests. Assets are in docs/backlinks-plan-2026-12. No more links from auto-generated .shop, .store or .xyz sites.

## 9. Not indexed pages by template (requested 23 Dec)

Search Console's own report counts 93 "Discovered or Crawled, not indexed" URLs; that list can only be exported from the Search Console screen. The 63 below are the indexable pages confirmed one by one with URL Inspection on 23 Dec. The other 30 or so in Google's count are expected to be the noindex case studies and old redirected URLs. [[TODO: owner input]] export the list from Search Console (Pages, Not indexed) into seo-ops/data to confirm.

| Template | Discovered, not indexed | Unknown to Google | URLs |
|---|---|---|---|
| case-study | 13 | 7 | /cases/dropshipping-case-study-117k-in-one-month, /cases/dropshipping-case-study-80227-in-7-days, /cases/dropshipping-case-study-99576-in-5-days, /cases/dtc-case-study-128k-in-14-days, /cases/dtc-case-study-153163-in-one-month, /cases/dtc-case-study-165k-in-22-days, /cases/dtc-case-study-16k-in-one-day, /cases/dtc-case-study-53387-in-one-day, /cases/dtc-case-study-68510-in-one-day, /cases/high-ticket-case-study-100k-in-23-days, /cases/high-ticket-case-study-40669-in-7-days, /cases/skincare-case-study-1-6m-in-one-year, /cases/skincare-case-study-100k-in-one-month, /cases/118k-first-month-scaling-uk-skincare-brand, /cases/dropshipping-case-study-10809-in-24-hours, /cases/dropshipping-case-study-491798-in-one-month, /cases/drove-54k-7-days-using-manual-bidding-campaigns-jewelry, /cases/dtc-case-study-61960-in-one-day, /cases/dtc-case-study-64000-in-24-days, /cases/fitness-case-study-80k-in-24-hours |
| blog | 10 | 7 | /blog/ecommerce-profit-margin, /blog/how-much-does-a-dtc-agency-cost, /blog/how-to-scale-a-dtc-brand, /blog/how-to-scale-facebook-ads, /blog/meta-ad-account-restricted, /blog/meta-ads-creative-testing, /blog/meta-ads-learning-phase, /blog/meta-advantage-plus-guide, /blog/scale-ugc-production, /blog/ugc-ads-for-dtc, /blog/black-friday-discount-strategy, /blog/dtc-affiliate-program, /blog/q4-ecommerce-ads-strategy, /blog/questions-to-ask-meta-ads-agency, /blog/retargeting-for-dtc-brands, /blog/shopify-conversion-rate-optimization, /blog/tiktok-shop-vs-shopify |
| tool | 4 | 7 | /tools/break-even-cpa-calculator, /tools/ctr-calculator, /tools/fba-calculator, /tools/stripe-fee-calculator, /tools/break-even-roas-calculator, /tools/cac-calculator, /tools/cpc-calculator, /tools/etsy-fee-calculator, /tools/ltv-calculator, /tools/mer-calculator, /tools/tiktok-shop-break-even-roas-calculator |
| core | 3 | 4 | /dropshipping, /google-shopping-ads-agency, /meta-ads-audit, /bfcm-ads-management, /book, /contact, /creative-strategy-agency |
| industry | 2 | 2 | /for/baby-products, /for/pet-brands, /for/outdoor, /for/subscription-boxes |
| case-niche | 0 | 2 | /case-studies/fitness-health, /case-studies/supplements-nutrition |
| comparison | 0 | 1 | /compare/brand-scaling-hacks-alternatives |
| glossary | 1 | 0 | /glossary/shopify-terms |

## 10. Sitemap and internal link cleanup status (23 Dec)

- Sitemap: 254 URLs, all return 200 and are indexable. It holds 0 noindex URLs and 0 redirected URLs, so the 22 noindex and 6 redirected URLs Search Console reports are not coming from the sitemap.
- Internal links to redirected URLs: 0.
- Internal links to noindex URLs: 0 outside the case study hubs (24 fixed on 23 Dec). The /case-studies hub and its 5 category hubs still list the 81 noindex case studies for visitors, by the 5 Nov design. Removing those listings would hide the case studies from visitors, so it waits for the owner's decision.

## 11. Pages asked for on 23 Dec that the 7-day rule holds

- /viral-creatives ("video ad creative scaling", 14.1): last changed 17 Dec, next edit 25 Dec. Top 20, so the title stays; work is direct answer and FAQs.
- /compare/omnisend-vs-klaviyo (16.3): last changed 20 Dec (title reverted after a drop), next edit 28 Dec: side by side pricing and feature table from the official sites.
- /glossary/cpg: already merged and redirected on 9 Dec, so it cannot take a noindex tag. The proposal in section 4 (remove the CPG term section) covers it.
