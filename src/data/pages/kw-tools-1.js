// Tool review pages (batch 1): PPSPY, Zendrop, Minea, Pipiads, Winning Hunter, Dropship.io.
// Data only. Third-party prices and features were read from each company's own website on 1 December 2026.
// Winning Hunter's website could not be loaded from the research environment, so no figures are quoted for it.

const RELATED_CORE = ['/blog/how-to-find-winning-products', '/blog/meta-ads-library', '/for/dropshipping', '/blog/facebook-ads-for-dropshipping'];

export default [
  // 1. PPSPY
  {
    path: '/compare/ppspy-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'ppspy',
    secondaryKeywords: ['ppspy review', 'ppspy pricing', 'ppspy alternatives', 'shopify sales tracker', 'shopify spy tool'],
    titleTag: 'PPSPY Review: Features, Pricing and Alternatives',
    metaDescription: 'PPSPY review: what the Shopify spy tool does, its published plans and credit limits, who it suits, and how it compares with Pipiads, Minea and Dropship.io.',
    h1: 'PPSPY Review: Features, Pricing and Alternatives',
    eyebrow: 'Tool review',
    quickAnswer: {
      question: 'What is PPSPY and is it worth it?',
      answer: `PPSPY is a Shopify spy and product research tool. It estimates competitor store sales, filters stores and products, tracks ads and shows themes and traffic sources. Paid plans run on monthly credits and tracker limits. It suits dropshippers who research Shopify stores, but its sales figures are estimates, so validate any product with your own ad test.`
    },
    intro: `Brand Scaling has not tested PPSPY first-hand for this review; it is based on PPSPY's own website and public documentation as of 1 December 2026. We describe what the tool says it does, what it costs as published, where it fits and where it falls short, so you can decide whether it belongs in your product research stack.

PPSPY sits in a crowded category of Shopify spy tools: software that looks at other stores and tries to tell you which products are selling. That is useful for finding ideas. It is not the same as proving a product will sell for you, which only a paid ad test can do. This page keeps that difference in view throughout.`,
    sections: [
      {
        id: 'what-is-ppspy',
        h2: 'What is PPSPY and what does it do?',
        content: `PPSPY describes itself as an AI-assisted Shopify spy tool for finding winning products. Its homepage, checked on 1 December 2026, groups the product into a handful of research jobs.

Sales tracking is the headline feature. PPSPY says its algorithm predicts order data to show a competitor's performance, with a 15-day sales report. The word "predicts" matters: these are modelled estimates, not the store's real Shopify orders.

Around that, PPSPY offers store research (filter stores by revenue, region, language, installed apps, pixels and themes), product research (filter by monthly sales, revenue, price and category), a finder for one-product stores, theme design research, traffic research by source, an ad tracker and a Chrome extension.`,
        list: [
          'Sales tracker: estimated orders and revenue for stores you add to a tracking list.',
          'Store and product libraries: filter Shopify stores and products by sales, price, category and more.',
          'One-product store finder: spot single-product stores and the niches they target.',
          'Theme and traffic research: see which themes stores use and where their traffic comes from.',
          'Ad tracker and Chrome extension: follow ads and check stores while you browse.'
        ]
      },
      {
        id: 'ppspy-pricing',
        h2: 'How much does PPSPY cost?',
        content: `PPSPY's pricing page (it lives at ppspy.com/rank) listed three paid plans when we checked on 1 December 2026. Every paid plan includes data export, creative downloads and the Chrome extension. The plans differ by how many stores or ads you can track and how many credits you get each month.

The page also showed a fourth-quarter promotion of 50% off annual plans until 31 December, with monthly plans excluded. The annual figures below are the promotional prices shown that day. Prices change often, so confirm on PPSPY's pricing page before you buy.`,
        table: {
          headers: ['Plan', 'Monthly price', 'Annual price (promo shown)', 'Trackers (sales and ads)', 'Credits per month'],
          rows: [
            ['Standard', '$39 a month', '$234 a year', '30', '10,000'],
            ['Pro', '$99 a month', '$594 a year', '100', '100,000'],
            ['Business', '$299 a month', '$1,794 a year', '300', '500,000']
          ]
        },
        subsections: [
          {
            h3: 'How PPSPY credits work',
            content: `PPSPY's FAQ says credits reset each billing month and unused credits do not roll over. A list query costs 1 credit per item returned, so a page of 20 products uses 20 credits. Opening a single item's details, including ad details, costs 20 credits. Heavy browsing of detail pages uses credits much faster than scanning lists.`
          },
          {
            h3: 'Trial and refunds',
            content: `The FAQ says you can register with an email for a trial with no card required. It also says PPSPY does not issue refunds, and that you can cancel from the account subscription page. Custom packages are sold as single six-month or one-year purchases by email.`
          }
        ],
        sources: [
          { href: 'https://www.ppspy.com/rank', text: 'PPSPY: Pricing (checked 1 December 2026)' },
          { href: 'https://www.ppspy.com/', text: 'PPSPY: Homepage and feature list (checked 1 December 2026)' }
        ]
      },
      {
        id: 'who-ppspy-suits',
        h2: 'Who is PPSPY best for?',
        content: `PPSPY fits sellers whose research starts with Shopify stores rather than with ads. If you like to find a competitor store, see what it sells, how it is built and where its traffic comes from, the store, theme and traffic filters cover that well.

It suits new and mid-stage dropshippers who want one place for product ideas and store teardowns, and agencies or freelancers who audit competitor stores for clients. It is a weaker fit for brands that already have a proven product and mainly need creative ideas, because ad-first tools put the ads at the centre of the workflow.`
      },
      {
        id: 'ppspy-limits',
        h2: 'What are PPSPY\'s limits?',
        content: `The main limit is the same for every Shopify spy tool: sales figures are estimates. PPSPY says plainly that it predicts order data. A store can look busy in the tracker and still lose money on every order once ad costs and refunds are counted, and you cannot see its margins or return rate.

Credits are the second limit. Detail views cost 20 credits each, so a Standard plan's 10,000 monthly credits cover about 500 detail views if you used them on nothing else. No refunds is the third point to weigh, so use the trial before you pay.`
      },
      {
        id: 'ppspy-workflow',
        h2: 'How does PPSPY fit a product research and Meta or TikTok ad testing workflow?',
        content: `Treat PPSPY as the top of the funnel. It helps you build a shortlist. Your ad account decides what stays on it. A simple workflow looks like this.`,
        list: [
          '1. Use the store and product filters to list 10 to 20 candidate products in one niche.',
          '2. Cross-check each candidate in the Meta Ad Library to see whether brands keep paying to run ads for it.',
          '3. Work out landed cost, selling price and your break-even cost per purchase before you test.',
          '4. Make three to five ad creatives per product, each with a different hook and angle.',
          '5. Run a small test on Meta or TikTok and judge it on cost per purchase against break-even, not on clicks.',
          '6. Keep the winners, cut the rest, and go back to PPSPY for the next shortlist.'
        ],
        subsections: [
          {
            h3: 'Where creative matters more than the tool',
            content: `Two stores can sell the same product with very different results because of the ads. At Brand Scaling we produce 30 to 50+ new ad creatives a month for clients and test them through a 45+ cell hook and angle matrix. A spy tool can show you what others are running; it cannot make your version work. Our guide to Facebook ads for dropshipping covers the testing side in more detail.`
          }
        ]
      },
      {
        id: 'ppspy-alternatives',
        h2: 'PPSPY vs alternatives: how does it compare?',
        content: `The closest alternatives split by where they start. PPSPY and Dropship.io start from stores and products. Pipiads and Minea start from ads. Prices below are the lowest published monthly plan on each company's own pricing page, checked on 1 December 2026; annual billing is cheaper on all four.`,
        table: {
          headers: ['Tool', 'Starting point', 'Lowest monthly plan (published)', 'Billing model'],
          rows: [
            ['PPSPY', 'Shopify stores, products and sales estimates', '$39 a month (Standard)', 'Monthly credits plus tracker slots'],
            ['Pipiads', 'TikTok and Facebook ads', '$49 a month (Basic, shown with a sale label)', 'Monthly credits plus ad tracker slots'],
            ['Minea', 'Meta ads, products and shops', '$49 a month (Starter)', 'Plan tiers with monthly AI and search limits'],
            ['Dropship.io', 'Shopify and TikTok Shop sales, Facebook ad spend', '$39 a month (Basic)', 'Credits per library plus tracking slots']
          ]
        },
      }
    ],
    faqs: [
      { question: 'Is PPSPY free?', answer: `PPSPY offers a trial that you start with an email address, and its FAQ says no card is required. Ongoing use needs a paid plan. On 1 December 2026 the monthly plans were $39, $99 and $299. Check PPSPY's pricing page for current prices, because they change and promotions come and go.` },
      { question: 'How accurate is PPSPY sales data?', answer: `PPSPY says its algorithm predicts order data, so the numbers are estimates rather than real orders. Use them to compare stores and spot direction, such as a store that is growing, not as exact revenue. Margins, refunds and ad costs are invisible to any spy tool, so a busy store is not proof of a profitable product.` },
      { question: 'Does PPSPY give refunds?', answer: `No. PPSPY's own FAQ says it does not issue refunds. It recommends testing the tool for free first and says you can cancel at any time from the subscription page in your account. Because of this, run the trial on a real research task before you commit to an annual plan.` },
      { question: 'What are PPSPY credits used for?', answer: `Credits pay for data. According to PPSPY's FAQ, a list query uses 1 credit per item returned and viewing a single item's details, including ad details, uses 20 credits. Credits reset each billing month and do not roll over. Plans include 10,000, 100,000 or 500,000 credits a month.` },
      { question: 'What is the best PPSPY alternative?', answer: `It depends on how you research. If you start from ads, Pipiads or Minea fit better. If you want Shopify and TikTok Shop sales estimates plus Facebook ad spend data, Dropship.io is the closest match. The free Meta Ad Library is also worth using alongside any paid tool to confirm that products are still being advertised.` },
      { question: 'Can PPSPY find winning products on its own?', answer: `No tool can. PPSPY can show products that appear to sell well for other stores. Whether a product wins for you depends on your price, margin, offer, store and ads. Treat its output as a shortlist and prove each product with a small Meta or TikTok test judged against your break-even cost per purchase.` }
    ],
    related: ['/dropshipping', ...RELATED_CORE, '/compare/pipiads-review', '/compare/dropship-io-review'],
    cta: {
      heading: 'Found a product and need ads that sell it?',
      text: 'Book a free Brand Growth Audit. We review your product, store and ad account and show you how to test creative and scale on Meta and TikTok.'
    }
  },

  // 2. Zendrop
  {
    path: '/compare/zendrop-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'zendrop',
    secondaryKeywords: ['zendrop review', 'zendrop pricing', 'zendrop alternatives', 'zendrop plus vs pro', 'is zendrop worth it'],
    titleTag: 'Zendrop Review: Features, Pricing and Alternatives',
    metaDescription: 'Zendrop review: what the dropshipping supplier and fulfillment platform includes on Free, Pro and Plus, who it suits, its limits and AutoDS compared.',
    h1: 'Zendrop Review: Features, Pricing and Alternatives',
    eyebrow: 'Tool review',
    quickAnswer: {
      question: 'What is Zendrop and is it worth it?',
      answer: `Zendrop is a dropshipping supplier, fulfillment and app platform that connects to Shopify, Wix, TikTok Shop and ClickFunnels. It has a free plan and two paid plans, Pro and Plus. Automated fulfillment and custom branding need a paid plan. It suits sellers who want sourcing, fulfillment and training in one place.`
    },
    intro: `Brand Scaling has not tested Zendrop first-hand for this review; it is based on Zendrop's own website and public documentation as of 1 December 2026. We cover what Zendrop does, what each plan includes as published, who it suits, its limits and the main alternatives.

Zendrop is a different kind of tool from the ad spy tools reviewed alongside it. PPSPY, Minea or Pipiads help you find a product. Zendrop is about what happens after a customer orders: sourcing the product, fulfilling the order and, on higher plans, branding the package. That makes it part of your operations, so the choice affects delivery times, refunds and customer reviews.`,
    sections: [
      {
        id: 'what-is-zendrop',
        h2: 'What is Zendrop and what does it do?',
        content: `Zendrop's pricing page FAQ, checked on 1 December 2026, describes Zendrop as a supplier, 3PL warehouse and tech platform for people who want to dropship or sell their own inventory. It says the catalog has over a million products, and that it can source products that are not listed.

Its site lists a wide set of services: product discovery, AI-built stores, coaching and education, sourcing and quoting, US and China 3PL warehousing and fulfillment, print-on-demand and an AI ad generator. Integrations are listed for Shopify, Wix, TikTok Shop and ClickFunnels. Zendrop's FAQ says any user can connect a store through these integrations with no add-on fees, but automated fulfillment, product imports and custom branding need a paid plan.`
      },
      {
        id: 'zendrop-pricing',
        h2: 'How much does Zendrop cost, and what is in each plan?',
        content: `Zendrop listed three plans on 1 December 2026. Pro was $49 a month or $399 a year. Plus, marked most popular, was $79 a month or $549 a year. The Free plan was $0. The page also showed a time-limited Cyber Monday offer on Plus. Offers like that change, so check Zendrop's pricing page for current prices.

The table shows which features the pricing page marked as included on each plan.`,
        table: {
          headers: ['Feature', 'Free', 'Pro ($49/mo)', 'Plus ($79/mo)'],
          rows: [
            ['Access to 1M+ products', 'Yes', 'Yes', 'Yes'],
            ['24/7 support', 'Yes', 'Yes', 'Yes'],
            ['Unlimited orders', 'No', 'Yes', 'Yes'],
            ['Automated fulfillment', 'No', 'Yes', 'Yes'],
            ['Custom branding', 'No', 'Yes', 'Yes'],
            ['Request a product and US products', 'No', 'Yes', 'Yes'],
            ['$100 in order credits', 'No', 'No', 'Yes'],
            ['Top winning products, coaching calls and Zendrop Academy', 'No', 'No', 'Yes'],
            ['Print-on-demand, Zendrop AI and private product listings', 'No', 'No', 'Yes'],
            ['Chargeback management', 'No', 'No', 'Yes']
          ]
        },
        sources: [
          { href: 'https://www.zendrop.com/pricing', text: 'Zendrop: Pricing and FAQ (checked 1 December 2026)' }
        ]
      },
      {
        id: 'who-zendrop-suits',
        h2: 'Who is Zendrop best for?',
        content: `Zendrop fits beginners who want one platform for products, fulfillment and training. The Plus plan bundles coaching calls, an academy and a winning products list with fulfillment, which suits someone launching a first store who would otherwise pay for a course and a research tool separately.

It also suits sellers who want custom branding on orders and access to US products, both included from Pro upward. A seller who already has a reliable private agent or their own stock in a 3PL may need less of what Zendrop bundles. Larger brands should look at Zendrop's own warehousing and fulfillment services or a dedicated 3PL instead of an app plan.`
      },
      {
        id: 'zendrop-limits',
        h2: 'What are Zendrop\'s limits?',
        content: `The Free plan is a look around, not a working setup. It does not include unlimited orders, automated fulfillment or custom branding, so most sellers who take orders will need Pro at least.

Zendrop's pricing page does not list product costs or shipping times, which are what decide your margin and your reviews. Those vary by product and destination, so price your top products inside the app before you commit. And the winning products list and AI tools on Plus are research aids; they do not replace testing a product with your own ads.`
      },
      {
        id: 'zendrop-workflow',
        h2: 'How does Zendrop fit a product research and ad testing workflow?',
        content: `Zendrop sits between your research tool and your ads. A clean way to use it alongside Meta or TikTok testing:`,
        list: [
          '1. Find candidate products with a research tool or the Meta Ad Library.',
          '2. Check each product in Zendrop for cost, shipping destination and stock, or request a quote if it is not listed.',
          '3. Set your selling price and work out break-even cost per purchase after product, shipping and fees.',
          '4. Import only the products that clear your margin target, with honest delivery estimates on the product page.',
          '5. Test with small Meta or TikTok budgets and judge on cost per purchase.',
          '6. Once a product sells steadily, review branding, packaging and faster shipping options to protect reviews and repeat orders.'
        ],
        subsections: [
          {
            h3: 'Why fulfillment affects your ads',
            content: `Slow delivery and poor packaging show up in comments under your ads, in refund rates and in the trust signals Meta reads from your account. A product that tests well can still fail at scale if fulfillment cannot keep up. Fix the back end before you raise budget.`
          }
        ]
      },
      {
        id: 'zendrop-alternatives',
        h2: 'Zendrop vs alternatives: how does it compare?',
        content: `The main alternative is AutoDS, which our sibling page on AutoDS pricing covers in more detail. Both automate dropshipping orders, but they price differently. Zendrop prices by feature set. AutoDS prices by how many products you list. Figures below come from each company's pricing page, checked on 1 December 2026.`,
        table: {
          headers: ['', 'Zendrop', 'AutoDS', 'Private sourcing agent'],
          rows: [
            ['What it is', 'Supplier, fulfillment and app platform', 'Dropshipping automation and import platform', 'A person or company that sources and ships for you'],
            ['Entry paid plan (monthly, published)', 'Pro: $49 a month', 'Import: $26.90 a month, up to 200 products', 'Quoted per product, no standard price'],
            ['Pricing basis', 'Features by plan', 'Number of products listed', 'Product and shipping cost per order'],
            ['Free option', 'Free plan with limited access', '3 day trial for $0.99, as published', 'Varies'],
            ['Best fit', 'Beginners wanting fulfillment, branding and training together', 'Sellers who want to import and manage many products', 'Sellers with a proven product and steady volume']
          ]
        },
        sources: [
          { href: 'https://www.autods.com/pricing/', text: 'AutoDS: Pricing (checked 1 December 2026)' }
        ]
      }
    ],
    faqs: [
      { question: 'Is Zendrop free?', answer: `Zendrop has a Free plan at $0 a month. On 1 December 2026 it included access to the product catalog and 24/7 support, but not unlimited orders, automated fulfillment or custom branding. Most sellers who process real orders will need the Pro or Plus plan. Check Zendrop's pricing page for the current feature list.` },
      { question: 'What is the difference between Zendrop Pro and Plus?', answer: `Both include unlimited orders, automated fulfillment, custom branding and US products. Plus adds $100 in order credits, a top winning products list, live weekly coaching calls, Zendrop Academy, print-on-demand, Zendrop AI, private product listings and chargeback management. On 1 December 2026 Pro was $49 a month and Plus was $79 a month.` },
      { question: 'Does Zendrop work with Shopify and TikTok Shop?', answer: `Yes. Zendrop's FAQ lists integrations for Shopify, Wix, TikTok Shop and ClickFunnels, and says any user can connect a store with no add-on fees. Features such as automated order fulfillment, product imports and custom branding need a paid plan, according to the same FAQ.` },
      { question: 'Is Zendrop better than AutoDS?', answer: `They suit different sellers. Zendrop bundles fulfillment, branding, coaching and US products by plan. AutoDS prices by how many products you list and focuses on importing and managing products and orders. If you list a few products and want training, Zendrop may fit. If you list hundreds, compare AutoDS tiers carefully.` },
      { question: 'Can Zendrop find winning products for me?', answer: `The Plus plan includes a top winning products list and Zendrop offers product discovery tools. These help you build a shortlist. They do not prove a product will sell for your store. Test each product with small Meta or TikTok ad budgets and judge it on cost per purchase against your break-even.` },
      { question: 'Does Zendrop offer branded packaging?', answer: `Zendrop's pricing page lists custom branding as included on Pro and Plus, and not on Free. Branding helps a store look like a real brand, which can support reviews and repeat orders. Ask Zendrop which branding options apply to your specific products, as availability can depend on the product and warehouse.` }
    ],
    related: ['/dropshipping', ...RELATED_CORE, '/compare/minea-review', '/compare/dropship-io-review', '/compare/autods-pricing'],
    cta: {
      heading: 'Fulfillment sorted, sales still slow?',
      text: 'Book a free Brand Growth Audit. We look at your product, offer, store and ads and show you what to fix before you raise ad spend.'
    }
  },

  // 3. Minea
  {
    path: '/compare/minea-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'minea',
    secondaryKeywords: ['minea review', 'minea pricing', 'minea alternatives', 'minea adspy', 'minea vs pipiads'],
    titleTag: 'Minea Review: Features, Pricing and Alternatives',
    metaDescription: 'Minea review: what the adspy and product research tool includes on Starter, Premium and Business, published prices, its limits and the best alternatives.',
    h1: 'Minea Review: Features, Pricing and Alternatives',
    eyebrow: 'Tool review',
    quickAnswer: {
      question: 'What is Minea and is it worth it?',
      answer: `Minea is an adspy and product research tool built around a library of Meta ads, products and shops, with AI ad analysis, transcripts and search. It has three plans, Starter, Premium and Business, with monthly limits on AI features. It suits dropshippers who research from ads first, then validate products with their own testing.`
    },
    intro: `Brand Scaling has not tested Minea first-hand for this review; it is based on Minea's own website and public documentation as of 1 December 2026. We cover what Minea does, its published plans and limits, who it suits, its weak points and how it compares with similar tools.

Minea is an ad-first research tool. Instead of starting from a Shopify store, you start from ads that are running now, then work back to the product and the shop behind them. That fits how many dropshippers already think: if a brand keeps paying to run an ad, the product is probably worth a closer look.`,
    sections: [
      {
        id: 'what-is-minea',
        h2: 'What is Minea and what does it do?',
        content: `Minea's homepage, checked on 1 December 2026, describes a database of performing ads and shops. It claims 80M+ active ads and 120k+ daily ad and shop updates; these are Minea's own figures. The main features it lists:`,
        list: [
          'Ad library: browse ads and filter by spend, activity and other criteria.',
          'Shop tracking: insights on a shop\'s traffic, revenue, top ads and the apps it uses.',
          'Daily product lists: Minea says it surfaces 10 trending products every day.',
          'Screenshot search: upload a screenshot to find related ads and creatives.',
          'AI tools: AI analysis of an ad, AI transcripts of video ads and a "magic search".',
          'Store creation: turn a product into a Shopify store from inside Minea.'
        ],
        subsections: [
          {
            h3: 'Which ad networks does Minea cover?',
            content: `The plan cards on Minea's pricing page list "Meta ads listing". The same page says Snapchat, Pinterest and TikTok ads are "coming soon", while some testimonials on the site mention TikTok and Pinterest. If a specific network matters to you, check its coverage during a trial rather than relying on marketing copy.`
          }
        ]
      },
      {
        id: 'minea-pricing',
        h2: 'How much does Minea cost?',
        content: `Minea's pricing page showed three plans on 1 December 2026, with monthly, quarterly and annual billing. Paying for a longer period lowers the monthly equivalent. Check Minea's pricing page for current prices before you subscribe.`,
        table: {
          headers: ['Plan', 'Monthly', 'Quarterly (per month)', 'Annual (per month)', 'AI ad analysis', 'AI transcripts', 'Magic search'],
          rows: [
            ['Starter', '$49', '$39', '$34', '10 a month', '10 a month', '50 a month'],
            ['Premium', '$99', '$79', '$69', '50 a month', '50 a month', '100 a month'],
            ['Business', '$199', '$158', '$139', 'Unlimited', 'Unlimited', 'Unlimited']
          ]
        },
        subsections: [
          {
            h3: 'What else changes between plans',
            content: `Premium and Business list an unlimited brand tracker. Notifications are listed as 10 shops on Premium and unlimited on Business. On the Starter card, shops listing, brand tracker, notifications and daily niche lists appear greyed out, which suggests they sit on higher plans; confirm this on the pricing page. All three plans list a free .store domain.`
          }
        ],
        sources: [
          { href: 'https://www.minea.com/pricing', text: 'Minea: Pricing (checked 1 December 2026)' },
          { href: 'https://www.minea.com/', text: 'Minea: Homepage and feature list (checked 1 December 2026)' }
        ]
      },
      {
        id: 'who-minea-suits',
        h2: 'Who is Minea best for?',
        content: `Minea suits dropshippers and small DTC teams who research by looking at ads first. If you want to see the creative, the hook and the shop behind a product in one place, the ad library, transcripts and shop tracking are built for that.

Starter covers occasional research. Premium makes more sense once you track competitors week to week, since the brand tracker and shop notifications start there. Business is for teams or agencies that would hit the monthly AI limits. Brands with a proven product line that only need creative inspiration may find the free Meta Ad Library covers much of the same ground.`
      },
      {
        id: 'minea-limits',
        h2: 'What are Minea\'s limits?',
        content: `First, network coverage. The plans list Meta ads, and other networks are described as coming soon on the pricing page. If TikTok is your main channel, an ad tool focused on TikTok may serve you better.

Second, spend and revenue figures in any adspy tool are estimates. Seeing that an ad has been running for weeks is a useful signal; it does not show the advertiser's margin or return on ad spend.

Third, the AI features are capped on Starter and Premium. Ten AI ad analyses a month on Starter is enough for spot checks, not for a team's daily research.`
      },
      {
        id: 'minea-workflow',
        h2: 'How does Minea fit a product research and Meta or TikTok ad testing workflow?',
        content: `Minea is most useful at two points: finding products, and planning the creative you test them with. A practical loop:`,
        list: [
          '1. Filter the ad library for ads in your niche that have run for several weeks with steady activity.',
          '2. Open the shop behind each ad and note price, offer, bundle and landing page.',
          '3. Use transcripts to list the hooks and angles competitors use, then find the ones nobody is using yet.',
          '4. Check product cost and shipping with your supplier and set a break-even cost per purchase.',
          '5. Make three to five creatives per product with different hooks, and test on Meta or TikTok with a small budget.',
          '6. Keep products that beat break-even and track the competitor shops you learned from.'
        ],
        subsections: [
          {
            h3: 'Copying ads is not a strategy',
            content: `Ad libraries make it tempting to clone a winning ad. Cloned ads usually perform worse than the original and can create copyright problems. Use what you find to understand the angle, then make your own version. Our Meta ads library guide shows how to read competitor ads without copying them, and our Meta ads agency work is built on producing original creative at volume.`
          }
        ]
      },
      {
        id: 'minea-alternatives',
        h2: 'Minea vs alternatives: how does it compare?',
        content: `Minea's closest competitors are other ad-first research tools. Prices are the lowest published monthly plan on each company's pricing page on 1 December 2026; all four offer cheaper rates for longer billing.`,
        table: {
          headers: ['Tool', 'Research starts from', 'Lowest monthly plan (published)', 'How limits work'],
          rows: [
            ['Minea', 'Meta ads, shops and products', '$49 a month (Starter)', 'Monthly caps on AI analysis, transcripts and search'],
            ['Pipiads', 'TikTok and Facebook ads', '$49 a month (Basic, shown with a sale label)', 'Monthly credits, 20 per detail view'],
            ['Dropship.io', 'Shopify and TikTok Shop sales, Facebook ad spend', '$39 a month (Basic)', 'Credits per library plus tracking slots'],
            ['PPSPY', 'Shopify stores and estimated sales', '$39 a month (Standard)', 'Monthly credits plus tracker slots']
          ]
        }
      }
    ],
    faqs: [
      { question: 'How much is Minea per month?', answer: `On 1 December 2026 Minea's pricing page listed Starter at $49 a month, Premium at $99 and Business at $199 when billed monthly. Quarterly billing lowered these to $39, $79 and $158 a month, and annual billing to $34, $69 and $139 a month. Check Minea's pricing page for current prices.` },
      { question: 'Does Minea show TikTok ads?', answer: `Minea's pricing page lists "Meta ads listing" on every plan and says Snapchat, Pinterest and TikTok ads are coming soon, although some testimonials on its site mention TikTok. Coverage can change, so if TikTok research matters to you, check what the ad library shows during a trial before you pay for a longer plan.` },
      { question: 'What is the difference between Minea Starter and Premium?', answer: `Premium raises the monthly AI limits from 10 to 50 ad analyses and transcripts, and magic search from 50 to 100. It also lists an unlimited brand tracker and notifications for 10 shops. On the Starter card, shops listing, brand tracker, notifications and daily niche lists appear greyed out, which suggests they need a higher plan.` },
      { question: 'Is Minea better than Pipiads?', answer: `They lean toward different channels. Minea's plans list Meta ads and add shop tracking and AI transcripts. Pipiads covers TikTok and Facebook ads and uses a credit system. If your ads run mainly on Meta, Minea fits naturally. If TikTok is central, Pipiads is built around it. Trial both on the same niche before deciding.` },
      { question: 'Can Minea tell me which products are profitable?', answer: `No research tool can. Minea shows ads, shops and activity, which signal that a product is being promoted and may be selling. It cannot see the advertiser's product cost, refunds or ad spend efficiency. Prove profitability with your own numbers: set a break-even cost per purchase and run small ad tests.` },
      { question: 'Is Minea worth it for a beginner?', answer: `It can be, if you will use it every week. Starter gives ad and product listings with small AI limits, which covers early research. Many beginners get similar ideas from the free Meta Ad Library and organic TikTok. Pay for Minea when filtering by activity and tracking shops saves you real research time.` }
    ],
    related: ['/dropshipping', ...RELATED_CORE, '/compare/pipiads-review', '/compare/winning-hunter-review', '/meta-ads-agency'],
    cta: {
      heading: 'Have the product, need the ads?',
      text: 'Book a free Brand Growth Audit. We review your offer, creative and ad account and show you how to test hooks and angles at volume on Meta and TikTok.'
    }
  },

  // 4. Pipiads
  {
    path: '/compare/pipiads-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'pipiads',
    secondaryKeywords: ['pipiads review', 'pipiads pricing', 'pipiads alternatives', 'tiktok ads spy tool', 'pipiads credits'],
    titleTag: 'Pipiads Review: Features, Pricing and Alternatives',
    metaDescription: 'Pipiads review: what the TikTok and Facebook ad spy tool does, how its credit plans and published prices work, who it suits and the main alternatives.',
    h1: 'Pipiads Review: Features, Pricing and Alternatives',
    eyebrow: 'Tool review',
    quickAnswer: {
      question: 'What is Pipiads and is it worth it?',
      answer: `Pipiads is an ad spy tool for TikTok and Facebook ads, used to find winning ads, products and stores across ecommerce, dropshipping, TikTok Shop and apps. Plans run on monthly credits, and detail views cost 20 credits each. It suits advertisers who test on TikTok and want to study competitor creative before they make their own.`
    },
    intro: `Brand Scaling has not tested Pipiads first-hand for this review; it is based on Pipiads' own website and public documentation as of 1 December 2026. We cover what Pipiads does, how its credit plans work, who it suits, its limits and the closest alternatives.

Pipiads made its name as a TikTok ads spy tool, and TikTok is still at the centre of how it presents itself. Its homepage now also covers Facebook and Instagram ads and reaches beyond ecommerce into apps, games, short drama and AI tools. For a dropshipper or DTC brand, the useful part is the same: seeing which ads keep running, and which products and stores sit behind them.`,
    sections: [
      {
        id: 'what-is-pipiads',
        h2: 'What is Pipiads and what does it do?',
        content: `Pipiads' homepage, checked on 1 December 2026, calls it an AI-powered TikTok and Facebook adspy and ad library. Search tabs cover all ads, TikTok ads, Facebook ads and Instagram ads. For ecommerce and dropshipping it lists top-performing ads, winning product listings, store and competitor insights and niche ideas. For TikTok Shop it lists TikTok Shop ads, trending products and store strategies.

The pricing page's comparison table lists search and filter, downloads, ads, products, advertisers, rankings (such as top products, new products and top stores), TikTok Shop and a "TikTok Made Me Buy It" section. The site also lists AI tools, an API and an MCP service.`
      },
      {
        id: 'pipiads-pricing',
        h2: 'How much does Pipiads cost, and how do credits work?',
        content: `Pipiads switched new subscribers to a credit-based "2.0v" membership; its FAQ says this applies to anyone who subscribed after 1 August 2025. On 1 December 2026 the pricing page showed four paid plans and a free trial.

Monthly prices were shown next to higher struck-through prices with a "flash sale" label. Annual plans were shown with a fourth-quarter 50% discount running until 31 December. Both promotions will end, so treat the figures as a snapshot and check Pipiads' pricing page before you buy.`,
        table: {
          headers: ['Plan', 'Monthly (as shown)', 'Annual (promo shown)', 'Credits per month', 'Users', 'Ad tracker'],
          rows: [
            ['Free trial', '$0', 'n/a', '500 (ads only, no ad detail)', '1', 'n/a'],
            ['Basic', '$49 a month', '$294 a year', '30,000', '1', '2'],
            ['Advanced', '$99 a month', '$594 a year', '100,000', '1', '10'],
            ['Flexible', 'From $180 a month', 'From $1,080 a year', '200K', '2', '20'],
            ['Enterprise', '$900 a month', '$5,400 a year', '1,000,000', '10', '100']
          ]
        },
        subsections: [
          {
            h3: 'Credit rules',
            content: `Pipiads' FAQ says a list query uses 1 credit per item returned and opening a single item's details uses 20 credits. Credits reset each billing month and unused credits do not roll over. Extra credits were listed as one-time packs that do not expire: 10,000 for $50, 50,000 for $100 and 100,000 for $200.`
          },
          {
            h3: 'Account rules worth knowing',
            content: `The FAQ says 2.0v members can log in on only one device per account. Enterprise and Flexible plans let you invite team sub-accounts that share the main account's credits. Upgrades add remaining credits to the higher tier; downgrades are not refunded.`
          }
        ],
        sources: [
          { href: 'https://www.pipiads.com/pricing', text: 'Pipiads: Pricing and FAQ (checked 1 December 2026)' },
          { href: 'https://www.pipiads.com/', text: 'Pipiads: Homepage and feature list (checked 1 December 2026)' }
        ]
      },
      {
        id: 'who-pipiads-suits',
        h2: 'Who is Pipiads best for?',
        content: `Pipiads suits sellers and media buyers whose main channel is TikTok, whether that is TikTok ads to a Shopify store or TikTok Shop. Studying TikTok creative is where an ad-first tool earns its fee, because the hook in the first seconds decides most of the result.

Basic fits a solo seller doing research a few times a week. Advanced suits a full-time seller or media buyer who opens many ad details, since each one costs 20 credits. Flexible and Enterprise are aimed at teams that need several users on one account. If your ads run only on Meta, the free Meta Ad Library and a Meta-focused tool may be enough.`
      },
      {
        id: 'pipiads-limits',
        h2: 'What are Pipiads\' limits?',
        content: `Credits go faster than they look. Viewing 20 ads in a list costs 20 credits, but opening each of them costs 400. On Basic, 30,000 credits a month covers about 1,500 detail views if you used them on nothing else.

The one-device login rule on 2.0v accounts makes sharing a single login across a team impractical; teams need a multi-user plan. And like every spy tool, the performance signals are estimates from public data. An ad with high views can still lose money for its advertiser.`
      },
      {
        id: 'pipiads-workflow',
        h2: 'How does Pipiads fit a product research and TikTok or Meta ad testing workflow?',
        content: `Use Pipiads to learn what already works on TikTok, then make your own version and let your ad account decide. A simple sequence:`,
        list: [
          '1. Search your niche and filter for ads that have run for a while, not one-day spikes.',
          '2. Save 10 to 20 ads and write down each hook, angle, offer and format.',
          '3. Group them by angle and look for gaps: angles nobody in the niche is using yet.',
          '4. Confirm the product cost, shipping and break-even cost per purchase before you shoot anything.',
          '5. Film three to five original creatives with different hooks, including native-looking UGC.',
          '6. Test on TikTok and Meta with small budgets, judge on cost per purchase, then scale the winners.'
        ],
        subsections: [
          {
            h3: 'TikTok Shop sellers',
            content: `If you sell through TikTok Shop, the TikTok Shop ads and trending products views are the most relevant part of Pipiads. Pair research with a creator and affiliate plan, because much TikTok Shop volume comes from creator content. Our TikTok Shop agency page explains how we run that side for brands.`
          }
        ]
      },
      {
        id: 'pipiads-alternatives',
        h2: 'Pipiads vs alternatives: how does it compare?',
        content: `Pipiads competes most directly with Minea on ads and with Dropship.io on TikTok Shop data. Prices are the lowest published monthly plan on each company's pricing page, checked on 1 December 2026.`,
        table: {
          headers: ['Tool', 'Main channels', 'Lowest monthly plan (published)', 'Free option'],
          rows: [
            ['Pipiads', 'TikTok, Facebook and Instagram ads', '$49 a month (Basic, shown with a sale label)', 'Free trial with 500 credits'],
            ['Minea', 'Meta ads, shops and products', '$49 a month (Starter)', 'Free registration offered on its site'],
            ['Dropship.io', 'Shopify and TikTok Shop sales, Facebook ad spend', '$39 a month (Basic)', 'Free trial'],
            ['PPSPY', 'Shopify stores, sales estimates and ads', '$39 a month (Standard)', 'Trial with no card required']
          ]
        }
      }
    ],
    faqs: [
      { question: 'How much does Pipiads cost?', answer: `On 1 December 2026 Pipiads showed Basic at $49 a month, Advanced at $99, Flexible from $180 and Enterprise at $900, with a flash sale label. Annual plans were $294, $594, from $1,080 and $5,400 a year under a fourth-quarter promotion. Promotions end, so check Pipiads' pricing page for the current prices.` },
      { question: 'Does Pipiads have a free trial?', answer: `Yes. The pricing page listed a free trial with 500 credits for one user. The trial covers ad search only, with no ad detail views, and each item costs 1 credit. It is enough to judge whether the ad library covers your niche, but not enough for full research on competitor ads.` },
      { question: 'How do Pipiads credits work?', answer: `A list query uses 1 credit per item returned, and opening one item's details uses 20 credits, according to Pipiads' FAQ. Credits reset each billing month and do not roll over. You can buy extra one-time credit packs that do not expire, listed at 10,000 for $50, 50,000 for $100 and 100,000 for $200.` },
      { question: 'Is Pipiads only for TikTok?', answer: `No. Pipiads started as a TikTok ads spy tool, but its homepage on 1 December 2026 listed search tabs for TikTok, Facebook and Instagram ads. It also covers TikTok Shop products and stores, and ads for apps, games, short drama and AI tools, alongside ecommerce and dropshipping.` },
      { question: 'Can a team share one Pipiads account?', answer: `Pipiads' FAQ says 2.0v members can log in on only one device per account, so sharing one login does not work well. Enterprise and Flexible plans let you invite team sub-accounts that share the main account's credits and see usage records. Enterprise listed 10 users and Flexible started at 2 users.` },
      { question: 'What is a good Pipiads alternative?', answer: `Minea is the closest ad-first alternative, with plans that list Meta ads. Dropship.io fits if you want TikTok Shop and Shopify sales estimates plus Facebook ad spend data. PPSPY suits store-first research. For Meta creative, the free Meta Ad Library is worth checking before paying for any tool.` }
    ],
    related: ['/dropshipping', ...RELATED_CORE, '/compare/minea-review', '/compare/ppspy-review', '/tiktok-shop-agency'],
    cta: {
      heading: 'Want TikTok and Meta creative that is your own?',
      text: 'Book a free Brand Growth Audit. We review your product and ad account and show you how we produce and test new hooks and angles every month.'
    }
  },

  // 5. Winning Hunter
  {
    path: '/compare/winning-hunter-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'winning hunter',
    secondaryKeywords: ['winning hunter review', 'winninghunter', 'winning hunter pricing', 'winning hunter alternatives', 'ad spy tool'],
    titleTag: 'Winning Hunter Review: Features, Pricing and Alternatives',
    metaDescription: 'Winning Hunter review: what the ad spy and product research tool is for, what to check before paying, who it suits and verified alternatives with prices.',
    h1: 'Winning Hunter Review: Features, Pricing and Alternatives',
    eyebrow: 'Tool review',
    quickAnswer: {
      question: 'What is Winning Hunter and is it worth it?',
      answer: `Winning Hunter (WinningHunter) presents itself as an ad spy tool for finding winning products and ads. Like Minea and Pipiads, it is meant for the research stage of dropshipping. We could not load its website on 1 December 2026, so check plans, limits and network coverage on its own pricing page before you buy.`
    },
    intro: `Brand Scaling has not tested Winning Hunter first-hand for this review; it was meant to be based on Winning Hunter's own website and public documentation as of 1 December 2026. On that date its website, winninghunter.com, could not be loaded from our research environment. We therefore do not quote its prices, plan limits or feature list on this page. Please read those on Winning Hunter's own pricing page.

What we can do is explain where an ad spy tool like Winning Hunter fits, what to check before paying for one, and how it compares with alternatives whose published prices we did verify that day: Minea, Pipiads, Dropship.io and PPSPY.`,
    sections: [
      {
        id: 'what-is-winning-hunter',
        h2: 'What is Winning Hunter used for?',
        content: `Winning Hunter's site title describes it as an "Ad Spy Tool to Find Winning Products & Ads". Tools in this category collect ads that are running publicly, add filters and estimates on top, and link each ad to the product and store behind it. Several competitors treat it as a direct rival: PPSPY, for example, lists a "Winninghunter Alternative" page on its own site.

In practice, sellers use tools like this to answer three questions. Which products are being advertised heavily right now? Which ads have kept running long enough to suggest they are profitable? Which stores sell them, and how do they present the offer?`
      },
      {
        id: 'winning-hunter-pricing',
        h2: 'How much does Winning Hunter cost?',
        content: `We could not read Winning Hunter's pricing page on 1 December 2026, so we do not quote a price here. Check winninghunter.com for current plans. When you do, compare these points against the alternatives on this page:`,
        list: [
          '1. The monthly price of the plan you would actually use, and the discount for quarterly or annual billing.',
          '2. Which ad networks each plan covers: Meta, TikTok, Pinterest or others.',
          '3. How many brands or stores you can track, and any daily search limits.',
          '4. Whether extra team members cost more per seat.',
          '5. The trial terms and the refund policy, in writing.'
        ],
        sources: [
          { href: 'https://winninghunter.com/', text: 'Winning Hunter: Homepage (could not be loaded on 1 December 2026; check directly)' }
        ]
      },
      {
        id: 'who-winning-hunter-suits',
        h2: 'Who is an ad spy tool like Winning Hunter best for?',
        content: `Ad-first research tools suit dropshippers and small DTC teams who want to see what competitors are running before they spend on tests. They help most when you test new products often, because each new product needs fresh research.

They help least when you already have a proven product line. At that stage, growth depends more on your own creative output and your store's conversion rate than on finding the next product. A brand in that position usually gets more from producing and testing new creative every week than from another research subscription.`
      },
      {
        id: 'winning-hunter-limits',
        h2: 'What are the limits of ad spy tools like Winning Hunter?',
        content: `Every ad spy tool works from public data, so spend, revenue and performance numbers are estimates. A long-running ad is a good sign, but it does not show the advertiser's margin, refunds or return on ad spend.

Popular products found in any spy tool are also seen by every other subscriber. By the time a product appears in a "winning" list, competition is often already heavy. Your edge has to come from a better offer, better creative or a better store, not just from finding the same product. Finally, check how fresh the data is during a trial, since ad libraries vary in how often they update.

There is also a cost question that applies to every research subscription. A tool you pay for each month only earns its fee if it changes which products you test. If you test one product a month, a cheaper plan or the free Meta Ad Library may be enough. If you test several products a week, deeper filters and tracking can save real hours. Work out how many tests you run before you pick a plan.`
      },
      {
        id: 'winning-hunter-workflow',
        h2: 'How does Winning Hunter fit a product research and Meta or TikTok ad testing workflow?',
        content: `Treat any spy tool as the first step of a testing process, not the decision.`,
        list: [
          '1. Pull 10 to 20 candidate products with ads that have run steadily for several weeks.',
          '2. Confirm demand in the Meta Ad Library and on organic TikTok.',
          '3. Get supplier pricing and set a break-even cost per purchase for each product.',
          '4. Note the hooks and angles competitors use, then plan your own different versions.',
          '5. Test three to five creatives per product on Meta or TikTok with small budgets.',
          '6. Judge on cost per purchase against break-even, keep winners and drop the rest quickly.'
        ],
        subsections: [
          {
            h3: 'What we see in client accounts',
            content: `Products rarely fail because of the product alone. More often the first creatives miss, or the store converts poorly on mobile. That is why we test 30 to 50+ new ad creatives a month for clients through a 45+ cell hook and angle matrix. Our guide on how to find winning products explains the testing maths in more detail.`
          }
        ]
      },
      {
        id: 'winning-hunter-alternatives',
        h2: 'Winning Hunter vs alternatives: how does it compare?',
        content: `We could not verify Winning Hunter's own prices or features, so its row describes the tool only in general terms. The other rows use the lowest published monthly plan on each company's pricing page, checked on 1 December 2026.`,
        table: {
          headers: ['Tool', 'Research starts from', 'Lowest monthly plan (published)', 'Free option'],
          rows: [
            ['Winning Hunter', 'Ads and the products behind them', 'Not verified: check winninghunter.com', 'Not verified'],
            ['Minea', 'Meta ads, shops and products', '$49 a month (Starter)', 'Free registration offered on its site'],
            ['Pipiads', 'TikTok, Facebook and Instagram ads', '$49 a month (Basic, shown with a sale label)', 'Free trial with 500 credits'],
            ['Dropship.io', 'Shopify and TikTok Shop sales, Facebook ad spend', '$39 a month (Basic)', 'Free trial']
          ]
        },
        sources: [
          { href: 'https://www.minea.com/pricing', text: 'Minea: Pricing (checked 1 December 2026)' },
          { href: 'https://www.pipiads.com/pricing', text: 'Pipiads: Pricing (checked 1 December 2026)' },
          { href: 'https://www.dropship.io/pricing', text: 'Dropship.io: Pricing (checked 1 December 2026)' }
        ]
      }
    ],
    faqs: [
      { question: 'How much does Winning Hunter cost?', answer: `We could not load Winning Hunter's website on 1 December 2026, so we do not quote a price. Check the pricing page on winninghunter.com for current plans, billing options and any per-seat fees. Compare the plan you would really use against Minea, Pipiads and Dropship.io, whose published prices are listed on this page.` },
      { question: 'Is Winning Hunter the same as WinningHunter?', answer: `Yes. The tool is written as WinningHunter on its own site and is often searched as "winning hunter". It is an ad spy and product research tool for ecommerce and dropshipping. Make sure you sign up on winninghunter.com itself rather than through a reseller or a lookalike site.` },
      { question: 'What should I check during a Winning Hunter trial?', answer: `Search your own niche and see whether the ads are recent and relevant. Check which ad networks are covered, how often data updates, how many stores or brands you can track and whether team seats cost extra. Read the refund policy before you pay, and cancel during the trial if the data does not fit your niche.` },
      { question: 'What is the best alternative to Winning Hunter?', answer: `It depends on your channel. Minea fits Meta-focused research, with plans that list Meta ads. Pipiads is built around TikTok and also covers Facebook and Instagram ads. Dropship.io adds Shopify and TikTok Shop sales estimates and Facebook ad spend data. Try two tools on the same niche before choosing.` },
      { question: 'Can Winning Hunter guarantee a winning product?', answer: `No tool can. Ad spy tools show what other stores are promoting, which is a useful signal of demand. They cannot see the advertiser's margins or refunds, and many subscribers see the same products. A product only becomes a winner for you after it beats your break-even cost per purchase in your own ad tests.` }
    ],
    related: ['/dropshipping', ...RELATED_CORE, '/compare/minea-review', '/compare/pipiads-review', '/compare/dropship-io-review'],
    cta: {
      heading: 'Spending more on research than on testing?',
      text: 'Book a free Brand Growth Audit. We review your product pipeline, creative and ad account and show you where your testing budget should go.'
    }
  },

  // 6. Dropship.io
  {
    path: '/compare/dropship-io-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2027-01-02',
    primaryKeyword: 'dropship io',
    secondaryKeywords: ['dropship.io review', 'dropship io pricing', 'dropship.io alternatives', 'dropship io sales tracker', 'dropship io ad library'],
    titleTag: 'Dropship IO Review: Features, Pricing and Alternatives',
    metaDescription: 'Dropship IO review: what Dropship.io tracks across Shopify, TikTok Shop and Facebook ads, its published plans and credits, its limits and alternatives.',
    h1: 'Dropship IO Review: Dropship.io Features, Pricing and Alternatives',
    eyebrow: 'Tool review',
    quickAnswer: {
      question: 'What is Dropship IO and is it worth it?',
      answer: `Dropship.io is a suite of product research tools. It indexes products from Shopify and TikTok Shop, estimates sales and revenue, and tracks Facebook ad spend and advertisers. Three plans, Basic, Standard and Premium, differ by credits and tracking slots. It suits sellers who want sales data and ad data in one tool before running tests.`
    },
    intro: `Brand Scaling has not tested Dropship.io first-hand for this review; it is based on Dropship.io's own website and public documentation as of 1 December 2026. We cover what the tool does, its published plans and limits, who it suits, its weak points and the closest alternatives.

Dropship.io sits between the store-first and ad-first camps. It tracks Shopify stores and TikTok Shops for sales and revenue, and it has a Facebook ad library and advertiser tracker built around ad spend and reach. That mix makes it one of the broader research tools in this category.`,
    sections: [
      {
        id: 'what-is-dropship-io',
        h2: 'What is Dropship.io and what does it do?',
        content: `Dropship.io's FAQ, checked on 1 December 2026, describes it as a suite of product research tools that indexes millions of products from Shopify and TikTok Shop, tracks ad spend across Facebook, and provides sales, revenue and advertiser data. Its tools menu lists:`,
        list: [
          'Product Library and Shop Library: TikTok Shop products and shops with sales and revenue data.',
          'Sales Tracker: track Shopify stores and TikTok Shops for sales, revenue and top products.',
          'Ad Library and Advertiser Library: Facebook ads and advertisers with ad spend and reach data.',
          'Advertiser Tracker: follow Facebook advertisers for new ads, EU ad spend and reach.',
          'Creator Library: TikTok creators who promote products, with video and sales metrics.',
          'Competitor Research, Portfolio (weekly product drops), Magic AI Search, a Chrome extension, a theme detector and pre-built stores.'
        ]
      },
      {
        id: 'dropship-io-pricing',
        h2: 'How much does Dropship.io cost?',
        content: `Dropship.io listed three plans on 1 December 2026, each with a free trial. Monthly billing was $39 for Basic, $59 for Standard and $99 for Premium. Yearly billing was $26, $34 and $49 a month, billed at $312, $408 and $588 a year. Check Dropship.io's pricing page for current prices.`,
        table: {
          headers: ['Limit', 'Basic', 'Standard', 'Premium'],
          rows: [
            ['Monthly billing', '$39', '$59', '$99'],
            ['Yearly billing (per month)', '$26 ($312 a year)', '$34 ($408 a year)', '$49 ($588 a year)'],
            ['Product Library credits', '10,000', '25,000', '50,000'],
            ['Shop Library credits', '5,000', '12,500', '25,000'],
            ['Tracked shops and products', '10 shops, 25 products', '25 shops, 50 products', '50 shops, 100 products'],
            ['Ad Library credits', '10,000', '25,000', '50,000'],
            ['Advertiser Library credits and tracked advertisers', '5,000 and 10', '12,500 and 25', '25,000 and 50'],
            ['Competitor Research', '20 searches a day', 'Unlimited', 'Unlimited'],
            ['Creator Library credits', '3,000', '6,000', '10,000'],
            ['Product drops a week', '20 of 40', '30 of 40', '40 of 40'],
            ['AI Search credits', '100', '200', '400']
          ]
        },
        subsections: [
          {
            h3: 'Trial, cancellation and payment',
            content: `The FAQ says you can start a free trial and cancel at any time from account settings, with the plan staying active until the end of the trial or billing cycle. It lists card payment methods and says PayPal is not accepted.`
          }
        ],
        sources: [
          { href: 'https://www.dropship.io/pricing', text: 'Dropship.io: Pricing and FAQ (checked 1 December 2026)' }
        ]
      },
      {
        id: 'who-dropship-io-suits',
        h2: 'Who is Dropship.io best for?',
        content: `Dropship.io suits sellers who want to check both sides of a product before testing it: is it selling, and is anyone spending to advertise it? Having Shopify and TikTok Shop sales estimates next to Facebook ad spend data in one place saves switching between tools.

It also suits TikTok Shop sellers, through the Shop, Product and Creator libraries, and anyone looking for creators to work with. Basic covers a solo seller's research. Standard removes the daily cap on competitor research. Premium suits sellers or agencies tracking many stores and advertisers at once.`
      },
      {
        id: 'dropship-io-limits',
        h2: 'What are Dropship.io\'s limits?',
        content: `Sales and revenue figures for other stores are estimates. Dropship.io calls them real-time insights, but no outside tool can see a store's actual orders, refunds or margins.

The Advertiser Tracker describes its spend data as EU ad spend. Meta publishes more ad transparency data for ads shown in the EU, so spend figures may reflect only part of an advertiser's activity if most of their budget runs elsewhere, such as the US. Check what the spend number covers before you treat it as a total.

Credits are split across many libraries, so heavy use of one tool does not draw on another's balance. That is fair, but it makes it harder to compare plans by a single number.`
      },
      {
        id: 'dropship-io-workflow',
        h2: 'How does Dropship.io fit a product research and Meta or TikTok ad testing workflow?',
        content: `Dropship.io can cover most of the research stage. Your ad account still makes the final call.`,
        list: [
          '1. Use the Product Library or Sales Tracker to find products with rising estimated sales.',
          '2. Check the Ad Library and Advertiser Library to see who is spending to advertise them and how long ads have run.',
          '3. For TikTok, use the Creator Library to see which creators already sell similar products.',
          '4. Price the product with your supplier and set a break-even cost per purchase.',
          '5. Make three to five original creatives per product and test them on Meta or TikTok with small budgets.',
          '6. Add the competitor stores you learned from to the tracker and watch how their sales and ads change.'
        ],
        subsections: [
          {
            h3: 'From research to a brand',
            content: `Many sellers who find a product through tools like this later turn it into a branded store with better packaging, content and email. Our dropshipping page explains how we help stores at that point with creative, Meta ads and conversion work, and our guide to Facebook ads for dropshipping covers testing budgets.`
          }
        ]
      },
      {
        id: 'dropship-io-alternatives',
        h2: 'Dropship.io vs alternatives: how does it compare?',
        content: `The closest alternatives are PPSPY for Shopify store research and Minea or Pipiads for ad research. Prices are the lowest published monthly plan on each company's pricing page, checked on 1 December 2026.`,
        table: {
          headers: ['Tool', 'Sales data', 'Ad data', 'Lowest monthly plan (published)'],
          rows: [
            ['Dropship.io', 'Shopify and TikTok Shop estimates', 'Facebook ads, advertisers and spend', '$39 a month (Basic)'],
            ['PPSPY', 'Shopify store estimates', 'Ad tracker', '$39 a month (Standard)'],
            ['Minea', 'Shop revenue insights', 'Meta ads library', '$49 a month (Starter)'],
            ['Pipiads', 'TikTok Shop products and stores', 'TikTok, Facebook and Instagram ads', '$49 a month (Basic, shown with a sale label)']
          ]
        }
      }
    ],
    faqs: [
      { question: 'How much does Dropship.io cost?', answer: `On 1 December 2026 Dropship.io listed Basic at $39, Standard at $59 and Premium at $99 a month on monthly billing. Yearly billing worked out at $26, $34 and $49 a month, billed at $312, $408 and $588 a year. Each plan offered a free trial. Check the pricing page for current prices.` },
      { question: 'Has Dropship.io changed its prices?', answer: `Not on monthly billing. We re-read the Dropship.io pricing page on 25 December 2026 and it still listed Basic at $39, Standard at $59 and Premium at $99 a month, the same as on 1 December. Kept for a full year on monthly billing that is $468, $708 and $1,188, which is why the yearly plans are worth a look once you know you will keep the tool.` },
      { question: 'Is Dropship IO the same as Dropship.io?', answer: `Yes. People often search for "dropship io", but the company and website are Dropship.io. It is a product research suite for online sellers, covering Shopify and TikTok Shop sales estimates, Facebook ad data and TikTok creators. Sign up through dropship.io itself to make sure you get the published plans and trial.` },
      { question: 'Does Dropship.io have a free trial?', answer: `Yes. Dropship.io's pricing page, read again on 2 January 2027, shows a 3-day free trial on each plan, and its FAQ says you can cancel at any time from account settings. Your plan stays active until the end of the trial or billing cycle. Use the trial on your own niche to check how useful the sales and ad data is.` },
      { question: 'Is Dropship.io free?', answer: `No. On 2 January 2027 the Dropship.io pricing page listed no free plan, only a 3-day free trial on each of its three paid plans. After the trial, monthly billing was $39 for Basic, $59 for Standard and $99 for Premium, the same prices as on 1 and 25 December 2026. The page also offers quarterly and yearly billing.` },
      { question: 'How accurate is Dropship.io sales data?', answer: `Treat it as an estimate. Outside tools cannot see a store's real orders, refunds or margins, so revenue figures are modelled. They are most useful for comparing stores and spotting trends, such as a product whose sales are rising. Prove a product with your own ad test before you invest in stock or creative.` },
      { question: 'Does Dropship.io track TikTok Shop?', answer: `Yes. Dropship.io lists a Product Library and Shop Library for TikTok Shop with sales and revenue data, a Sales Tracker that covers Shopify stores and TikTok Shops, and a Creator Library for TikTok creators who promote products. That makes it useful for TikTok Shop sellers as well as Shopify dropshippers.` },
      { question: 'Is Dropship.io better than PPSPY?', answer: `They overlap on Shopify sales tracking. Dropship.io adds TikTok Shop data, a Facebook ad library with spend estimates and a creator library. PPSPY adds theme and traffic research. Both started at $39 a month on monthly billing on 1 December 2026. Pick the one whose extra features match how you research.` }
    ],
    related: ['/dropshipping', ...RELATED_CORE, '/compare/ppspy-review', '/compare/zendrop-review', '/compare/winning-hunter-review'],
    cta: {
      heading: 'Ready to turn a tested product into a brand?',
      text: 'Book a free Brand Growth Audit. We review your store, creative and ad account and show you how to scale a proven product on Meta and TikTok.'
    }
  }
];
