# Writer brief: brandscalinghacks.com high-volume keyword pages (1 December 2026)

You are writing new pages for www.brandscalinghacks.com (Brand Scaling, a New York DTC marketing and ecommerce growth agency, founder Gaurav Kapoor). The repo is /home/user/brandscalinghack (Vite + React; pages are data objects in JS files).

## Hard rules (a page that breaks one is not done)

1. **Real facts only.**
   - Never invent numbers, prices, fees, features, ratings, reviews, user counts, results or testimonials.
   - **Third-party facts** (Shopify, Etsy, Stripe, Amazon, Klaviyo, Omnisend, Mailchimp, Squarespace, Pinterest, AliExpress, eBay and every tool reviewed) must come from that company's own website, fetched TODAY.
     - Fetch with Bash: `curl -sL -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36" <url>`.
     - If curl returns 403, try Playwright (`node -e` with `require('playwright')`, `chromium.launch()`; read `page.innerText('body')`).
   - **Citing:** add each source to the page's `sources` list and say in the text "checked on 1 December 2026".
   - **If you cannot read a figure**, leave the figure out and tell the reader to check that company's pricing page. Do not quote a number from memory.
   - **Prices and plans change.** Quote only what you read, and keep the prose general enough that it stays true.
2. **Review pages** (`/compare/<tool>-review`, `/compare/<tool>-pricing`, `/compare/pagefly-review`):
   - Say plainly in the intro: "Brand Scaling has not tested <Tool> first-hand for this review; it is based on <Tool>'s own website and public documentation as of 1 December 2026."
   - Describe what the tool does, who it suits, pricing as published, its limits, alternatives and how it fits a DTC ad workflow.
   - No star ratings. No rating or review schema.
   - Fair and neutral. No affiliate links.
3. **Brand Scaling proof.** Use ONLY these published results, with these exact figures. Use them only where relevant; most guide pages need none.
   - $2.3M in sales at 11.6x ROAS on $200K Meta spend, full year: /cases/dtc-case-study-2-3m-sales-at-11-6x-roas
   - $146,184 in 27 days at 3.64x ROAS, 957 orders, skincare: /cases/skincare-case-study-146184-in-27-days
   - $307,950 in 30 days, 2,053 units, fitness: /cases/307950-revenue-fitness-brand-2053-units-30-days
   - $376,000 in 25 days, DTC: /cases/376000-25-days-dtc-client-meta-ads
   - $137,620 in one month at 3.89x ROAS, supplements: /cases/supplement-case-study-137620-in-one-month
   - 5.25% store conversion rate in a $61,000 month, clinical skincare store (link /cro-agency)
   - Agency facts:
     - 30 to 50+ new ad creatives a month
     - 45+ cell hook and angle matrix
     - pricing is a monthly fee quoted after a free Brand Growth Audit, plus ad spend
     - works with brands doing about $20K to $2M+ a month
     - New York office
4. **Formatting:**
   - No em dashes and no en dashes anywhere. Use commas, colons or "to".
   - American English. Short sentences. No hype words. No emojis.
5. **Legal and financial topics:** general information only, with a line that it is not legal or financial advice. No guarantees.
6. **Page standard:**
   - **titleTag:** exact main keyword first, 60 characters or fewer INCLUDING any " | Brand Scaling" suffix. Drop the suffix if it does not fit.
   - **metaDescription:** 155 characters or fewer, with a concrete benefit.
   - **h1:** contains the exact main keyword.
   - **quickAnswer:** `{ question, answer }`, where the answer is 40 to 60 words and directly answers the main question. Blog posts use `directAnswer` instead.
   - **Body:**
     - 5 to 8 sections with H2s phrased as the real questions buyers ask, using the supporting keywords.
     - At least one table.
     - At least one numbered step list (list items written as "1. ...").
     - A comparison with the main alternative.
     - Who it is for.
   - **Length:** aim for about 1,200 to 2,000 words for guides and comparisons, and 900 to 1,400 for glossary pages. At least 40% must be specific to this page, never a template with one word swapped.
   - **FAQs:** 5 to 8, each answer 40 to 80 words. Count them.
   - **Internal links:**
     - `related`: 4 to 7 internal URLs, at least one money page (/, /shopify-agency, /meta-ads-agency, /tiktok-shop-agency, /cro-agency, /ecommerce-advertising, /ecommerce-email-marketing, /klaviyo-email-sms-agency, /shopify-plus-agency, /shopify-migration-agency, /for/dropshipping, /growth).
     - Only use URLs from docs/kw-plan-2026-12-01/valid-internal-urls.txt or the list of new pages below.
   - **cta:** `{ heading, text }` pointing to the free Brand Growth Audit.
   - **Dates:** published '2026-12-01', updated '2026-12-01'.
   - **Anchor text:** in body text, mention the matching service page with its main keyword (e.g. "Shopify agency", "Meta ads agency", "TikTok Shop agency", "ecommerce CRO agency", "DTC marketing agency"). The site's auto-linker turns those phrases into links.

## File formats (copy exactly)

- **Content pages** (kinds 'comparison', 'glossary', 'service'): copy the structure of the last two entries in src/data/pages/compare-benchmarks.js (comparison) and the entries in src/data/pages/glossary.js (glossary, includes a `term: { name, alternateName, shortDefinition, formula? }`).
  - Your file: `// header comment` then `export default [ ... ];`
  - Section fields: `id`, `h2`, `content` (paragraphs separated by a blank line), optional `list` (array of strings), optional `table` `{ headers, rows }`, optional `subsections` `[{ h3, content, list? }]`, optional `sources` `[{ href, text }]`.
  - Top-level fields: `path`, `kind`, `published`, `updated`, `primaryKeyword`, `secondaryKeywords`, `titleTag`, `metaDescription`, `h1`, `eyebrow`, `quickAnswer`, `intro`, `sections`, `faqs` `[{question, answer}]`, `related`, `cta`, and `term` for glossary.
- **Blog posts:** copy the structure of src/data/blog/batch-12.js exactly.
  - Fields: `slug`, `title`, `titleTag`, `metaDescription`, `primaryKeyword`, `secondaryKeywords`, `publishDate`, `updatedDate`, `readTime`, `category`, `relatedLinks` `[{href,title,text}]` (5 items), `author` (copy the author const), `directAnswer`, `definitionBox`, `tableOfContents` (ids must match section ids, plus `{ id: 'faq-section', text: 'Frequently asked questions' }`), `sections` `[{id,h2,content,list?,table?,subsections?}]` (no `sources` or `links` field inside blog sections), `faqs`.
  - `category` must be one of: 'Strategy & Scaling', 'Meta Ads', 'Shopify & CRO', 'Growth Channels', 'Metrics & Unit Economics', 'Retention', 'Creative Production'.
  - For blog sources, ALSO export from the same file: `export const SOURCES = { '<slug>': [{ title, url, publisher }] };`
- Strings: use template literals for multi-paragraph text; escape apostrophes in single-quoted strings.

## Validate before you finish

- `node -e "import('/home/user/brandscalinghack/<your file>').then(m=>console.log(m.default.length))"` loads without error.
- Use a small node script to check every page:
  - titleTag 60 characters or fewer
  - metaDescription 155 characters or fewer
  - quickAnswer or directAnswer 40 to 60 words
  - 5 to 8 FAQs, each 40 to 80 words
  - no "—" or "–" characters
  - every related or internal href is valid
- Do NOT edit any existing file. Do NOT run npm build or git. Only create your own file.

## New pages being built in parallel (you may link to these)

| Group | URLs |
|---|---|
| Calculators | /tools/markup-calculator, /tools/roi-calculator, /tools/fba-calculator, /tools/etsy-fee-calculator, /tools/ctr-calculator, /tools/stripe-fee-calculator, /tools/cpc-calculator |
| Service pages | /amazon-marketing-agency, /hire-shopify-developer, /shopify-web-design, /shopify-free-trial |
| Glossary | /glossary/shop-pay, /glossary/shopify-payments, /glossary/shopify-collective, /glossary/shopify-capital, /glossary/shopify-flow, /glossary/cpg, /glossary/3pl, /glossary/bundle-pricing |
| Shopify comparisons | /compare/shopify-alternatives, /compare/shopify-vs-etsy, /compare/shopify-vs-squarespace, /compare/etsy-alternatives, /compare/pagefly-review |
| Tool reviews | /compare/ppspy-review, /compare/zendrop-review, /compare/minea-review, /compare/pipiads-review, /compare/winning-hunter-review, /compare/dropship-io-review, /compare/northbeam-review, /compare/autods-pricing, /compare/shophunter-review, /compare/koala-inspector-review, /compare/ecomhunt-review |
| Email comparisons | /compare/omnisend-pricing, /compare/omnisend-vs-klaviyo, /compare/klaviyo-alternatives, /compare/klaviyo-vs-mailchimp |
| Blog | /blog/aliexpress-dropshipping, /blog/is-dropshipping-legal, /blog/ebay-dropshipping, /blog/best-dropshipping-suppliers, /blog/how-to-start-dropshipping-for-free, /blog/branded-dropshipping, /blog/dropshipping-suppliers-usa, /blog/tiktok-dropshipping, /blog/how-to-start-a-clothing-brand, /blog/how-to-start-an-ecommerce-business, /blog/pinterest-ads, /blog/product-ideas, /blog/ecommerce-analytics, /blog/how-to-start-a-candle-business, /blog/ecommerce-customer-service, /blog/how-to-start-an-online-boutique, /blog/ecommerce-packaging, /blog/how-to-start-a-jewelry-business, /blog/free-shopify-themes, /blog/shopify-dropshipping-apps |
| Hub | /dropshipping (dropshipping guides and tool reviews) |

Keyword volumes and difficulty for each page are in docs/kw-plan-2026-12-01/keyword-map.csv. Do not print volumes on the pages.

## Report back

When you finish, report:
- the file path
- each page's path and title
- the sources fetched, noting which worked and which failed
- any fact you could not verify and therefore left out
