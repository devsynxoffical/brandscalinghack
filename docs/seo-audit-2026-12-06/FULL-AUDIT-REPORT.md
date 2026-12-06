# Full SEO Audit: www.brandscalinghacks.com

Audit date: 6 December 2026. Tool: Claude SEO v2.7.1 (claude-seo), plus Google Search Console data via OpenSEO.

## 1. Executive verdict: why the site is not getting results

**The website itself is in good shape. The problem is that Google does not yet trust it.** The on-site SEO Health Score is **75.5 / 100**: crawlability, titles, schema, canonicals and AI readiness are all clean. What is missing is everything that happens off the site.

- **The site is new to Google.** Search Console shows its first impressions on **19 October 2026**, seven weeks ago. Competitive "agency" keywords usually take 6 to 12 months for a new domain.
- **No detectable authority.** A web search finds **no third-party page** that mentions Brand Scaling or brandscalinghacks.com: no directory listings, no "best agencies" roundups, no press. The pages that rank for the money keywords are DesignRush, Influencer Marketing Hub, INSIDEA, Insense, Top Growth Marketing, SevenAtoms and Common Thread Collective, all with years of links and mentions.
- **Google is barely crawling the site.** **12 of 30** sampled sitemap URLs are **not indexed**; 11 of them are completely **unknown to Google**, including /google-shopping-ads-agency, /creative-strategy-agency and /meta-ads-audit. Core service pages were last crawled on **2 to 6 November**. Low crawl demand like this is how Google treats a site it sees as unimportant.

**The single biggest lever** is off-site authority: listings, roundups, links and mentions pointing at the 4 money pages.

**Top 3 blockers**
1. Zero off-site entity and link signals (High: Off-Site Accounts).
2. Low crawl demand, so new pages go unseen (Critical: needs 1 and fewer, stronger URLs).
3. 70 template pages in one week, half on topics unrelated to the agency (candles, jewelry, Etsy and Stripe fees, tool reviews). This spreads a small authority budget thin and fits Google's "scaled content" pattern (High: Codebase).

**What the data says about results so far**
- 13 clicks in total since 19 October.
- Weekly impressions are rising fast: 814 to 1,654.
- Most of those impressions come from informational searches at positions 30 to 90.
- The money pages sit on Google **pages 5 to 7**:

  | Page | Position |
  |---|---|
  | /shopify-agency | 54.7 |
  | /meta-ads-agency | 52.5 |
  | / | 48.8 |
  | /tiktok-shop-agency | 63.5 |

- Nobody clicks results at those positions, so clicks stay near zero even while impressions grow.

## 2. Coverage and data limitations

| Item | Result |
|---|---|
| Pages crawled | 311. The crawl was time-capped, so 7 of the 240 sitemap URLs were not reached. |
| HTML pages returning 200 | 311 / 311 |
| Sitemap URLs | 240 |
| Google Search Console (performance, URL Inspection) | Used. 30 URLs inspected. |
| GA4 | Used in the weekly report: 49 sessions, 4 from AI assistants |
| Playwright rendering (local Chromium) | Used for lab speed and rendered-DOM checks |
| Backlinks | **Not measured.** OpenSEO credits are exhausted and the Common Crawl graph was unreachable. |
| PageSpeed Insights / CrUX field data | **Unavailable.** The public PSI quota was hit, and the site has too little traffic for CrUX. |
| Domain age (whois) | Unavailable from this environment |
| Bare domain brandscalinghacks.com | Not testable from this sandbox. Google lists it as a referring URL, so it resolves. |

## 3. Weighted score breakdown

| Category | Weight | Score | Points | Takeaway |
|---|---|---|---|---|
| Technical SEO | 22% | 76 | 16.7 | Clean crawl, but Google crawls rarely and 40% of sampled URLs are not indexed |
| Content Quality | 23% | 60 | 13.8 | Good pages (79 to 90 quality score), but topical dilution and scaled publishing |
| On-Page SEO | 20% | 88 | 17.6 | Titles, descriptions and H1s are clean, with no duplicates |
| Schema | 10% | 86 | 8.6 | Valid, but no sameAs links to off-site profiles |
| Performance (lab) | 10% | 58 | 5.8 | Homepage mobile LCP was about 5.7 s in a throttled lab run |
| AI Search Readiness | 10% | 84 | 8.4 | Best-in-class on-site setup, but no off-site mentions for AI to cite |
| Images | 5% | 92 | 4.6 | Alt text is fine. The flagged "missing alt" is the tracking pixel. |
| **Total** | | | **75.5** | |

Authority and backlinks are not part of this score, but they are the main reason for the missing results.

## 4. Keyword positions (Google Search Console, measured)

| Keyword | Page | Avg. position | Impressions |
|---|---|---|---|
| performance marketing agency | /blog/performance-marketing-agency | 26.9 | 359 |
| what is dtc marketing | /blog/what-is-dtc-marketing | 32.9 | 152 |
| cpg meaning | /glossary/cpg | 57.9 | 107 |
| meta ads library | /blog/meta-ads-library | 31.2 | 103 |
| shopify agency | /shopify-agency | 54.7 | 97 |
| meta ads agency | /meta-ads-agency | 52.5 | 67 |
| dtc marketing agency | / | 48.8 | 59 |
| andromeda algorithm | /blog/meta-andromeda | 91.3 | 26 |
| markup calculator | /tools/markup-calculator | 27.5 | 21 |
| roi calculator | /tools/roi-calculator | 22.2 | 18 |
| bfcm ad strategy | /blog/bfcm-meta-ads-playbook | 48 | 10 |
| best tiktok shop agency for dtc brands | /tiktok-shop-agency | 60.1 | 9 |
| checkout conversion rate calculator | /tools/conversion-rate-calculator | 67 | 9 |
| best meta andromeda targeting for premium furniture ecommerce | /blog/meta-andromeda | 6.1 | 9 |
| best shopify agencies for scaling dtc brands | /shopify-agency | 43 | 5 |
| advertising to sales ratio calculator | /tools | 19 | 4 |

Rows are page-level averages for 27 November to 3 December. Long-tail rows cover 6 November to 4 December.

**Questions Google already shows the site for** (AI-mode style prompts):

| Question | Position | Answered on site |
|---|---|---|
| What makes a growth agency effective? | 1.5 | Yes |
| What is marketing mix modeling? | 5 | **No** |
| How well do B2B Facebook leads convert? | 3 | **No** |
| Can you retarget CTV viewers on other channels? | 8 | **No** |
| Best tools for DTC brand growth and scaling | 9 | Yes |

## 5. Competitor snapshot and content gaps

| Dimension | Brand Scaling | Top Growth Marketing | SevenAtoms | Common Thread Collective |
|---|---|---|---|---|
| Appears in "best agency" listicles | No | Yes | Yes | Yes |
| Directory profiles (DesignRush, Clutch) | No | Yes | Yes | Yes |
| Published pricing range | No (quoted after audit) | Yes ($2,000 to $10,000/mo) | Not checked | Not checked |
| Case studies | Yes (45 indexable) | Yes | Yes | Yes |
| Years in Google | 7 weeks | Since 2011 (self-reported) | Many | Many |

The competitor figures are their own claims, found by web search on 6 December 2026.

**Content gaps, in priority order**
1. Listicle and directory presence.
2. Founder thought leadership on other sites.
3. A published pricing range or "from" price, if the owner is willing.
4. Answers to the 3 prompt questions above.

## 6. AI and agent readiness, and the entity check

- **Crawler access:**

  | Crawler | Status |
  |---|---|
  | Googlebot | 200 |
  | Bingbot | 200 |
  | GPTBot | 200 |
  | PerplexityBot | 200 |
  | ClaudeBot | 200 |

- **On-site readiness:** llms.txt, llms-full.txt, Markdown twins, Content-Signal, MCP server and WebMCP are all live, so the site is ready for AI agents.
- **Search and Entity Grounding Check** (WebSearch proxy, 6 December 2026):

  | Query | Brand present |
  |---|---|
  | brandscalinghacks / "Brand Scaling Hacks" Gaurav Kapoor | No. Results show other people named Gaurav Kapoor. |
  | DTC marketing agency for ecommerce brands | No |
  | Meta ads agency for ecommerce brands | No |

- **Off-site entity:** no profiles were found. AI assistants recommend brands that other sites talk about, and right now no site talks about Brand Scaling.

## 7. Top inline fixes (full files in fixes/)

1. **Shrink the sitewide nav.** In `scripts/prerender.cjs`, `navLinks` lists every service, comparison, location and blog post (136 links). It is printed twice per page, once in the body and once in `<noscript>`. Keep about 25 hub links and let /blog and the hubs link the posts. See fixes/03-htaccess-and-nav.md.
2. **Redirect /index.html.** Add `RewriteRule ^index\.html$ / [R=301,L]` before the SPA fallback.
3. **Add sameAs links.** Once the profiles exist, add them to Organization `sameAs` in `index.html` and `src/data/brandFacts.js`.
4. **Request indexing by hand** in Search Console for the 12 URLs listed in the Action Plan. This uses the Search Console UI, not the Indexing API.
5. **Lock the money pages.** No title or H1 changes on /, /meta-ads-agency, /shopify-agency and /tiktok-shop-agency for 8 weeks.

## 8. Category findings

### Technical SEO (76)
- **Works:**
  - 311/311 pages return 200, with 0 broken links and 0 redirect chains.
  - Canonicals are correct, and old /cases shortcodes 301 to the new slugs.
  - HSTS is preload-ready.
  - All bots are served.
  - The 78 thin legacy /cases pages are correctly set to noindex.
- **Critical: low crawl demand.**
  - 11 of 30 sampled URLs are unknown to Google, and /klaviyo-email-sms-agency is "Discovered, not indexed".
  - Last crawls: /tiktok-ads-agency on 2 Nov, /cro-agency on 5 Nov, /tiktok-shop-agency on 6 Nov.
- **Medium: link graph.**
  - Raw HTML has 296 to 434 links per page, and about 2,000 words per page are repeated sitewide.
  - Every page gets about 309 inlinks, so nothing stands out as important.
- **Low:** /index.html returns 200 instead of a redirect, and the CSP lacks object-src and base-uri.

### Content (60)
- **Works:** the quality scorer gave 79 to 90 with zero AI-pattern hits. Pages have answer-first blocks, sourced facts and real case studies.
- **High: topical dilution.** Candle, jewelry, boutique, Etsy, Stripe, FBA and eBay pages pull informational traffic with no buyer intent. For example, "consumer packaged goods" averages position 68.9.
- **High: velocity.** The sitemap went from 170 to 240 URLs in one week, all on one template.
- **Medium: reviews.** The 11 tool reviews state they were not tested first-hand, which is weak for Google's reviews system.
- **Medium: churn.** Money-page titles changed several times between 23 November and 1 December.

### On-page (88)
- No duplicate or missing titles, descriptions or H1s.
- The issue is ranking depth (positions 48 to 64), not the tags themselves.

### Schema (86)
- Valid Organization, ProfessionalService, Person, FAQPage and Breadcrumb markup. Breadcrumb rich results pass.
- Missing sameAs links to off-site profiles.

### Performance (58, lab only)

| Page | Mobile LCP | Transferred | CLS |
|---|---|---|---|
| / | 5,652 ms | 684 KB | 0.016 |
| /blog/how-to-start-a-candle-business | 3,976 ms | 737 KB | 0 |
| /meta-ads-agency | 2,344 ms | 505 KB | 0 |

These are single lab runs on a throttled Pixel 7 profile. Confirm them in PageSpeed Insights.

### AI search (84)
- The on-site setup is excellent.
- **High:** there are no third-party mentions for AI engines to cite.

### Supplementary
- **Backlinks:** not measured (no data source). Zero mentions were found by web search.
- **SXO:** the money queries are dominated by listicles and directories. A single agency page competes against roundup formats, which is why getting into those roundups matters more than another service page.
- **Google updates:** the November 2026 core update ran 10 to 24 November. A December core update was pre-announced on 24 November. These overlap the period but do not explain a site that is still building authority.
