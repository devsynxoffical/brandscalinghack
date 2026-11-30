# Daily blog, indexing, landing page, AEO and GEO plan

Site: https://www.brandscalinghacks.com only. Written 29 Nov 2026 by request of the owner. The owner lifted the 7-day rule on 29 Nov.

## 1. Where we are (verified, 29 Nov 2026)

| Signal | Value | Source |
|---|---|---|
| Google impressions, 22 to 28 Nov | 886 (previous 7 days 545) | Search Console via OpenSEO |
| Google clicks, 22 to 28 Nov | 2 | Search Console via OpenSEO |
| Average position, last days | 38 to 46 | Search Console via OpenSEO |
| Pages indexed | 65 of 170 sitemap URLs (27 Nov run); all 20 key pages checked on 28 to 29 Nov are indexed except one renamed case | URL Inspection |
| GA4 sessions, 22 to 28 Nov | 54, of which 3 from Google and 4 from AI assistants; 0 key events | GA4 via OpenSEO |
| Links from other sites | 0 | Bing Webmaster, 23 Nov |
| AI answers (ChatGPT, Perplexity, Gemini, Google AI Overviews) | Brand not cited for the 6 GEO prompts | audit/geo_prompts.md baseline |

**What this means.** The site is technically sound and Google is showing it more each week. But almost every money keyword sits at position 40 to 70, and AI tools do not cite the brand. Two things are missing:

- **Authority.** There are no links from other websites.
- **Answers worth quoting.** AI tools need many focused pages that answer one question each, plus the same facts repeated in the same words across the site and on other sites.

Daily blogging adds focused answers. It does not replace the backlink plan (docs/backlink-plan-2026-11-23.md).

## 2. Daily blog plan

### Rules for every post

1. **One search intent per post, inside the keyword lane** (updated by the owner's 30 Nov plan): DTC, Shopify, ecommerce paid ads, CRO, TikTok Shop, Meta Andromeda and ecommerce calculators. UGC and video production topics belong to sevenfigurestudio.us; SEO agency topics belong to rankempire.us. Prefer keywords with difficulty under 25.
2. **Answer first.** A 40 to 70 word direct answer at the top, which renders as the quick answer and feeds the schema, and a one-line definition box.
3. **Structure an AI can lift:**
   - H2s phrased as the questions people ask.
   - At least one comparison or data table.
   - One numbered process list.
   - 4 to 5 FAQs with 30 to 60 word answers.
4. **Proof only from this site:** each result quoted must be a published case study and is linked. No invented numbers, results or testimonials.
5. **Platform facts are cited** to official documentation (Meta, TikTok, Shopify, Google help centers) in `src/data/blogSources.js`.
6. **Internal links:**
   - The post links to one money page and 2 to 3 related guides, case studies or tools.
   - One older post or landing page links to the new post.
7. **Formatting:** no em dashes. Author byline (Gaurav Kapoor), publish date and updated date.
8. **Quality gates before publishing:**
   - `npm run build`, `npm run seo:audit` and `npx oxlint` all pass.
   - Playwright on desktop and iPhone: one H1, title under 60 characters, description under 155, valid schema, no mobile overflow.
   - Existing images are not regenerated.

### Publishing workflow (each morning, in the 08:37 UTC routine)

1. Take the next topic from the calendar below. Check Search Console for any new query at position 4 to 30 that the site does not answer; if there is one, it goes first.
2. Write the post in `src/data/blog/batch-<n>.js` and register it in `src/data/blogPosts.js`.
3. Generate its 3 structured images (`npm run structured-images`). Then revert any changes to older images.
4. Add one contextual link from an older related post or landing page.
5. Add the guide to the Guides list in `public/llms.txt`.
6. Build and run the checks, then deploy: branch, then main, then the hostinger branch.
7. **Indexing**, in this order:
   - The sitemap and `feed.xml` update automatically on build.
   - IndexNow: submit the new URL plus /blog and any page whose links changed.
   - Bing SubmitUrlBatch, once the Bing key is available again.
   - The owner presses "Request indexing" in Search Console for the new URL. This is the only manual step, because the Google Indexing API is not used (owner rule).
8. Log it in `docs/seo-change-log.md`. Check dates: day 7 (crawled and indexed) and day 14 (impressions and position).

### Priority queue from the 30 Nov plan (published before the calendar below)

| Order | Post | URL | Main keyword (searches, difficulty) | Rule |
|---|---|---|---|---|
| 1 | TikTok Shop Fees Explained for Sellers | /blog/tiktok-shop-fees | tiktok shop fees (390, 27) | Fees checked against TikTok's own seller pages on the day of writing, date shown; links to the TikTok Shop break-even ROAS calculator and /tiktok-shop-agency |
| 2 | Shopify vs Shopify Plus: When to Upgrade | /blog/shopify-vs-shopify-plus | shopify vs shopify plus (390, 27) | Any price checked against Shopify's pricing page on the day; if it cannot be read, no price is quoted |
| 3 | Best Performance Marketing Agencies Compared | /blog/best-performance-marketing-agencies | best performance marketing agencies (390, 22) | Real competitors described fairly from their own public sites; Brand Scaling placed where it fits |
| 4 | Best Shopify Agencies for Scaling DTC Brands | /blog/best-shopify-agencies | best shopify agencies (140, 14) | Same rule as above |
| 5 | Top Creative Agencies for Ecommerce Brands | /blog/top-creative-agencies | top creative agencies (720, 23) | Same rule as above |
| 6 | DTC ad benchmarks from real campaigns | Extend /benchmarks/ecommerce-roas | good roas, meta ads benchmarks | Only numbers from the site's own published case studies, with the method shown |

If a competitor's or platform's page cannot be read from this environment, the post waits; nothing is filled in from memory.

### 30-day calendar

| Day | Date | Post (working title) | Main keyword | Money page it supports |
|---|---|---|---|---|
| 1 | 29 Nov | What Is DTC Marketing? (published) | dtc marketing | / |
| 1 | 29 Nov | DTC Growth Agency vs Meta Ads Agency (published) | dtc growth agency | /growth |
| 2 | 30 Nov | Meta Andromeda Creative Strategy (published as /blog/meta-andromeda-creative-strategy) | andromeda creative strategy | /meta-ads-agency |
| 3 | 1 Dec | Ecommerce CRO: What to Test First on a DTC Store | ecommerce cro | /cro-agency |
| 4 | 2 Dec | Shopify Marketing Strategy: The Channels in the Order to Add Them | shopify marketing strategy | /shopify-marketing-agency |
| 5 | 3 Dec | TikTok Shop Samples: How to Send Free Samples That Turn Into Sales | tiktok shop samples | /tiktok-shop-agency |
| 6 | 4 Dec | Blended MER vs ROAS: Which Number to Run a DTC Brand On | mer vs roas | /growth |
| 7 | 5 Dec | How to Choose an Ecommerce Growth Agency: A Scorecard | ecommerce growth agency | /growth |
| 8 | 6 Dec | Meta Andromeda and Broad Targeting: What Still Works | meta andromeda targeting | /meta-ads-agency |
| 9 | 7 Dec | Shopify Product Page Checklist for Paid Traffic | shopify product page optimization | /shopify-agency |
| 10 | 8 Dec | TikTok Shop Affiliate Outreach: Finding and Briefing Creators | tiktok shop affiliates | /tiktok-shop-agency |
| 11 | 9 Dec | New-Customer CAC: How to Calculate and Lower It | new customer cac | / |
| 12 | 10 Dec | Shopify Plus vs Shopify: When a DTC Brand Should Upgrade | shopify plus vs shopify | /shopify-plus-agency |
| 13 | 11 Dec | Ecommerce Landing Pages for Meta Ads: What Converts | ecommerce landing page | /cro-agency |
| 14 | 12 Dec | DTC Customer Retention: The Flows That Raise LTV | dtc retention | /retention-marketing-agency |
| 15 | 13 Dec | Creative Fatigue on Meta: How to Spot It and Fix It | creative fatigue meta ads | /creative-strategy-agency |
| 16 | 14 Dec | TikTok Shop LIVE: How to Plan a Selling Livestream | tiktok shop live | /tiktok-shop-agency |
| 17 | 15 Dec | Shopify CRO Tools: What a DTC Store Actually Needs | shopify cro tools | /cro-agency |
| 18 | 16 Dec | DTC Brand Scaling Stages: $20K to $2M a Month | dtc brand scaling | /growth |
| 19 | 17 Dec | Meta Ads Account Structure for Ecommerce in 2026 | meta ads account structure | /meta-ads-agency |
| 20 | 18 Dec | Bundles and Offers That Raise AOV on Shopify | shopify aov | /shopify-marketing-agency |
| 21 | 19 Dec | TikTok Shop vs TikTok Ads: Which a DTC Brand Needs First | tiktok shop vs tiktok ads | /tiktok-shop-agency |
| 22 | 20 Dec | Ecommerce Agency Onboarding: What Happens in the First 30 Days | ecommerce agency onboarding | / |
| 23 | 21 Dec | Post-Purchase Upsells on Shopify: How to Set Them Up | shopify post purchase upsell | /shopify-agency |
| 24 | 22 Dec | Conversions API for Shopify: Setup and Checks | conversions api shopify | /meta-ads-agency |
| 25 | 23 Dec | January Ad Strategy for DTC Brands After Q4 | january ecommerce ads | /growth |
| 26 | 24 Dec | DTC Unit Economics: Contribution Margin per Order | dtc unit economics | / |
| 27 | 26 Dec | Mobile Checkout Optimization for Shopify | shopify checkout optimization | /cro-agency |
| 28 | 27 Dec | TikTok Shop Product Listings That Rank and Convert | tiktok shop listing optimization | /tiktok-shop-agency |
| 29 | 28 Dec | Meta Advantage+ vs Manual Campaigns After Andromeda | advantage plus vs manual | /meta-ads-agency |
| 30 | 29 Dec | DTC Marketing Trends to Plan For in 2027 (sourced only) | dtc marketing 2027 | / |

Topics that overlap an existing guide are written as a new angle and link to the existing guide. They must not repeat it. Before writing, check `src/data/blogPosts.js` for overlap.

## 3. Indexing plan

| Step | Who | When |
|---|---|---|
| Sitemap (`sitemap.xml`, `sitemap-content.xml`) and `feed.xml` include the post with lastmod | Automatic on build | Every publish |
| IndexNow for the new URL, /blog and changed pages (key 7799f9627506435c970455afe295e576) | Routine | Every publish |
| Bing URL submission | Routine, once the Bing key is restored | Every publish |
| "Request indexing" in Search Console URL Inspection for each new post | Owner (about 1 minute a post) | Same day |
| Links from the home page "Latest playbooks" list, /blog and one related older page | Automatic, plus one manual contextual link | Every publish |
| URL Inspection check: crawled and indexed | Routine | Day 7 after publishing |
| Not indexed after 14 days: add 2 more internal links from indexed pages and request indexing again | Routine and owner | Day 14 |

The Google Indexing API is not used (owner rule of 23 Nov).

## 4. Landing page work

### Done on 29 Nov (change-log rows 34 and 35)

- **"At a glance" facts table and an Updated line** on /, /meta-ads-agency, /shopify-agency, /tiktok-ads-agency and /growth. The table covers:
  - who we are, location and who it is for
  - the pricing model and services
  - creative volume and the first 14 days
  - how results are reported
  - published proof, with case links
- **Home page additions:**
  - an answer-first "What is a DTC marketing agency?" block
  - a table comparing DTC, growth and performance marketing agencies
  - a results table with 6 published results and 5 case links
- **"Key facts" table as the first section** on /shopify-marketing-agency, /cro-agency, /tiktok-shop-agency and /shopify-plus-agency. Their updated date is now 29 Nov.

### Next, in order (one or two pages a day, alongside the blog)

1. **/meta-ads-agency (done 29 Nov, row 37):** an answer-first section "What does a Meta ads agency for ecommerce do?" and a "Meta Andromeda: what changed for our clients" section linking the Andromeda guides. Reason: "meta ads agency for ecommerce" has 28 impressions at position 62.
2. **/shopify-agency:** one clear primary topic. Google shows it for 20+ "dtc shopify ..." variants at positions 34 to 76, which is a sign of a broad page. Add a table "DTC Shopify agency services" with one row per variant: CRO, SEO, migration, website design and development. Each row gets a 1 to 2 sentence answer and a link.
3. **/cro-agency:** a "What we test first" table, with test, why and when, plus a link to the new CRO guide.
4. **/tiktok-shop-agency:** a "TikTok Shop launch plan, first 30 days" section and links to the new TikTok Shop posts as they publish.
5. **City pages and industry pages:** link the new guides in. No new city pages.
6. **Every landing page:** the case-study links in the proof tables point to the strongest matching published case.

## 5. AEO (answer engines: Google AI Overviews, featured snippets, People Also Ask)

- Every landing page and post opens with a direct answer of 40 to 70 words to the question in its main keyword.
- Question-shaped H2s, short paragraphs, and tables for comparisons and facts.
- FAQPage, Article and BlogPosting schema are already generated. The quick answers are in the prerendered HTML, so they are readable without JavaScript.
- The same brand sentence is used everywhere: "Brand Scaling is a New York DTC marketing and ecommerce growth agency that runs Meta, TikTok and Google ads, direct-response creative, Shopify CRO and email for brands doing $20K to $2M+ a month."
- **Target:** a search at position 1 to 10 with 8+ impressions and 0 clicks gets its title, description and answer block rewritten within 1 run.

## 6. GEO (being cited by ChatGPT, Perplexity, Gemini, Claude and Copilot)

AI tools cite brands that are described the same way on many trusted pages. The site side is done. The missing part is mentions on other sites.

| Action | Who | Status |
|---|---|---|
| llms.txt with brand sentence, key facts, services and guides; llms-full.txt generated on build | Site | Done; new guides added on every publish |
| Organization schema: knowsAbout, hasOfferCatalog, sameAs to all social profiles | Site | Done (26 Nov) |
| At-a-glance fact tables on the landing pages | Site | Done (29 Nov) |
| Directory profiles with the same name, address and description: Clutch, GoodFirms, DesignRush, Sortlist, UpCity, Crunchbase, LinkedIn company page | Owner | Not started; the profile kit is in docs/backlink-plan-2026-11-23.md |
| YouTube descriptions and channel About sections linking matching guides | Owner | Not started |
| Podcast guest spots and expert quotes (Qwoted, Featured.com) | Owner | Not started |
| Monthly check of GEO prompts G1 to G6 in 4 AI tools | Routine | First check in the week of 21 Dec |

## 7. How we will measure it

| Metric | Now | Check | Goal by 31 Dec (goal, not forecast) |
|---|---|---|---|
| Blog posts live | 34 | Daily | 60 |
| Sitemap URLs indexed | 65 of 170 | 08:37 run | 110+ |
| Weekly Google impressions | 886 | Every run | 2,000+ |
| Weekly Google clicks | 2 | Every run | 20+ |
| Searches in the top 10 | about 10 | Every run | 30+ |
| GEO prompts where the brand is cited | 0 of 6 | Monthly | 1+ |
| Referring domains | 0 | Weekly (Bing) | 10+ (needs owner work) |

## 8. Owner actions that decide whether this works

1. Press "Request indexing" in Search Console for each new post, the same day.
2. Create the 7 directory profiles from the backlink plan's profile kit, the single biggest step for both rankings and AI citations.
3. Activate the lead form (the first submission sends an activation email to info@brandscalinghacks.com) and mark generate_lead as a key event in GA4, so results can be measured in leads and not only in traffic.
4. Confirm or correct "150+ case studies" and "$50M+ ad spend": AI tools repeat these figures, so they must be true. The site holds 128 case studies.
5. Restore the Search Console service account and Bing keys in a secure way, so the tracking scripts and Bing submissions run again.
