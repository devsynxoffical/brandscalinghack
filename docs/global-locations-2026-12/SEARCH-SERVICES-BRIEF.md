# Writer brief: SEO Experts, AEO Experts, GEO Experts service pages (7 December 2026)

Write 3 service pages for www.brandscalinghacks.com (Brand Scaling, New York DTC marketing agency, founder Gaurav Kapoor). Repo /home/user/brandscalinghack. Output ONE new file: src/data/pages/search-services.js (`// header comment` then `export default [ ... ];`).

## Model to copy
Read src/data/pages/kw-services.js (the /amazon-marketing-agency entry) and copy the structure exactly: path, kind 'service', published '2026-12-07', updated '2026-12-07', primaryKeyword, secondaryKeywords, titleTag, metaDescription, h1, eyebrow, quickAnswer, intro, sections (id, h2, content, optional subsections [{h3, content, list?}], list, table {headers, rows}, sources [{href,text}]), faqs, related, cta, and any other fields that entry has (keep the same field names).

## Pages
1. /seo-experts : primary "seo experts"; secondary: ecommerce seo experts, shopify seo experts, seo experts for dtc brands, hire seo experts, technical seo experts. H1 like "SEO Experts for Ecommerce and DTC Brands".
2. /aeo-experts : primary "aeo experts"; secondary: answer engine optimization experts, aeo agency, answer engine optimization services, aeo for ecommerce, ai overviews optimization.
3. /geo-experts : primary "geo experts"; secondary: generative engine optimization experts, geo agency, generative engine optimization services, ai search optimization, chatgpt visibility, llm seo.
Each page must clearly define its term and explain how it differs from the other two, and link to the other two (a "SEO vs AEO vs GEO" table on each page, written differently each time, with that page's discipline as the focus).

## Hard rules
1. Real facts only. Brand Scaling has NOT published any client SEO, AEO or GEO results. Say so plainly once on each page ("We have not published client SEO/AEO/GEO results yet; this page describes the work and how we measure it"). Never invent rankings, traffic numbers, citation counts, clients, prices or testimonials. No guarantees of rankings or AI citations.
2. First-hand evidence you MAY use (all true, all on our own site, verifiable by the reader):
   - brandscalinghacks.com is prerendered so crawlers get full HTML; 240 pages in XML sitemaps; structured data (Organization, ProfessionalService, FAQPage, BreadcrumbList) with 0 validation errors in our build.
   - llms.txt and llms-full.txt, a Markdown version of every page (served for Accept: text/markdown), Content-Signal in robots.txt (search=yes, ai-input=yes, ai-train=no), an MCP server at /mcp with a server card at /.well-known/mcp/server-card.json, and WebMCP tools in the browser.
   - Answer-first "quick answer" blocks, FAQ sections and facts tables on service pages.
   Present these as "what we run on our own site", not as client results. Do not quote our traffic or ranking numbers.
3. Agency-wide proof for the paid side only (label it as paid media, not SEO): $50M+ Meta ad spend managed; 30 to 50+ new ad creatives a month; published case studies at /case-studies. Pricing: quoted after a free Brand Growth Audit. Works with ecommerce and DTC brands, New York office at 27 W 24th Street, Suite 702.
4. Third-party facts (how Google AI Overviews / AI Mode pick sources, Google's guidance on AI features and on scaled content, what Google says about llms.txt, how ChatGPT search, Perplexity and Bing Copilot crawl: GPTBot, OAI-SearchBot, PerplexityBot, Bingbot; schema.org) must be verified TODAY with WebSearch, preferring official docs (developers.google.com, openai.com docs, perplexity docs, bing.com/webmasters, schema.org). Cite in `sources` and write "checked on 7 December 2026". Be accurate about uncertainty: say plainly that no one can guarantee citations, that llms.txt is an emerging convention and not a ranking factor (cite what Google has said if you can verify it), and that off-site mentions and authority matter.
5. Honest scope: what the service includes (audit, technical fixes, content, structured data, digital PR / mentions, measurement), a numbered process with a first-30-days plan, how results are measured (Search Console, AI referral traffic in GA4, citation checks by hand on a fixed prompt list), who it is for and who it is not for, how it works with paid ads.
6. No em dashes or en dashes. American English. Short sentences. No hype words ("massive", "skyrocket", "guaranteed", "game-changing"). No emojis.
7. Page standard: titleTag <= 60 chars including " | Brand Scaling" (drop suffix if needed), starting with the primary keyword; metaDescription <= 155 chars; h1 contains the primary keyword; quickAnswer.answer 40 to 60 words; 6 to 8 sections, about 1,400 to 2,000 words; at least one table and one numbered step list (items "1. ..."); 6 to 8 FAQs, each 40 to 80 words; related: 5 to 7 valid internal URLs (from docs/kw-plan-2026-12-01/valid-internal-urls.txt, plus /seo-experts, /aeo-experts, /geo-experts), including at least 2 of /, /services, /shopify-agency, /meta-ads-agency, /cro-agency; cta {heading, text} for the free Brand Growth Audit.
8. At least 60% of each page must be unique to that page. Do not reuse paragraphs across the three.
9. Do NOT edit existing files. Do NOT run npm build or git.

## Validate before finishing
- `node -e "import('/home/user/brandscalinghack/src/data/pages/search-services.js').then(m=>console.log(m.default.length))"` prints 3.
- Node script check: title/description lengths, quickAnswer word count, FAQ count and word counts, no "—" or "–", all related URLs valid.

## Report back
Each page's path, title, word count; every source URL used; any fact you could not verify and left out.
