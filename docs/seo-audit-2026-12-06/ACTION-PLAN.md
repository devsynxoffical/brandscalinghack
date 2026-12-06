# Action Plan: www.brandscalinghacks.com (6 December 2026)

Goal: move the 4 money pages from Google pages 5 to 7 into the top 20, and get Google to crawl and index the site often.

## Quick wins (days 1 to 7)

| # | Task | Priority | Surface | Effort | Depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 1 | Create a LinkedIn company page, Google Business Profile (27 W 24th St), Clutch, DesignRush and Crunchbase profiles, all with the same name, address, phone and URL | High | Off-Site Accounts | Medium | none | Each profile is live and links to www.brandscalinghacks.com | Brand query "brand scaling agency" shows profile results |
| 2 | Add those profile URLs to Organization `sameAs` | Medium | Codebase/CMS | Low | 1 | Rich Results Test shows sameAs | Same as 1 |
| 3 | Resubmit sitemap.xml in Search Console. Request indexing by hand in the Search Console UI for: /google-shopping-ads-agency, /creative-strategy-agency, /meta-ads-audit, /for/skincare-beauty, /klaviyo-email-sms-agency, /tools/break-even-roas-calculator, /blog/tiktok-shop-strategy, /blog/meta-andromeda-creative-strategy, /blog/shopify-sales-dropped, /compare/omnisend-vs-klaviyo, /blog/how-to-start-a-clothing-brand, /blog/is-dropshipping-legal | Critical | Off-Site Accounts | Low | none | URL Inspection shows "Submitted and indexed" | Pages report: indexed count rises |
| 4 | Freeze new URL creation for 4 weeks. Lock titles and H1s on /, /meta-ads-agency, /shopify-agency and /tiktok-shop-agency for 8 weeks | High | Codebase/CMS | Low | none | No new sitemap URLs; git shows no title edits | Position variance on money pages drops |
| 5 | Cut the sitewide nav in prerender.cjs from 136 links to about 25 hubs, and drop the duplicate noscript copy | Medium | Codebase/CMS | Low | none | Raw HTML link count under 120 per page | Money pages become the most-linked pages |
| 6 | 301 /index.html to / | Low | Hosting/DNS | Low | none | `curl -I` returns 301 | none |
| 7 | Add links to the unindexed service pages from the homepage body and from the 3 best-performing posts (performance marketing agency, what is DTC marketing, Meta ads library) | High | Codebase/CMS | Low | none | Links present in rendered HTML | Pages move from "unknown" to crawled |

## Strategic investments (weeks 2 to 8)

| # | Task | Priority | Surface | Effort | Depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 8 | Pitch inclusion in 10 or more "best DTC / Meta ads / Shopify / TikTok Shop agency" roundups that rank for the money queries (INSIDEA, Insense, Influencer Marketing Hub, DesignRush lists and similar). Offer the verified case studies as proof. | Critical | Off-Site Accounts | High | 1 | Brand appears on 3 or more pages ranking top 10 for a money query | New referring domains in GSC Links report |
| 9 | Founder-led off-site content: 2 guest articles or podcasts a month on Meta ads and creative testing, each linking to /meta-ads-agency or /shopify-agency | High | Off-Site Accounts | High | none | Live articles with links | GSC Links: linking sites count |
| 10 | Fix homepage mobile LCP: preload the hero asset, lazy-load below-fold sections, defer the pixel and analytics scripts | High | Codebase/CMS | Medium | none | PSI mobile LCP under 2.5 s | Core Web Vitals report |
| 11 | Publish 2 to 3 first-hand pages a week that support the money pages (creative tests, ad account breakdowns, case studies). No more off-topic guides. | High | Codebase/CMS | Medium | 4 | Each new page indexed within 14 days | Impressions on money-adjacent queries |
| 12 | Review the off-topic pages (candle, jewelry, boutique, clothing, Etsy, Stripe, FBA, eBay, tool reviews) after 60 days. Keep pages with impressions under position 30; noindex or merge the rest. | Medium | Codebase/CMS | Medium | 60 days of data | GSC per-page data on 1 Feb 2027 | Indexed ratio |
| 13 | Answer the 3 open prompt questions (marketing mix modeling, B2B Facebook lead conversion, CTV retargeting) inside existing relevant pages, not as new URLs | Medium | Codebase/CMS | Low | 4 | Positions hold or improve | AI-mode impressions |
| 14 | Collect client reviews on Google Business Profile and Clutch | High | Off-Site Accounts | Medium | 1 | 10+ genuine reviews | Map and brand visibility |

## 30-day recheck protocol (5 January 2027)

1. **URL Inspection** on the 12 URLs in task 3. Success means at least 10 indexed.
2. **Search Console positions** for /, /meta-ads-agency, /shopify-agency and /tiktok-shop-agency. Success means each under 40 (start: 48.8, 52.5, 54.7, 63.5).
3. **Search Console Links report.** Success means 10 or more referring domains.
4. **Brand grounding check.** Re-run these searches. Success means the brand appears in at least 1.
   - "DTC marketing agency for ecommerce brands"
   - "Meta ads agency for ecommerce brands"
   - "best Shopify agency for DTC"
   - "best TikTok Shop agency for DTC brands"
   - "Brand Scaling agency New York"
   - "brandscalinghacks"
5. **PageSpeed Insights** mobile on /. Success means LCP under 2.5 s.
6. **Weekly impressions.** Success means above 2,500 a week, with clicks above 10 a week.
