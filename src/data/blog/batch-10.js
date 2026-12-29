// Blog batch 10 (29 Nov 2026): first posts of the daily blog plan (docs/daily-blog-plan-2026-11-29.md).
// Targets from Search Console, 22 to 28 Nov: "dtc marketing agency" (65 impressions, position 61,
// ranking with the wrong page) and "what is the difference between a dtc growth agency and a meta
// ads agency?" (position 11). Every result quoted links to a published Brand Scaling case study.
// Plain text only, no em dashes.

const author = {
  name: 'Gaurav Kapoor',
  title: 'Founder, Brand Scaling',
  avatar: '/team/gaurav.webp',
  credentials: '12+ years in ecommerce, founder of Brand Scaling, published case studies with dashboard screenshots',
  profileUrl: '/about',
  youtubeUrl: 'https://www.youtube.com/@gauravecom',
  instagramUrl: 'https://www.instagram.com/gauravecomm/',
  linkedinUrl: 'https://www.linkedin.com/in/gauravecom/'
};

export default [
  {
    slug: 'what-is-dtc-marketing',
    title: 'What Is DTC Marketing? How Direct-to-Consumer Brands Grow',
    titleTag: 'What Is DTC Marketing? A Practical Guide | Brand Scaling',
    metaDescription: 'What DTC marketing is, how it differs from retail, the channels and numbers that matter, and when a DTC brand should hire a DTC marketing agency.',
    primaryKeyword: 'dtc marketing',
    secondaryKeywords: ['what is dtc marketing', 'direct to consumer marketing', 'dtc marketing strategy', 'dtc marketing agency', 'd2c marketing'],
    publishDate: '2026-11-29',
    updatedDate: '2026-12-29',
    readTime: '10 min read',
    category: 'Strategy & Scaling',
    relatedLinks: [
      { href: '/', title: 'DTC Marketing Agency', text: 'How Brand Scaling runs ads, creative, CRO and email for DTC brands as one team.' },
      { href: '/blog/how-to-scale-a-dtc-brand', title: 'How to Scale a DTC Brand', text: 'The stage-by-stage playbook once the basics below are in place.' },
      { href: '/tools/break-even-roas-calculator', title: 'Break-Even ROAS Calculator', text: 'Work out the lowest ROAS your margins allow.' },
      { href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas', title: '$2.3M at 11.6x ROAS', text: 'The full-year DTC case study quoted in this guide.' },
      { href: '/case-studies', title: 'DTC Case Studies', text: 'Dashboard proof from the brands quoted in this guide.' }
    ],
    author,
    directAnswer: 'DTC marketing (direct-to-consumer marketing) is how a brand sells its own products straight to customers, usually through its own online store, instead of through retailers or wholesalers. It combines paid ads on Meta, TikTok and Google, ad creative, a store that converts, and email and SMS that bring customers back. Because the brand owns the customer relationship and the data, DTC marketing is judged on profit per customer: new-customer CAC, contribution margin and lifetime value.',
    definitionBox: {
      term: 'DTC marketing',
      definition: 'Marketing by a direct-to-consumer brand to sell its own products to customers through channels it controls, mainly its own ecommerce store, measured on the cost and profit of each customer it wins.'
    },
    tableOfContents: [
      { id: 'dtc-vs-retail', text: 'DTC marketing vs retail and wholesale' },
      { id: 'channels', text: 'The channels DTC brands use' },
      { id: 'numbers', text: 'The numbers that decide whether it works' },
      { id: 'strategy', text: 'A simple DTC marketing strategy, in order' },
      { id: 'real-results', text: 'What it looks like in real accounts' },
      { id: 'agency', text: 'When to hire a DTC marketing agency' },
      { id: 'mistakes', text: 'Common DTC marketing mistakes' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'dtc-vs-retail',
        h2: 'DTC marketing vs retail and wholesale',
        content: `A brand that sells through retailers markets to two audiences: the buyer at the store chain and the shopper in the aisle. The retailer owns the shelf, the price display and the customer data. A DTC brand sells from its own store, usually on Shopify, so it controls the price, the offer, the page the customer sees and the email address the customer leaves.

That control is the advantage and the burden. A DTC brand keeps the retailer's margin and learns directly what customers want, but it also has to create every sale itself. Nobody walks past a Shopify store by accident. Traffic has to be bought, earned or brought back, and every customer has a cost.`,
        table: {
          headers: ['', 'DTC (own store)', 'Retail and wholesale'],
          rows: [
            ['Who owns the customer', 'The brand: email, order history, reviews', 'The retailer'],
            ['Margin', 'Full retail margin, minus marketing cost', 'Wholesale margin, retailer takes the rest'],
            ['How sales start', 'Ads, content, search, email, referrals', 'Shelf placement and retailer promotion'],
            ['What decides success', 'Cost to win a customer vs profit from that customer', 'Distribution and sell-through']
          ]
        }
      },
      {
        id: 'channels',
        h2: 'The channels DTC brands use',
        content: `Most DTC brands grow on a small number of channels, added in a sensible order rather than all at once.`,
        subsections: [
          { h3: 'Paid social: Meta and TikTok', content: `Facebook and Instagram ads are still the main way most DTC brands find new customers, because they can show a product to people who were not searching for it. TikTok ads and TikTok Shop work for the same reason and reward native, creator-style video.` },
          { h3: 'Search and Shopping: Google', content: `Google Shopping and Performance Max capture people already searching for the product or the brand. They are usually added once paid social is creating demand.` },
          { h3: 'Creative', content: `In paid social the ad creative does most of the targeting. Brands that scale make new ads every week, test hooks and angles, and replace ads before they fatigue.` },
          { h3: 'The store', content: `Product pages, offers, bundles and mobile checkout decide how much of the paid traffic turns into orders. Conversion rate optimization (CRO) is part of DTC marketing, not a separate project.` },
          { h3: 'Email and SMS', content: `Klaviyo flows (welcome, abandoned cart, post-purchase, win-back) bring customers back without paying for the click again. Repeat orders are what make a higher acquisition cost affordable.` },
          { h3: 'Creators, affiliates and influencers', content: `Creators make content that works as ads and send their own audience. Affiliate programs pay only on sales, which suits brands with healthy margins.` }
        ]
      },
      {
        id: 'numbers',
        h2: 'The numbers that decide whether it works',
        content: `DTC marketing is easy to measure badly. Each ad platform claims credit for the same sale, so the platform ROAS in each dashboard usually adds up to more revenue than the store actually took. These are the numbers worth running the business on.`,
        list: [
          'New-customer CAC: what it costs, in total marketing spend, to win one first-time buyer.',
          'Contribution margin per order: price minus product cost, shipping, payment fees, returns and the ad cost of that order.',
          'Break-even ROAS: 1 divided by your margin share. A brand with 40% left after costs breaks even at 2.5x.',
          'Blended MER: total store revenue divided by total marketing spend, which cannot be double counted.',
          'Lifetime value (LTV): how much profit a customer brings over repeat orders, which sets how much you can pay to win them.',
          'Conversion rate and average order value: the two store levers that lower CAC without touching the ads.'
        ]
      },
      {
        id: 'strategy',
        h2: 'A simple DTC marketing strategy, in order',
        content: `The order matters more than the tactics. Brands that skip steps usually spend more to learn the same lessons.`,
        list: [
          '1. Fix the economics first: know your margin per order and your break-even ROAS before you raise spend.',
          '2. Fix tracking: Meta pixel plus Conversions API, checked against real Shopify orders.',
          '3. Make the store convert on mobile: a product page that matches the ad, clear offer, fast checkout.',
          '4. Start one main paid channel, usually Meta, with broad targeting and weekly creative tests.',
          '5. Build the core email and SMS flows so first-time buyers come back.',
          '6. Scale budget in steps while cost per purchase stays under break-even; add TikTok and Google once creative output is steady.',
          '7. Review blended MER and new-customer CAC every week, not only the platform dashboards.'
        ]
      },
      {
        id: 'real-results',
        h2: 'What it looks like in real accounts',
        content: `These are published Brand Scaling case studies, each with dashboard screenshots. They come from brands that already had a product people wanted; DTC marketing scaled demand that existed, it did not create a product-market fit that was missing.`,
        table: {
          headers: ['Brand type', 'Published result'],
          rows: [
            ['DTC brand, full year', '$2.3M in sales at 11.6x ROAS on $200K Meta spend'],
            ['Skincare brand', '$146,184 in 27 days at 3.64x ROAS, 957 orders'],
            ['Supplement brand', '$137,620 in one month at 3.89x ROAS'],
            ['Clinical skincare store', '5.25% store conversion rate in a $61,000 month']
          ]
        }
      },
      {
        id: 'agency',
        h2: 'When to hire a DTC marketing agency',
        content: `A DTC marketing agency makes sense once the product sells and the problem becomes doing more of everything at once: more creative, more channels, a store that converts colder traffic, and retention. In practice that is usually a brand doing roughly $20K to $2M+ a month, spending or ready to spend $10K to $20K+ a month on ads.

Before that point, the best money is usually spent finding the offer and the product that sell, and a retainer rarely pays back. When you do hire, look for one team that owns ads, creative and the store together and reports on Shopify revenue and margin rather than platform ROAS. Brand Scaling is a DTC marketing agency in New York that works this way, and every engagement starts with a free Brand Growth Audit.`,
        // 21 Dec 2026: the guide now shows for "dtc marketing agency" (position 16) and "dtc marketing services"
        bookCta: 'Book a Brand Growth Audit'
      },
      {
        id: 'mistakes',
        h2: 'Common DTC marketing mistakes',
        content: `Most DTC marketing problems are not about the ads platform. They are about order and measurement.`,
        list: [
          'Raising ad spend before knowing break-even ROAS, so growth loses more money each month.',
          'Trusting platform ROAS alone while blended MER falls.',
          'Running the same few ads for months until they fatigue and costs rise.',
          'Sending paid traffic to a slow mobile page that does not match the ad.',
          'Treating email as an afterthought, so every repeat sale has to be bought again.',
          'Adding new channels before the first one is profitable.'
        ]
      }
    ],
    faqs: [
      { question: 'What does DTC stand for in marketing?', answer: 'DTC stands for direct-to-consumer. A DTC brand sells its own products straight to customers, usually through its own online store, instead of through retailers or wholesalers. D2C means the same thing.' },
      { question: 'What is the difference between DTC and ecommerce?', answer: 'Ecommerce is any selling online, including marketplaces and retailers\' websites. DTC is a business model: the brand that makes the product sells it directly. Most DTC brands sell through ecommerce, but not all ecommerce is DTC.' },
      { question: 'What is a DTC marketing agency?', answer: 'An agency that grows direct-to-consumer brands across paid ads, ad creative, the store and retention, judged on revenue and profit per customer. Brand Scaling is a DTC marketing agency in New York for brands doing $20K to $2M+ a month.' },
      { question: 'Which channel is best for DTC marketing?', answer: 'For most DTC brands the first scalable channel is Meta (Facebook and Instagram) ads, because it finds buyers who were not searching. TikTok suits visual products and creator content, and Google Shopping captures existing demand. Email and SMS then bring customers back.' },
      { question: 'How much should a DTC brand spend on marketing?', answer: 'Work back from margin rather than a percentage of revenue. Your break-even ROAS sets the most you can pay for each order; spend can rise as long as new-customer CAC stays below what a customer is worth to you over time.' },
      { question: 'What is the DTC business model?', answer: 'In the DTC (direct-to-consumer) business model a brand sells its own products straight to the end customer, usually through its own online store, instead of through retailers or wholesalers. DTC sales are the orders that come through those owned channels. The brand keeps the retail margin and the customer data, and in return pays for its own customer acquisition, fulfilment and support.' }
    ]
  },
  {
    slug: 'dtc-growth-agency-vs-meta-ads-agency',
    title: 'DTC Growth Agency vs Meta Ads Agency: Which One Do You Need?',
    titleTag: 'DTC Growth Agency vs Meta Ads Agency | Brand Scaling',
    metaDescription: 'The difference between a DTC growth agency and a Meta ads agency: what each owns, how they are judged and priced, and which one fits your brand now.',
    primaryKeyword: 'dtc growth agency',
    secondaryKeywords: ['dtc growth agency vs meta ads agency', 'ecommerce growth agency', 'meta ads agency', 'growth agency vs media buying agency', 'dtc ecommerce growth agency'],
    publishDate: '2026-11-29',
    updatedDate: '2026-11-29',
    readTime: '8 min read',
    category: 'Strategy & Scaling',
    relatedLinks: [
      { href: '/growth', title: 'Ecommerce Growth Engine', text: 'How a growth engagement covers ads, creative, store and retention.' },
      { href: '/meta-ads-agency', title: 'Meta Ads Agency for Ecommerce', text: 'Facebook and Instagram ads managed for DTC brands.' },
      { href: '/blog/questions-to-ask-meta-ads-agency', title: 'Questions to Ask a Meta Ads Agency', text: 'What to ask before you sign.' },
      { href: '/blog/how-much-does-a-dtc-agency-cost', title: 'How Much Does a DTC Agency Cost?', text: 'Pricing models and what they include.' },
      { href: '/cases/307950-revenue-fitness-brand-2053-units-30-days', title: '$307,950 in 30 Days', text: 'The fitness brand case study quoted in this guide.' }
    ],
    author,
    directAnswer: 'A Meta ads agency runs your Facebook and Instagram ads: account structure, bidding, budgets and often the ad creative. A DTC growth agency owns the result across every lever that decides profit: Meta, TikTok and Google ads, creative, the store\'s conversion rate and email retention. Hire a Meta ads agency if your store, offer and retention already work and paid social is the bottleneck. Hire a DTC growth agency if growth has stalled for reasons spread across ads, creative and the store.',
    definitionBox: {
      term: 'DTC growth agency',
      definition: 'An agency that is accountable for a direct-to-consumer brand\'s revenue and profit across paid acquisition, creative, the store and retention, rather than for one ad channel.'
    },
    tableOfContents: [
      { id: 'side-by-side', text: 'Side by side: what each one owns' },
      { id: 'meta-agency-fits', text: 'When a Meta ads agency is the right hire' },
      { id: 'growth-agency-fits', text: 'When a DTC growth agency is the right hire' },
      { id: 'how-to-tell', text: 'Five questions that tell you which one you need' },
      { id: 'pricing', text: 'How each is usually priced' },
      { id: 'our-model', text: 'How Brand Scaling works' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'side-by-side',
        h2: 'Side by side: what each one owns',
        content: `The names get used loosely, so judge an agency by what it takes responsibility for, not by its label.`,
        table: {
          headers: ['', 'Meta ads agency', 'DTC growth agency'],
          rows: [
            ['Scope', 'Facebook and Instagram ads', 'Meta, TikTok and Google ads, creative, store CRO, email and SMS'],
            ['Creative', 'Sometimes included, sometimes supplied by you', 'Made and tested every week as part of the engine'],
            ['Store and offer', 'Usually outside the scope', 'Product pages, offers, bundles and checkout are worked on'],
            ['Judged on', 'ROAS and cost per purchase in Meta', 'Shopify revenue, blended MER, new-customer CAC and margin'],
            ['Typical risk', 'Good ads sent to a store that does not convert', 'Paying for scope you do not need yet']
          ]
        }
      },
      {
        id: 'meta-agency-fits',
        h2: 'When a Meta ads agency is the right hire',
        content: `A specialist Meta ads agency is the better choice when everything around the ads already works. Your store converts well on mobile, you have an in-house or freelance creative pipeline, your email flows are built, and the clear bottleneck is media buying: account structure, bidding, scaling budgets without breaking cost per purchase.

It is also the cheaper option when your spend is concentrated on Meta and you do not plan to add TikTok or Google soon.`
      },
      {
        id: 'growth-agency-fits',
        h2: 'When a DTC growth agency is the right hire',
        content: `A DTC growth agency fits when the problem is spread across several areas and nobody owns the whole result. Common signs: ROAS falls every time you raise budget, ads look fine in Meta but Shopify revenue does not move, creative runs out every few weeks, and the ads, store and email are handled by different people who blame each other.

In those cases, fixing the ads alone usually moves the problem somewhere else. One team that can change the creative, the landing page and the email flow in the same week tends to fix it faster.`
      },
      {
        id: 'how-to-tell',
        h2: 'Five questions that tell you which one you need',
        content: `Answer these honestly before you take sales calls.`,
        list: [
          'Is your mobile conversion rate stable and at least in line with your past results? If not, the store needs work, not only the ads.',
          'Do you produce new ad creative every week? If not, creative is likely your bottleneck.',
          'Does blended MER (Shopify revenue divided by all marketing spend) hold as you spend more? If not, look beyond Meta\'s dashboard.',
          'Are your Klaviyo flows (welcome, abandoned cart, post-purchase, win-back) built and earning? If not, you are paying for every repeat sale.',
          'Is more than one channel part of your plan for the next 6 months? If yes, a single-channel agency will leave gaps.'
        ]
      },
      {
        id: 'pricing',
        h2: 'How each is usually priced',
        content: `Meta ads agencies usually charge a monthly retainer, a percentage of ad spend, or both. Growth agencies use the same models, but because the scope is wider the fee often covers creative production and store work that a Meta agency would bill separately or leave to you. Compare total cost for the total scope, not the headline fee.

Brand Scaling quotes a monthly fee after a free Brand Growth Audit, plus your own ad spend, because two brands at the same revenue can need very different work.`
      },
      {
        id: 'our-model',
        h2: 'How Brand Scaling works',
        content: `Brand Scaling works as a DTC growth agency with Meta ads at the core. One team runs Meta, TikTok and Google ads, makes 30 to 50+ new ad creatives a month, works on the Shopify store and builds Klaviyo email and SMS, all reported on Shopify revenue, blended MER and new-customer CAC.

Published results include $2.3M in sales at 11.6x ROAS on $200K Meta spend over a full year, and $307,950 in 30 days for a fitness brand. If the audit shows you only need media buying, we will say so.`
      }
    ],
    faqs: [
      { question: 'What is the difference between a DTC growth agency and a Meta ads agency?', answer: 'A Meta ads agency runs Facebook and Instagram ads and is judged on results inside Meta. A DTC growth agency owns revenue and profit across ads on several channels, creative, the store and email retention, and is judged on Shopify revenue, blended MER and new-customer CAC.' },
      { question: 'Is a growth agency more expensive than a Meta ads agency?', answer: 'The fee is often higher because the scope is wider, but it can cost less overall if it replaces separate creative, CRO and email suppliers. Compare total cost against total scope.' },
      { question: 'Can I start with a Meta ads agency and move to a growth agency later?', answer: 'Yes. Many brands start with media buying and widen the scope when the store, creative or retention becomes the bottleneck. Choose an agency that can tell you honestly when that point has come.' },
      { question: 'What should a DTC growth agency report on?', answer: 'Shopify revenue, blended MER, new-customer CAC, contribution margin after ad spend and repeat purchase rate. Platform ROAS is useful for managing campaigns but should not be the main measure.' }
    ]
  }
];
