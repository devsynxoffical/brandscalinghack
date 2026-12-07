// Search service pages added 7 Dec 2026 (kind: 'service'): /seo-experts, /aeo-experts, /geo-experts.
// Brand Scaling has NOT published client SEO, AEO or GEO results, so these pages claim none.
// First-hand evidence is limited to what we run on brandscalinghacks.com. Third-party facts were
// checked on 7 December 2026 against the pages listed in each section's sources.
// Plain text only, no em dashes or en dashes.

const SRC = {
  googleAiGuide: { href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide', text: 'Google Search Central: Optimizing your website for generative AI features on Google Search' },
  googleAiControls: { href: 'https://developers.google.com/search/docs/fundamentals/gen-ai-controls', text: 'Google Search Central: Control how your content is used for generative AI at Google' },
  googleSpam: { href: 'https://developers.google.com/search/docs/essentials/spam-policies', text: 'Google Search Central: Spam policies for Google web search (scaled content abuse)' },
  googleGenAiContent: { href: 'https://developers.google.com/search/docs/fundamentals/using-gen-ai-content', text: 'Google Search Central: Guidance on using generative AI content on your website' },
  googleAiReports: { href: 'https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports', text: 'Google Search Central Blog: Introducing Search Generative AI performance reports in Search Console' },
  openaiBots: { href: 'https://developers.openai.com/api/docs/bots', text: 'OpenAI: Overview of OpenAI crawlers (OAI-SearchBot, GPTBot, ChatGPT-User)' },
  perplexityBots: { href: 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md', text: 'Perplexity: Perplexity crawlers (PerplexityBot, Perplexity-User)' },
  bingGuidelines: { href: 'https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a', text: 'Bing Webmaster Guidelines' },
  bingAiPerformance: { href: 'https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview', text: 'Bing Webmaster Blog: Introducing AI Performance in Bing Webmaster Tools (public preview)' },
  schemaOrg: { href: 'https://schema.org/', text: 'Schema.org home page' },
  schemaFaq: { href: 'https://schema.org/FAQPage', text: 'Schema.org: FAQPage type' }
};

export default [
  {
    path: '/seo-experts',
    kind: 'service',
    published: '2026-12-07',
    updated: '2026-12-07',
    primaryKeyword: 'seo experts',
    secondaryKeywords: ['ecommerce seo experts', 'shopify seo experts', 'seo experts for dtc brands', 'hire seo experts', 'technical seo experts'],
    titleTag: 'SEO Experts for Ecommerce and DTC Brands | Brand Scaling',
    metaDescription: 'SEO experts for ecommerce and DTC brands: technical fixes, collection and product page content, structured data and honest measurement in Search Console.',
    h1: 'SEO Experts for Ecommerce and DTC Brands',
    eyebrow: 'SEO Experts',
    quickAnswer: {
      question: 'What do SEO experts do for an ecommerce brand?',
      answer: 'SEO experts make a store easy for search engines to crawl, understand and rank. For an ecommerce brand that means fixing technical problems, improving collection and product pages, adding structured data, earning real mentions and links, and tracking clicks and revenue from organic search in Search Console and GA4. No one can promise a ranking.'
    },
    intro: `Most DTC brands we meet grew on paid social first. Organic search was left to the Shopify theme defaults: thin collection pages, duplicate product URLs, no structured data beyond what an app added, and a blog nobody planned. That leaves demand on the table, because people who search for a product type are already looking to buy.

Our SEO experts work on the store you already have. We fix what blocks crawling and indexing, rebuild the pages that should rank for buying searches, and measure the result in Search Console. We have not published client SEO, AEO or GEO results yet; this page describes the work and how we measure it. Every engagement starts with a free Brand Growth Audit.`,
    sections: [
      {
        id: 'what-seo-is',
        h2: 'What SEO is, and how it differs from AEO and GEO',
        content: `Search engine optimization (SEO) is the work of earning visits from the regular search results on Google and Bing. It is the base layer. Answer engine optimization (AEO) and generative engine optimization (GEO) build on it. Google says this directly: in its guide to generative AI features, checked on 7 December 2026, it describes optimizing for AI search as still SEO, and says a page must be indexed and eligible to show with a snippet before it can appear as a supporting link in AI Overviews or AI Mode. If the SEO base is weak, the other two have nothing to stand on. We offer all three, and we start with SEO for most stores. See our pages for AEO experts and GEO experts.`,
        table: {
          headers: ['', 'SEO (this page)', 'AEO', 'GEO'],
          rows: [
            ['Where you show up', 'Ranked links in Google and Bing results', 'Direct answers: featured snippets, People Also Ask, Google AI Overviews', 'Answers written by ChatGPT, Perplexity, Copilot and Google AI Mode'],
            ['Unit of work', 'The page and the site', 'The question and its short answer', 'The brand as an entity across the web'],
            ['Main levers', 'Crawling, indexing, page content, internal links, earned links', 'Answer-first copy, FAQ sections, facts tables, structured data', 'Crawler access, consistent brand facts, third-party mentions'],
            ['How we measure it', 'Clicks, impressions and position in Search Console; organic revenue in GA4', 'Snippet and AI Overview checks by hand; Search Console generative AI reports', 'AI referral sessions in GA4; citation checks on a fixed prompt list'],
            ['Start here when', 'Your store has indexing gaps or weak category pages', 'You rank on page one but the answer box goes to someone else', 'Buyers ask AI assistants about your category and you are absent']
          ]
        },
        sources: [SRC.googleAiGuide]
      },
      {
        id: 'what-is-included',
        h2: 'What our ecommerce SEO experts work on',
        content: `The scope is set after the audit. For most stores it covers six areas.`,
        subsections: [
          { h3: 'Technical SEO audit', content: `A full crawl of the store: indexing status, canonical tags, duplicate product and variant URLs, faceted navigation, redirects, sitemaps, page speed and rendering. You get the findings in priority order, with the fix for each.` },
          { h3: 'Technical fixes', content: `We make the changes in your theme or hand your developer exact instructions. On Shopify this often means collection filter URLs, product URLs that sit under several collections, and apps that inject slow scripts.` },
          { h3: 'Collection and product page content', content: `Buying searches usually land on collection pages, so those come first. We write clear headings, short helpful copy, sizing and material facts, and FAQs drawn from real customer questions.` },
          { h3: 'Structured data', content: `Product, Offer, Organization, BreadcrumbList and FAQPage markup from the Schema.org vocabulary, validated before it ships. Markup helps search engines read facts such as price and availability. It does not make a weak page rank.` },
          { h3: 'Digital PR and mentions', content: `Links and mentions from relevant publications, suppliers, partners and reviewers. We earn them with useful material such as original data or expert comment. We do not buy links or use link networks.` },
          { h3: 'Measurement', content: `A monthly report built from Search Console and GA4. It shows which pages gained or lost clicks, which searches drive revenue, and what we will do next.` }
        ],
        sources: [SRC.schemaOrg]
      },
      {
        id: 'process',
        h2: 'Our SEO process and the first 30 days',
        content: `The order is the same for every store. The first four steps fit inside the first 30 days.`,
        list: [
          '1. Days 1 to 5, Brand Growth Audit and access: Search Console, GA4, Shopify or your platform, and a call about margins and priority products.',
          '2. Days 5 to 12, crawl and baseline: a full technical crawl, an indexing report, and a baseline of clicks and impressions for your top 50 pages.',
          '3. Days 12 to 20, keyword and page map: one target search per collection and product group, so no two pages compete for the same term.',
          '4. Days 20 to 30, first fixes live: the highest-priority technical fixes and rewrites of the first three to five collection pages.',
          '5. Months 2 and 3, content and structured data: remaining collection and product templates, guides that answer pre-purchase questions, and validated markup.',
          '6. Month 3 onward, mentions and review: digital PR outreach, and a monthly review of what moved in Search Console.'
        ]
      },
      {
        id: 'our-own-site',
        h2: 'What we run on our own site',
        content: `We do not have client SEO case studies to show, so here is what you can check yourself on brandscalinghacks.com. The site is prerendered, so crawlers receive full HTML without running JavaScript. It lists more than 240 pages in its XML sitemaps. It carries Organization, ProfessionalService, FAQPage and BreadcrumbList structured data, with 0 validation errors in our build. Service pages open with a quick answer block and include FAQ sections and facts tables. You can view the page source and run any page through a structured data validator to confirm this. These are things we built on our own site. They are not client results, and we do not quote our own traffic or rankings.`
      },
      {
        id: 'content-rules',
        h2: 'How we handle content and AI writing tools',
        content: `Google's spam policies define scaled content abuse as generating many pages for the primary purpose of manipulating search rankings and not helping users. Its guidance on generative AI content says that producing many pages with such tools without adding value for users may violate that policy. The method does not matter; the purpose and the value do. So we do not publish hundreds of near-identical pages to catch every keyword variation. Each page we write has a reason to exist: a real search, a real product group, and something useful to say that a competitor's page does not. A person on our team edits every page and checks every fact before it goes live. Checked on 7 December 2026.`,
        sources: [SRC.googleSpam, SRC.googleGenAiContent]
      },
      {
        id: 'measurement',
        h2: 'How SEO results are measured',
        content: `We agree the measures before work starts, and you have direct access to every tool.`,
        list: [
          'Search Console: clicks, impressions, click-through rate and average position, split by page and by search.',
          'Indexing: how many of your important pages are indexed, and why the others are not.',
          'GA4: sessions, orders and revenue from organic search, by landing page.',
          'Non-brand share: clicks from searches that do not include your brand name, since those are new demand.',
          'AI features: Google counts visits from AI Overviews and AI Mode inside the Web search type in Search Console, and has added separate generative AI performance reports.'
        ],
        sources: [SRC.googleAiGuide, SRC.googleAiReports]
      },
      {
        id: 'who-its-for',
        h2: 'Who should hire SEO experts, and who should not',
        content: `SEO fits brands with products people search for by type, such as "linen duvet cover" or "magnesium glycinate", and a catalogue with enough range to deserve collection pages. It fits brands that can wait: organic search usually takes months, not weeks, to show a clear change, and no honest agency can promise a position.

It is a poor fit if you need sales this month, if you sell one impulse product nobody searches for, or if your store has no product-market fit yet. In those cases paid social is the faster test, and we will tell you so in the audit.`
      },
      {
        id: 'seo-and-paid',
        h2: 'How SEO works with paid ads',
        content: `Brand Scaling is first a paid media agency. On the paid side we have managed $50M+ in Meta ad spend and produce 30 to 50+ new ad creatives a month, with published case studies. Those are paid media results, not SEO results. The two channels help each other in plain ways. Paid ads create brand searches, and a store with clean SEO captures those visits without paying for the click twice. Search Console shows the words buyers use, which feed ad copy and creative briefs. Collection pages rebuilt for search also convert paid traffic better. Pricing for SEO is quoted after the free Brand Growth Audit. Our office is at 27 W 24th Street, Suite 702, New York.`
      }
    ],
    faqs: [
      { question: 'How long does SEO take to work for an ecommerce store?', answer: 'Technical fixes can change indexing within a few weeks. Ranking and revenue changes on competitive buying searches usually take several months, and the pace depends on your catalogue, your competitors and how much you publish. We report progress monthly from Search Console so you can see direction early, but we do not promise a date or a position.' },
      { question: 'Do you have SEO case studies?', answer: 'Not yet. Brand Scaling has not published client SEO, AEO or GEO results, so we quote none. Our published case studies cover paid media, mainly Meta ads for Shopify brands. What we can show for search is our own site, where you can inspect the prerendered HTML, sitemaps and structured data yourself.' },
      { question: 'Are your SEO experts also Shopify SEO experts?', answer: 'Yes. Most of our clients run Shopify, and our team builds and edits Shopify themes. Common Shopify SEO work includes product URLs that sit under several collections, filter and tag pages that create duplicates, slow app scripts, and thin collection copy. We also work with other ecommerce platforms after reviewing them in the audit.' },
      { question: 'How much does it cost to hire SEO experts?', answer: 'We quote a monthly fee after the free Brand Growth Audit, because the work depends on catalogue size, the state of the store and how much content is needed. We do not publish fixed prices. The audit gives you a prioritized plan first, so you can see the scope before you decide anything.' },
      { question: 'Can SEO experts promise first page rankings?', answer: 'No. Search engines decide rankings, and they change their systems often. Anyone who promises a position is promising something they do not control. What we commit to is the work: a clear audit, fixes shipped on schedule, pages written for real searches, and honest monthly reporting on what moved and what did not.' },
      { question: 'Do I still need SEO now that AI answers are in search results?', answer: 'Yes. Google says a page must be indexed and eligible to show with a snippet before it can appear as a link in AI Overviews or AI Mode, and it describes optimizing for those features as still SEO. ChatGPT search, Perplexity and Copilot also rely on crawled web pages. SEO is the base for AEO and GEO.' },
      { question: 'Should I do SEO or paid ads first?', answer: 'If you need sales soon or are still testing the product, start with paid ads, because results show in days. If you already have steady sales and products people search for, add SEO so you stop renting all of your traffic. Many brands run both, and we plan them together.' }
    ],
    related: ['/aeo-experts', '/geo-experts', '/shopify-agency', '/cro-agency', '/meta-ads-agency', '/case-studies', '/'],
    cta: { heading: 'Want an honest read on your store\'s SEO?', text: 'Book a free Brand Growth Audit. We check crawling, indexing, collection pages and structured data, and give you a plan in priority order.' },
    serviceType: 'Search engine optimization for ecommerce and DTC brands'
  },

  {
    path: '/aeo-experts',
    kind: 'service',
    published: '2026-12-07',
    updated: '2026-12-07',
    primaryKeyword: 'aeo experts',
    secondaryKeywords: ['answer engine optimization experts', 'aeo agency', 'answer engine optimization services', 'aeo for ecommerce', 'ai overviews optimization'],
    titleTag: 'AEO Experts: Answer Engine Optimization | Brand Scaling',
    metaDescription: 'AEO experts for ecommerce brands. Answer-first pages, FAQ and facts content, and structured data so search engines can quote you. No citation promises.',
    h1: 'AEO Experts for Ecommerce and DTC Brands',
    eyebrow: 'Answer Engine Optimization',
    quickAnswer: {
      question: 'What do AEO experts do?',
      answer: 'AEO experts shape your pages so search engines can lift a clear, correct answer from them. They find the questions buyers ask, write a short direct answer near the top of the right page, back it with facts and structured data, and check by hand whether Google AI Overviews, featured snippets and other answer boxes use it.'
    },
    intro: `A growing share of searches now end with an answer on the results page. Google shows AI Overviews, featured snippets and People Also Ask boxes above the ranked links. If a shopper asks "is merino wool good for summer" and the answer box quotes a competitor, that competitor has introduced itself before your link is even seen.

Answer engine optimization (AEO) is the work of making your pages the easiest and most trustworthy source to quote. Our AEO experts do this for ecommerce and DTC brands. We have not published client SEO, AEO or GEO results yet; this page describes the work and how we measure it. No one can promise that an answer engine will cite a page, and we do not.`,
    sections: [
      {
        id: 'what-aeo-is',
        h2: 'What answer engine optimization means',
        content: `AEO is a focus within search work, not a separate channel. The target is the answer shown directly on a results page: a Google AI Overview, a featured snippet, a People Also Ask box, or a spoken reply from a voice assistant. The unit of work is one question and one short, correct answer.

Google's own guide, checked on 7 December 2026, calls AEO and GEO terms for work aimed at visibility in AI search, and says that work is still SEO. It also says a page needs to be indexed and eligible to show with a snippet, and that there are no extra technical requirements beyond that. So we treat AEO as careful editing on top of sound SEO. It is not a trick or a special file.`,
        sources: [SRC.googleAiGuide]
      },
      {
        id: 'aeo-vs-seo-vs-geo',
        h2: 'AEO vs SEO vs GEO: where each one fits',
        content: `The three overlap, and most brands need some of each. The split below is how we scope the work. Read more on our pages for SEO experts and GEO experts.`,
        table: {
          headers: ['Question', 'AEO (this page)', 'SEO', 'GEO'],
          rows: [
            ['What is the goal?', 'Be the source quoted in the answer box', 'Rank as a link and earn the click', 'Be named or cited in a chat assistant reply'],
            ['Which surfaces?', 'AI Overviews, featured snippets, People Also Ask, voice replies', 'Standard Google and Bing results', 'ChatGPT search, Perplexity, Copilot, Google AI Mode'],
            ['What do we change?', 'The first 40 to 60 words under a heading, FAQs, tables, markup', 'Site structure, templates, page content, links', 'Crawler rules, brand facts across the web, mentions'],
            ['What does the searcher do?', 'Asks one question, reads one answer', 'Types a search, compares links', 'Holds a conversation with follow-up questions'],
            ['What can go wrong?', 'You are quoted but get no click', 'You rank but the answer box sits above you', 'The assistant describes your brand from old or wrong sources']
          ]
        }
      },
      {
        id: 'how-sources-are-picked',
        h2: 'How Google AI Overviews choose sources',
        content: `Google does not publish a formula, and we will not pretend to have one. What Google has said publicly, as of 7 December 2026, is useful enough.`,
        list: [
          'Eligibility: a page must be indexed and eligible to appear in Google Search with a snippet to be shown as a supporting link in AI Overviews or AI Mode.',
          'Query fan-out: both features may run several related searches across subtopics to build one response, so a page can be cited for a question it never targeted word for word.',
          'No special markup: Google says you do not need new machine-readable files, AI text files or Markdown to appear, and that there is no requirement to break content into tiny pieces.',
          'No pages per variation: creating separate content for each query variation, mainly to manipulate rankings or AI responses, violates the scaled content abuse policy.',
          'Site owner controls: nosnippet and max-snippet limit what can be used as direct input, and Search Console has a control for Search generative AI features.'
        ],
        sources: [SRC.googleAiGuide, SRC.googleAiControls, SRC.googleSpam]
      },
      {
        id: 'what-is-included',
        h2: 'What our answer engine optimization services include',
        content: `Each part is practical and can be checked on the page.`,
        subsections: [
          { h3: 'Question audit', content: `We collect the questions buyers ask about your category from Search Console, People Also Ask boxes, your support inbox and product reviews. Then we note who is quoted for each one today.` },
          { h3: 'Answer-first rewrites', content: `For each priority question we choose one page and place a direct answer of 40 to 60 words under a clear heading. Detail and evidence follow below it for readers who want more.` },
          { h3: 'FAQ sections and facts tables', content: `Real questions with short answers on product, collection and guide pages. Facts such as dimensions, materials, shipping times and care steps go in tables, because exact facts are easy to quote correctly.` },
          { h3: 'Structured data', content: `Schema.org markup such as FAQPage, Product and Organization, validated before release. Schema.org defines FAQPage as a web page presenting one or more frequently asked questions. Markup labels the content; it does not replace it.` },
          { h3: 'Technical checks', content: `Answer pages must be indexed, quick to load and readable without JavaScript. We check snippet controls so nothing blocks quoting by accident.` },
          { h3: 'Authority and mentions', content: `Engines prefer sources they have reason to trust. We add named authors, cite primary sources, and pursue real mentions from relevant publications. This part is slow and cannot be faked.` }
        ],
        sources: [SRC.schemaFaq, SRC.schemaOrg]
      },
      {
        id: 'process',
        h2: 'Our AEO process and first 30 days',
        content: `We work through a fixed list of questions so progress can be checked against a baseline.`,
        list: [
          '1. Week 1, Brand Growth Audit and question list: we agree 30 to 50 priority questions tied to products you want to sell.',
          '2. Week 1, baseline: we search each question by hand and record whether an answer box appears and who is quoted.',
          '3. Week 2, page map: one page is assigned to each question, and gaps where no suitable page exists are listed.',
          '4. Weeks 2 to 3, rewrites: answer-first blocks, FAQs and facts tables go live on the first 10 to 15 pages.',
          '5. Week 4, markup and technical checks: structured data is validated and indexing is confirmed in Search Console.',
          '6. Day 30, second check: the same question list is searched again and compared with the baseline, then the next batch is planned.'
        ]
      },
      {
        id: 'our-own-site',
        h2: 'The AEO work on our own site',
        content: `We cannot show client AEO results, so we show our own pages. Service pages on brandscalinghacks.com open with a quick answer block: one question and a 40 to 60 word answer, the same pattern we describe above. They carry FAQ sections and facts tables. FAQPage, Organization, ProfessionalService and BreadcrumbList structured data pass with 0 validation errors in our build, and the site is prerendered so crawlers receive the full HTML. This page is an example. Scroll up and you will see the quick answer, then scroll down to the FAQs. That is what we run on our own site. It is not a client result, and we make no claim about how often our pages are quoted.`
      },
      {
        id: 'measurement',
        h2: 'How AEO is measured, and its limits',
        content: `Measurement here is less tidy than in paid media, and we say so up front. Google reports visits from AI Overviews and AI Mode inside the Web search type of the Search Console Performance report. In June 2026 it also introduced Search generative AI performance reports that show impressions and pages for those features. We use both. Beside them we run the hand check: the fixed question list, searched on a schedule, with a record of whether an answer appears and which sources it links. Answers vary by person, place and day, so one check is a sample, not a census. We also watch clicks, since being quoted without a visit has limited value for a store. Checked on 7 December 2026.`,
        sources: [SRC.googleAiGuide, SRC.googleAiReports]
      },
      {
        id: 'who-its-for',
        h2: 'Who an AEO agency suits, and how it fits with ads',
        content: `AEO for ecommerce suits brands whose buyers ask questions before they buy: skincare, supplements, baby products, technical apparel, home goods. It suits stores that already have sound SEO and some page one rankings, because answer boxes mostly draw on pages that already rank well. It does not suit a store with indexing problems, which should start with our SEO experts, or a brand that needs sales this week.

Brand Scaling is first a paid media agency: $50M+ in Meta ad spend managed and 30 to 50+ new ad creatives a month, with case studies. Those are paid media figures, not AEO results. The link between the two is practical. The questions buyers ask in search are the objections your ads must answer, so the question list also feeds creative briefs. Pricing is quoted after a free Brand Growth Audit.`
      }
    ],
    faqs: [
      { question: 'What is the difference between AEO and SEO?', answer: 'SEO aims to rank your page as a link and earn the click. AEO aims to have your page quoted in the direct answer shown above those links, such as a Google AI Overview or featured snippet. AEO depends on SEO, because an engine can only quote pages it has crawled, indexed and judged reliable.' },
      { question: 'Can AEO experts get my brand into Google AI Overviews?', answer: 'No one can promise that. Google decides which sources an AI Overview links, and the answer can change between searches. What AEO experts can do is make your pages eligible, clear and well supported, then check a fixed question list over time. We report what we see, including the questions where nothing changed.' },
      { question: 'Do you have AEO case studies?', answer: 'Not yet. Brand Scaling has not published client SEO, AEO or GEO results, and we will not invent any. Our published case studies cover paid media. For AEO, the evidence we can offer is our own site, where each service page carries a quick answer block, FAQs, facts tables and validated structured data.' },
      { question: 'Does FAQ schema get you into AI answers?', answer: 'Not by itself. Structured data helps search engines read what is on the page, and we validate it on every page we ship. But Google says no special markup is required for AI Overviews or AI Mode. The visible content, its accuracy and the trust your site has earned matter more than the markup.' },
      { question: 'Will answer boxes reduce clicks to my store?', answer: 'They can for simple questions, because the searcher gets the answer without visiting. That is why we pick questions tied to products and buying decisions, where a reader is likely to want more detail. We track clicks as well as citations, and we drop questions that bring visibility but no visits or sales.' },
      { question: 'How is AEO different from GEO?', answer: 'AEO focuses on answer boxes inside search results pages, mostly Google. GEO focuses on chat assistants such as ChatGPT, Perplexity and Copilot, which crawl the web with their own bots and lean on what other sites say about your brand. The page-level writing is similar. GEO adds crawler access and off-site brand work.' },
      { question: 'How much does an AEO agency cost?', answer: 'Brand Scaling quotes a fee after the free Brand Growth Audit. The cost depends on how many questions and pages are in scope and whether technical SEO work is needed first. We do not publish fixed prices, and we will tell you if your store should fix its SEO base before paying for AEO.' }
    ],
    related: ['/seo-experts', '/geo-experts', '/shopify-agency', '/cro-agency', '/case-studies', '/for/skincare-beauty', '/'],
    cta: { heading: 'Who is quoted for your buyers\' questions?', text: 'Book a free Brand Growth Audit. We check the questions your customers ask, who gets quoted today, and which of your pages could answer them.' },
    serviceType: 'Answer engine optimization for ecommerce and DTC brands'
  },

  {
    path: '/geo-experts',
    kind: 'service',
    published: '2026-12-07',
    updated: '2026-12-07',
    primaryKeyword: 'geo experts',
    secondaryKeywords: ['generative engine optimization experts', 'geo agency', 'generative engine optimization services', 'ai search optimization', 'chatgpt visibility', 'llm seo'],
    titleTag: 'GEO Experts: Generative Engine Optimization | Brand Scaling',
    metaDescription: 'GEO experts for DTC brands. We work on crawler access, clear brand facts and third-party mentions so AI assistants can find and cite you. No promises.',
    h1: 'GEO Experts for Ecommerce and DTC Brands',
    eyebrow: 'Generative Engine Optimization',
    quickAnswer: {
      question: 'What do GEO experts do?',
      answer: 'GEO experts help a brand get found, described correctly and cited by AI assistants such as ChatGPT, Perplexity, Microsoft Copilot and Google AI Mode. They check that AI search crawlers can read the site, make brand and product facts clear and consistent, earn mentions on sites the assistants trust, and track citations on a fixed prompt list.'
    },
    intro: `Shoppers now ask AI assistants things they used to type into a search box: "best protein powder without sucralose", "which carry-on fits European airlines". The assistant replies with a few named brands and a handful of links. A brand that is absent from that reply, or described from a three-year-old review, loses the sale before any ad is shown.

Generative engine optimization (GEO) is the work of improving how those assistants find and describe you. This field is young, the tools are immature, and nobody controls what a language model says. Our GEO experts work on the parts that can be controlled. We have not published client SEO, AEO or GEO results yet; this page describes the work and how we measure it.`,
    sections: [
      {
        id: 'what-geo-is',
        h2: 'What generative engine optimization is',
        content: `A generative engine is a product that writes an answer with a language model instead of returning a list of links. ChatGPT search, Perplexity, Microsoft Copilot and Google AI Mode are the main ones. Most of them fetch live web pages while answering and link to their sources. GEO, also called AI search optimization or LLM SEO, has two aims: that the assistant can retrieve your pages, and that what it says about your brand is accurate and favorable because good sources say so.

GEO is not a replacement for SEO. Google states that optimizing for its generative AI features is still SEO. The other assistants also depend on crawled pages and search indexes. GEO adds work that classic SEO rarely covered: rules for AI crawlers, consistency of brand facts, and presence on the third-party sites that assistants quote.`,
        sources: [SRC.googleAiGuide]
      },
      {
        id: 'geo-vs-seo-vs-aeo',
        h2: 'GEO compared with SEO and AEO',
        content: `We keep the three apart so each has a clear scope and a clear measure. For the other two, see SEO experts and AEO experts.`,
        table: {
          headers: ['', 'GEO (this page)', 'AEO', 'SEO'],
          rows: [
            ['Engines', 'ChatGPT search, Perplexity, Copilot, Google AI Mode', 'Google AI Overviews, featured snippets, People Also Ask', 'Google and Bing ranked results'],
            ['Crawlers that matter', 'OAI-SearchBot, PerplexityBot, Bingbot, Googlebot', 'Googlebot, Bingbot', 'Googlebot, Bingbot'],
            ['A win looks like', 'Your brand is named and linked in the reply', 'Your page is the quoted source', 'Your page ranks and earns the click'],
            ['Share of work off your site', 'High: reviews, press, forums, retailer pages', 'Medium', 'Medium: links'],
            ['Maturity of measurement', 'Low: hand checks plus referral data', 'Medium: Search Console reports exist', 'High: years of reliable data'],
            ['Certainty', 'Lowest of the three', 'Moderate', 'Highest, though never certain']
          ]
        }
      },
      {
        id: 'crawlers',
        h2: 'How ChatGPT, Perplexity and Copilot reach your pages',
        content: `If an assistant's search crawler cannot read your store, nothing else in GEO matters. Each company documents its own bots. The facts below were checked on 7 December 2026. Many stores block these bots by accident through a robots.txt rule or a firewall setting copied from a template.`,
        table: {
          headers: ['Crawler', 'Operator', 'What it is for', 'Our default advice'],
          rows: [
            ['OAI-SearchBot', 'OpenAI', 'Surfaces websites in ChatGPT search results. OpenAI says sites that opt out will not be shown in ChatGPT search answers, though they can still appear as navigational links.', 'Allow'],
            ['GPTBot', 'OpenAI', 'Collects content that may be used to train OpenAI models. It is set independently of OAI-SearchBot.', 'Your choice; blocking it does not remove you from ChatGPT search'],
            ['ChatGPT-User', 'OpenAI', 'Fetches a page when a user action asks for it. It is not used for automatic crawling, and OpenAI notes robots.txt rules may not apply.', 'Allow'],
            ['PerplexityBot', 'Perplexity', 'Perplexity\'s documented crawler, controlled with robots.txt.', 'Allow'],
            ['Perplexity-User', 'Perplexity', 'Fetches a page for a user request. Perplexity says it generally ignores robots.txt because a user triggered it.', 'Allow'],
            ['Bingbot', 'Microsoft', 'Crawls for the Bing index. Bing\'s guidelines cover Bing search, Copilot and grounding results, and say indexing does not promise selection or citation.', 'Allow, and submit sitemaps and IndexNow']
          ]
        },
        sources: [SRC.openaiBots, SRC.perplexityBots, SRC.bingGuidelines]
      },
      {
        id: 'llms-txt',
        h2: 'llms.txt and other AI files: what they do and do not do',
        content: `llms.txt is a proposed file that lists a site's key pages in Markdown for language models. It is an emerging convention. It is not a ranking factor. Google's guide says you do not need new machine-readable files, AI text files or Markdown to appear in Search, and that Google Search ignores them, so they neither help nor harm rankings there. We have not found official documentation from OpenAI, Perplexity or Microsoft stating that their search products rely on it.

We still publish these files on our own site, because they are cheap to produce and useful to AI agents and developer tools that do ask for them. We set them up for clients on the same terms: a low-cost step with uncertain payoff, never the centerpiece of a GEO plan. Checked on 7 December 2026.`,
        sources: [SRC.googleAiGuide]
      },
      {
        id: 'what-is-included',
        h2: 'What our generative engine optimization services include',
        content: `The scope follows the audit. These are the usual parts.`,
        subsections: [
          { h3: 'AI visibility audit', content: `We write a list of 30 to 50 prompts a buyer in your category would ask, run them in ChatGPT, Perplexity, Copilot and Google AI Mode, and record which brands and sources appear. We also test what each assistant says about your brand by name.` },
          { h3: 'Crawler access', content: `We review robots.txt, firewall and CDN bot rules, and server logs to confirm that the search crawlers above can fetch your pages, and that pages render without JavaScript.` },
          { h3: 'Brand and product facts', content: `One clear statement of who you are, what you sell, prices, ingredients or materials, and policies, kept identical across your site, structured data, retailer listings and profiles. Conflicting facts are a common cause of wrong AI answers.` },
          { h3: 'Citable content', content: `Pages that give an assistant something specific to quote: original test data, comparison tables, clear definitions, and answers to the prompts where you are missing.` },
          { h3: 'Digital PR and third-party mentions', content: `Assistants often cite review sites, publications, forums and retailer pages instead of the brand itself. We work to earn honest coverage and reviews on the sources that show up in your audit. We do not pay for fake mentions or seed forums.` },
          { h3: 'Measurement', content: `A monthly re-run of the prompt list, AI referral traffic in GA4, and Bing and Google webmaster reports.` }
        ]
      },
      {
        id: 'process',
        h2: 'Our GEO process and first 30 days',
        content: `The first month is mostly diagnosis and access. Mentions take longer.`,
        list: [
          '1. Days 1 to 4, Brand Growth Audit: goals, priority products, and access to analytics, Search Console, Bing Webmaster Tools and server or CDN logs.',
          '2. Days 4 to 10, prompt list and baseline: 30 to 50 buyer prompts run by hand across four assistants, with brands named and sources cited saved in a sheet.',
          '3. Days 10 to 15, crawler and rendering check: robots.txt, bot rules and logs reviewed, and any accidental blocks removed.',
          '4. Days 15 to 22, fact cleanup: brand and product facts aligned across the site, structured data and main third-party profiles.',
          '5. Days 22 to 30, first content: three to five citable pages published or rebuilt for prompts where you are absent, plus a source target list for PR.',
          '6. Month 2 onward: outreach to the sources assistants cite, more content, and a monthly re-run of the same prompt list.'
        ]
      },
      {
        id: 'our-own-site',
        h2: 'What we run on brandscalinghacks.com',
        content: `We test GEO ideas on our own site before we suggest them. You can verify each item below. We publish llms.txt and llms-full.txt. Every page has a Markdown version, served when a client sends the header Accept: text/markdown. Our robots.txt carries a Content-Signal line set to search=yes, ai-input=yes, ai-train=no, which states that search and AI answers may use the content and model training may not. We run an MCP server at /mcp with a server card at /.well-known/mcp/server-card.json, and expose WebMCP tools in the browser so AI agents can query the site directly. The site is prerendered, and its structured data passes with 0 validation errors in our build. These are our own experiments. They are not client results, and we do not claim they produced citations.`
      },
      {
        id: 'measurement-and-fit',
        h2: 'How GEO is measured, who it suits, and how it works with ads',
        content: `We measure three things. First, the fixed prompt list, re-run by hand each month: is the brand named, is it linked, and is the description correct. Replies differ between runs, so we look at trends over several months. Second, AI referral traffic in GA4: sessions and orders where the referrer is an assistant such as chatgpt.com or perplexity.ai. Third, webmaster data: Bing Webmaster Tools has an AI Performance report, launched in public preview in February 2026, that shows citation counts and cited pages across Copilot and Bing AI summaries, and Search Console has generative AI performance reports.

GEO suits brands with real products, real reviews and a category people research. It does not suit a brand new store with no reviews or press, and it will not fix a weak product. Brand Scaling is first a paid media agency, with $50M+ in Meta ad spend managed and 30 to 50+ new ad creatives a month; the published case studies are paid media results only. Paid ads build the brand searches and reviews that assistants later draw on. Pricing is quoted after a free Brand Growth Audit at our New York office, 27 W 24th Street, Suite 702, or by video call.`,
        sources: [SRC.bingAiPerformance, SRC.googleAiReports]
      }
    ],
    faqs: [
      { question: 'What is the difference between GEO and SEO?', answer: 'SEO earns ranked links in Google and Bing. GEO works on how AI assistants such as ChatGPT, Perplexity and Copilot find, describe and cite your brand. GEO depends on SEO, since assistants read crawled pages, and adds AI crawler access, consistent brand facts and mentions on the third-party sites assistants quote.' },
      { question: 'Can GEO experts get my brand recommended by ChatGPT?', answer: 'No one can promise that. OpenAI controls what ChatGPT says, and replies vary from one conversation to the next. GEO experts can make sure OAI-SearchBot can read your site, that your facts are clear, and that trusted sources mention you. That improves your chances. It does not buy a recommendation.' },
      { question: 'Do you have GEO case studies or citation numbers?', answer: 'No. Brand Scaling has not published client SEO, AEO or GEO results, and we will not quote invented citation counts. Our published case studies are for paid media. For GEO we can show the setup on our own site, including llms.txt, Markdown pages, Content-Signal rules and an MCP server, which you can inspect yourself.' },
      { question: 'Is llms.txt a ranking factor?', answer: 'No. It is an emerging convention, not a standard that search engines rank by. Google says it ignores AI text files and Markdown for Search, so they neither help nor harm rankings there. We publish llms.txt because it is cheap and some AI agents and tools read it, but we would never sell it as the main fix.' },
      { question: 'Should I block GPTBot?', answer: 'That is a business choice. OpenAI describes GPTBot as its crawler for model training, set separately from OAI-SearchBot, which is the one that surfaces sites in ChatGPT search. You can block training and still allow search. On our own site we signal ai-train=no and allow search and AI answers.' },
      { question: 'How do you track ChatGPT visibility?', answer: 'We keep a fixed list of 30 to 50 buyer prompts and run them by hand each month, recording whether your brand is named, linked and described correctly. We pair that with AI referral sessions and orders in GA4. Replies vary between runs, so we report trends over months, not single screenshots.' },
      { question: 'Why do off-site mentions matter for GEO?', answer: 'Assistants often answer product questions by citing reviews, publications, forums and retailer listings, not the brand\'s own pages. If those sources never mention you, or carry old information, the assistant has little to work with. Earning honest coverage and current reviews is slow, but it is the part of GEO that competitors cannot copy quickly.' },
      { question: 'How much does a GEO agency cost?', answer: 'Brand Scaling quotes a fee after the free Brand Growth Audit. The price depends on how much crawler and content work the site needs and how much digital PR is in scope. We do not publish fixed prices. If your store needs basic SEO first, we will say so before quoting GEO.' }
    ],
    related: ['/seo-experts', '/aeo-experts', '/meta-ads-agency', '/shopify-agency', '/case-studies', '/about', '/'],
    cta: { heading: 'What do AI assistants say about your brand?', text: 'Book a free Brand Growth Audit. We run buyer prompts in ChatGPT, Perplexity, Copilot and Google AI Mode and show you where your brand is missing or misdescribed.' },
    serviceType: 'Generative engine optimization for ecommerce and DTC brands'
  }
];
