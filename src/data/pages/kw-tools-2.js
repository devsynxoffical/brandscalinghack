// Tool review and pricing pages, batch 2 (keyword plan 1 December 2026).
// Every third-party fact on these pages was read from the vendor's own website on 1 December 2026.
// No star ratings, no review schema, no affiliate links. Where a figure could not be read, it is left out.

export default [
  // 1. Northbeam review
  {
    path: '/compare/northbeam-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'northbeam',
    secondaryKeywords: ['northbeam review', 'northbeam pricing', 'northbeam attribution', 'northbeam vs meta ads manager', 'northbeam apex', 'multi-touch attribution for ecommerce'],
    titleTag: 'Northbeam Review: Attribution, Pricing, Fit | Brand Scaling',
    metaDescription: 'Northbeam review: what the attribution tool measures, its plans and starting prices as published, who it suits, and how it compares with blended MER.',
    h1: 'Northbeam Review: What the Attribution Tool Does and Who It Fits',
    eyebrow: 'Northbeam review',
    quickAnswer: {
      question: 'What is Northbeam and is it worth it?',
      answer: `Northbeam is a marketing measurement platform for ecommerce brands that combines multi-touch attribution, media mix modeling and incrementality. Its site lists Starter from $1,500 a month and Professional from $3,500 a month. It suits brands spending heavily across several ad channels. Smaller brands usually get more from tracking blended MER first.`
    },
    intro: `Brand Scaling has not tested Northbeam first-hand for this review; it is based on Northbeam's own website and public documentation as of 1 December 2026.

Northbeam sells one thing: a second opinion on where your revenue comes from. Instead of trusting what Meta, Google or TikTok each report about themselves, it builds its own set of performance numbers across every channel. This page covers what the tool does, the plans and starting prices Northbeam publishes, who it fits, its limits, and how it sits next to simpler measures like blended MER and blended ROAS. Prices and plans were checked on 1 December 2026 and can change, so confirm them on Northbeam's pricing page before you buy.`,
    sections: [
      {
        id: 'what-northbeam-does',
        h2: 'What does Northbeam do?',
        content: `Northbeam describes itself as a marketing analytics platform with three measurement methods: multi-touch attribution (MTA), media mix modeling (sold as MMM+) and incrementality testing. In plain terms, it collects first-party data from your store and ad platforms, then estimates how much revenue each channel, campaign and ad helped produce.

Its website lists these main features, checked on 1 December 2026:`,
        list: [
          'Multi-touch attribution: dashboards that show all channels, campaigns and ads in one view, across several attribution windows.',
          'Media Mix Modeling+ (MMM+): forecasts and budget scenarios, including media that is hard to measure by click, such as retail revenue.',
          'Northbeam Apex: sends Northbeam performance data back to ad platform algorithms. Northbeam says it goes deeper than a Conversions API (CAPI) setup.',
          'Clicks + Deterministic Views (C+DV): attributes revenue to ads people viewed but did not click.',
          'Creative Analytics and Product Analytics: which ad assets and which products perform best in ads.',
          'Metrics Explorer and Profit Benchmarks: correlation analysis for halo effects and profitability views.',
          'A mobile app and access to the Northbeam MCP on listed plans.'
        ],
        sources: [
          { href: 'https://www.northbeam.io/', text: 'Northbeam: homepage and feature overview' }
        ]
      },
      {
        id: 'northbeam-pricing',
        h2: 'How much does Northbeam cost?',
        content: `Northbeam prices by plan and by data volume. Its pricing FAQ says Starter and Professional are listed at starting rates, Growth and Enterprise are custom-priced, and your actual monthly price depends on the volume of data in your business, measured in pageviews. This is what the pricing page showed on 1 December 2026.`,
        table: {
          headers: ['Plan', 'Who Northbeam says it is for', 'Published price', 'Notable inclusions'],
          rows: [
            ['Growth', 'Seven-figure brands spending under $200K a month on ads that want agency support', 'Custom quote', 'MTA, dashboards and Northbeam MCP, plus support from a preferred Northbeam agency partner; up to $50,000 in partner ad credits'],
            ['Starter', 'Brands spending less than $1.5M a year on ads', 'From $1,500 a month', 'First-party MTA, omnichannel dashboards, Apex, C+DV, MCP; up to $100,000 in partner ad credits'],
            ['Professional', 'Growth marketers spending up to $500K a month', 'From $3,500 a month', 'Unlimited users, exports and integrations, any ecommerce platform, dedicated Media Strategist; incrementality optional; up to $150,000 in partner ad credits'],
            ['Enterprise', 'Teams spending more than $500K a month', 'Custom quote', 'Media Strategy team, dedicated CSM and Slack channel, optional hourly conversion data, MMM+ and incrementality optional; up to $200,000 in partner ad credits']
          ]
        },
        subsections: [
          {
            h3: 'Contract terms',
            content: `Northbeam's FAQ says Starter is month-to-month, usage-based pricing for Shopify brands in the early growth stage. Professional and Enterprise are annual terms, billed annually or semi-annually. For several stores or international setups, Northbeam asks you to speak with sales.`
          }
        ],
        sources: [
          { href: 'https://www.northbeam.io/pricing', text: 'Northbeam: Plans and pricing, including pricing FAQ' }
        ]
      },
      {
        id: 'why-numbers-differ',
        h2: 'Why does Northbeam show different numbers from Meta Ads Manager?',
        content: `Northbeam says this is by design. It builds a new set of performance data that is omnichannel and viewed across multiple attribution windows, so results will not line up with Meta Ads Manager or other platform dashboards.

That difference is the point of the tool, and also the main adjustment for a team. Each ad platform counts conversions inside its own attribution window and tends to credit itself. A third-party model spreads credit across touchpoints instead. Neither is the absolute truth. Your bank account is. That is why we pair any attribution tool with a top-down check: total Shopify revenue divided by total ad spend, which is your MER, or blended ROAS. If Northbeam says a channel is winning but MER falls as you scale it, believe the MER and dig into the model.`,
        sources: [
          { href: 'https://www.northbeam.io/pricing', text: 'Northbeam pricing FAQ: Will my ad performance look different in Northbeam?' }
        ]
      },
      {
        id: 'northbeam-vs-mer',
        h2: 'Northbeam vs blended MER and Conversions API: which do you need first?',
        content: `Most brands reading about Northbeam are really asking how to trust their ad numbers. There are three layers, and they build on each other.

The first layer is clean platform tracking: the Meta pixel plus the Conversions API, so purchase events reach Meta even when browsers block cookies. The second is a blended view: MER and blended ROAS from your store revenue and total spend, checked weekly. The third is a modeled view, like Northbeam, that splits credit by channel, campaign and creative.`,
        table: {
          headers: ['Approach', 'What it answers', 'Cost to run', 'Best for'],
          rows: [
            ['Meta pixel and Conversions API', 'Is Meta receiving accurate purchase data to optimize on?', 'Setup time; no Northbeam fee', 'Every brand running Meta ads'],
            ['Blended MER and blended ROAS', 'Is total ad spend producing enough total revenue?', 'A spreadsheet or our free MER calculator', 'Every brand, especially at one or two channels'],
            ['Northbeam multi-touch attribution', 'Which channel, campaign and ad should get budget?', 'From $1,500 a month on Starter, per Northbeam', 'Brands spending across several channels at scale'],
            ['Northbeam MMM+ and incrementality', 'What would revenue be without this spend?', 'Optional or included on higher plans, quoted by Northbeam', 'Large budgets with retail or offline sales']
          ]
        },
        subsections: [
          {
            h3: 'How to decide in five steps',
            content: `Work through these in order before booking a demo.`,
            list: [
              '1. Confirm the Meta pixel and Conversions API both fire on purchase and match your Shopify orders within a small gap.',
              '2. Track MER weekly for at least a month with the MER calculator.',
              '3. Count your active paid channels. If it is one or two, a modeled tool adds little you cannot see in MER.',
              '4. Compare the starting price with your monthly ad spend and margin. The tool must pay for itself through better budget moves.',
              '5. If you spend across three or more channels and cannot tell which one drives new customers, book demos and ask how they handle your setup.'
            ]
          }
        ]
      },
      {
        id: 'who-northbeam-suits',
        h2: 'Who is Northbeam for, and who should skip it?',
        content: `Northbeam's own FAQ says it fits businesses running experiment-based growth marketing across multiple ad channels. Its plan tiers start at brands spending up to $1.5M a year on ads and run past $500K a month. That tells you the intended buyer: a brand with real budget on Meta plus Google, TikTok, AppLovin or others, and a team that makes budget calls every day.

It is a weaker fit for a new dropshipping store, a brand on one channel, or a team that will not change decisions based on the data. If you are still testing products, see our dropshipping page and the guide on how to find winning products. At that stage, clean tracking and blended ROAS answer the questions that matter.`
      },
      {
        id: 'limits',
        h2: 'What are the limits of Northbeam?',
        content: `The limits below come from how Northbeam describes its own product, not from a test account.`,
        list: [
          'Cost: the lowest published starting rate is $1,500 a month, and the final price scales with pageviews.',
          'Commitment: Professional and Enterprise are annual terms, per Northbeam\'s FAQ.',
          'Shopify focus at entry level: Starter is described for Shopify brands; any ecommerce platform is listed from Professional.',
          'Modeled data: attribution is an estimate. It needs a top-down check like MER to stay honest.',
          'Team change: platform numbers and Northbeam numbers will differ, so buyers and founders need to agree which number drives decisions.'
        ]
      },
      {
        id: 'dtc-workflow',
        h2: 'How does Northbeam fit a DTC ad workflow?',
        content: `In a healthy setup, each layer has one job. The ad platforms use pixel and Conversions API data to find buyers. The attribution tool helps decide where the next dollar goes between channels and creatives. MER and new-customer CAC tell the founder whether the whole system is profitable.

As a Meta ads agency and DTC marketing agency, we report every account on Shopify revenue and blended MER first, then use platform or third-party attribution to choose between campaigns and creatives. If you are weighing a tool like Northbeam, a free Brand Growth Audit is a good place to check whether your tracking and spend level justify it yet.`
      }
    ],
    faqs: [
      {
        question: 'How much does Northbeam cost per month?',
        answer: `On 1 December 2026, Northbeam's pricing page listed Starter from $1,500 a month and Professional from $3,500 a month. Growth and Enterprise are custom quotes. Northbeam says your actual price depends on your data volume, measured in pageviews, so the quote can be higher than the starting rate. Check the pricing page for current figures.`
      },
      {
        question: 'Does Northbeam replace the Meta Conversions API?',
        answer: `No. The Conversions API sends purchase events from your server to Meta so its algorithm can optimize. Northbeam is a measurement layer on top. Its Apex feature sends Northbeam's own performance data to ad platforms, which Northbeam says goes deeper than a CAPI setup. You still want the pixel and Conversions API working correctly first.`
      },
      {
        question: 'Why does Northbeam ROAS not match Meta ROAS?',
        answer: `Meta counts conversions inside its own attribution window and credits its own ads. Northbeam builds an omnichannel model across several windows, so it splits credit differently. Northbeam states that its numbers will look different from Meta Ads Manager by design. Use blended MER from Shopify revenue to check which view tracks real growth.`
      },
      {
        question: 'Is Northbeam good for small Shopify stores?',
        answer: `Usually not yet. The entry Starter plan is aimed at brands spending less than $1.5M a year on ads and starts at $1,500 a month. A small store on one or two channels can learn most of what it needs from clean tracking, blended ROAS and MER, then revisit attribution software once spend and channel count grow.`
      },
      {
        question: 'Does Northbeam have a contract?',
        answer: `Northbeam's FAQ says Starter is month-to-month, usage-based pricing for Shopify brands in the early growth stage. Professional and Enterprise are annual terms with annual or semi-annual billing. Confirm the terms in your own quote, because Northbeam also says it can build custom structures and a la carte packages.`
      },
      {
        question: 'What is the difference between Northbeam MTA and MMM+?',
        answer: `Multi-touch attribution follows customer touchpoints, such as clicks and, with C+DV, verified views, and splits revenue across them. MMM+ is media mix modeling: it looks at spend and revenue over time to estimate what each channel contributes, including retail and other sales that clicks cannot track. Northbeam sells MMM+ as an option on Enterprise.`
      },
      {
        question: 'What should I track before buying an attribution tool?',
        answer: `Track MER, which is total revenue divided by total ad spend, plus new-customer CAC and contribution margin every week. Confirm your Meta pixel and Conversions API events match Shopify orders. Once those are stable, an attribution tool helps you split budget between channels and creatives instead of guessing whether the whole system works.`
      }
    ],
    related: ['/dropshipping', '/glossary/ecommerce-kpis', '/glossary/attribution', '/glossary/attribution', '/tools/mer-calculator', '/glossary/attribution', '/meta-ads-agency', '/for/dropshipping'],
    cta: {
      heading: 'Not sure your ad numbers add up?',
      text: 'Book a free Brand Growth Audit. We check your pixel, Conversions API and blended MER, and tell you whether an attribution tool is worth paying for yet.'
    }
  },

  // 2. AutoDS pricing
  {
    path: '/compare/autods-pricing',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-29',
    primaryKeyword: 'autods pricing',
    secondaryKeywords: ['autods plans', 'autods cost', 'autods free trial', 'autods add-ons', 'is autods worth it', 'autods alternatives'],
    titleTag: 'AutoDS Pricing: Plans, Add-ons and Trial | Brand Scaling',
    metaDescription: 'AutoDS pricing as published today: monthly and annual plan prices, product limits, add-ons and trial, plus who each plan suits and what it leaves out.',
    h1: 'AutoDS Pricing: Plans, Add-ons and What You Actually Pay',
    eyebrow: 'AutoDS pricing',
    quickAnswer: {
      question: 'How much does AutoDS cost?',
      answer: `On 1 December 2026, AutoDS listed Import at $26.90, Starter at $39.90 and Advanced at $66.90 a month on monthly billing, or $19.90, $29.90 and $49.90 a month billed annually. Enterprise is custom. Plans are set by product count, and add-ons such as auto ordering cost extra.`
    },
    intro: `Brand Scaling has not tested AutoDS first-hand for this review; it is based on AutoDS's own website and public documentation as of 1 December 2026.

AutoDS is a dropshipping automation platform: it imports products from suppliers into your store, keeps prices and stock in sync, and can place orders for you. Its pricing looks simple at first, but the plan you need depends on how many products you list, and several useful features are paid add-ons. This page sets out every plan and add-on price published on autods.com when we checked on 1 December 2026, explains which plan fits which store, and shows how AutoDS compares with other dropshipping tools. Prices change often, including during sales, so confirm on the AutoDS pricing page before you subscribe.`,
    sections: [
      {
        id: 'autods-plans',
        h2: 'What are the AutoDS plans and prices?',
        content: `AutoDS sorts its plans by how many products you can list. The annual toggle is labelled "25% off". These are the figures shown on the pricing page on 1 December 2026, in US dollars.`,
        table: {
          headers: ['Plan', 'Product limit', 'Monthly billing', 'Annual billing (per month)', 'Variations', 'Adds over the plan below'],
          rows: [
            ['Import', 'Up to 200 products', '$26.90', '$19.90 (save $84 a year)', '200', 'Store generation, 800M+ products catalog, product and order management, business analytics'],
            ['Starter (marked most popular)', '201 to 500 products', '$39.90', '$29.90 (save $120 a year)', '500', 'Custom sourcing, bulk importer, title and description optimization, automatic tracking updates'],
            ['Advanced', '501 to 1,000 products', '$66.90', '$49.90 (save $204 a year)', '1,000', 'Manage up to 3 stores, VIP support'],
            ['Enterprise', '1,000+ products', 'Custom', 'Custom, billed annually', '2,000+', 'Everything in Advanced']
          ]
        },
        sources: [
          { href: 'https://www.autods.com/pricing/', text: 'AutoDS: Pricing page (monthly and annual views)' }
        ]
      },
      {
        id: 'autods-add-ons',
        h2: 'Which AutoDS features cost extra?',
        content: `Several features many sellers expect in the base plan are sold as monthly add-ons. AutoDS's pricing FAQ also says extra Finder or auto order credits can be bought at any time at an additional charge. These were the listed add-on prices on 1 December 2026.`,
        table: {
          headers: ['Add-on', 'Listed price', 'What AutoDS says it includes'],
          rows: [
            ['Auto ordering system', '$9.90 a month', 'Automatic order fulfillment, automatic tracking number updates, 3 automatic messages to buyers'],
            ['VA Access', '$14.97 a month', 'Unlimited virtual assistant access with control of store access and privileges'],
            ['Product finding hub', '$14.97 a month', 'Verified winning products, stores selling the same product, target audiences, TikTok ads spy tool'],
            ['Mentor', '$39.97 a month', 'Help with dropshipping questions, tickets 24/7, guidance on building stores']
          ]
        },
        subsections: [
          {
            h3: 'Working out your real monthly cost',
            content: `Add up the plan and the add-ons you will actually use.`,
            list: [
              '1. Count the products you plan to list in the next six months, including variants, and pick the plan whose limit covers it.',
              '2. Decide whether you need automatic ordering. If yes, add the auto ordering system.',
              '3. Add VA Access only if someone else will work in the account.',
              '4. Skip the product finding hub if you already pay for a research tool.',
              '5. Compare the monthly total with the annual price, and only lock in a year once a product is selling.'
            ]
          }
        ],
        sources: [
          { href: 'https://www.autods.com/pricing/', text: 'AutoDS: Pricing page, add-ons and FAQ' }
        ]
      },
      {
        id: 'autods-trial',
        h2: 'Does AutoDS have a free trial?',
        content: `Not a free one in the strict sense. On 1 December 2026, the pricing page headline offered a 3-day trial for $0.99, and the plan buttons read "Start now for $1", with "cancel any time". Treat the trial as a short window: three days is enough to connect a store and import a few products, not enough to judge whether a product will sell. Set a reminder to cancel or continue before it ends.`,
        sources: [
          { href: 'https://www.autods.com/pricing/', text: 'AutoDS: Pricing page trial offer' }
        ]
      },
      {
        id: 'what-autods-does',
        h2: 'What does AutoDS do beyond importing products?',
        content: `The AutoDS site lists a wide feature set. On 1 December 2026, its feature menu included product finding, ads spy tools, an AI store builder, an AI video ad generator, print on demand, a products importer, automatic orders, automatic price optimization, Fulfilled by AutoDS, inventory management, a product title and description generator and TikTok Shop analytics.

It also lists the channels it connects to: eBay, Shopify, Facebook Marketplace, Wix, WooCommerce, Amazon, Etsy and TikTok Shop. That spread is useful for sellers who run more than one marketplace. For a single Shopify store, the core value is the sync: price and stock changes from suppliers reach your listings without manual edits.`,
        sources: [
          { href: 'https://www.autods.com/pricing/', text: 'AutoDS: Site navigation, features and supported channels' }
        ]
      },
      {
        id: 'who-autods-suits',
        h2: 'Which AutoDS plan is right for you?',
        content: `Import suits a new store testing a small catalog on one channel. Starter is the plan most sellers will grow into, because bulk importing and automatic tracking updates save real hours once orders arrive each day. Advanced makes sense when you run up to three stores or need more than 500 products. Enterprise is for large catalogs above 1,000 products.

Be honest about the catalog you need. Many stores that grow through paid ads sell a handful of products well rather than hundreds poorly. If your plan is to find one winner and build a brand around it, a lower tier plus strong creative usually beats a bigger catalog. Our dropshipping page covers that path.`
      },
      {
        id: 'limits-alternatives',
        h2: 'What are the limits of AutoDS, and what are the alternatives?',
        content: `AutoDS handles operations. It does not make your ads, landing pages or offer work. Its limits, based on its own pricing page: features like auto ordering and the product finding hub cost extra, the plan you need rises with product count, and the annual discount requires paying for a year up front.

Here is how it compares with Zendrop, another dropshipping platform, on figures each company published on 1 December 2026.`,
        table: {
          headers: ['', 'AutoDS', 'Zendrop'],
          rows: [
            ['Entry price, monthly billing', 'Import, $26.90 a month', 'Free plan, $0 a month'],
            ['Mid plan, monthly billing', 'Starter, $39.90 a month', 'Pro, $49 a month'],
            ['Higher plan, monthly billing', 'Advanced, $66.90 a month', 'Plus, $79 a month'],
            ['How plans are split', 'By number of products listed', 'By feature access'],
            ['Trial', '3-day trial for $0.99', 'Free plan listed']
          ]
        },
        sources: [
          { href: 'https://www.zendrop.com/pricing', text: 'Zendrop: Pricing page (monthly view)' }
        ]
      },
      {
        id: 'dtc-fit',
        h2: 'How does AutoDS fit a store that runs paid ads?',
        content: `Automation tools save time, but profit in dropshipping comes from margin and ad efficiency. Before you scale spend, check that the product price covers supplier cost, shipping, fees, refunds and your target cost per purchase. Then track blended ROAS and MER, not only the ROAS Meta reports.

When a product starts to sell steadily, many brands move from pure dropshipping toward their own branding, packaging and creative. That is the point where a Meta ads agency or DTC marketing agency adds more than another tool. A free Brand Growth Audit will tell you whether your store is ready to scale.`
      }
    ],
    faqs: [
      {
        question: 'How much is AutoDS per month?',
        answer: `On 1 December 2026, AutoDS listed Import at $26.90, Starter at $39.90 and Advanced at $66.90 a month on monthly billing. Billed annually, the same plans showed $19.90, $29.90 and $49.90 a month. Enterprise is a custom price. Add-ons such as the auto ordering system cost extra. Check the AutoDS pricing page for current prices.`
      },
      {
        question: 'Is AutoDS free to use?',
        answer: `No free plan was listed on the AutoDS pricing page on 1 December 2026. The page offered a 3-day trial for $0.99, with plan buttons reading "Start now for $1", and said you can cancel any time. After the trial, a paid plan applies. AutoDS also publishes some free standalone tools, such as calculators, on its site.`
      },
      // 21 Dec 2026: Search Console shows "do i need to subscribe to autods to use it", "autods trial period"
      // and "autods discount code" for this page. Answers reuse facts already checked on 1 December 2026.
      {
        question: 'Do I need to subscribe to AutoDS to use it?',
        answer: `Yes, for the platform itself. No free plan was listed on the AutoDS pricing page on 1 December 2026, so importing products, syncing stock and prices and placing orders all need a subscription. You start with the 3-day trial for $0.99, then pay for a plan, from $26.90 a month on monthly billing or $19.90 a month billed annually.`
      },
      {
        question: 'How long is the AutoDS trial period?',
        answer: `Three days. On 1 December 2026, the AutoDS pricing page offered a 3-day trial for $0.99 and said you can cancel any time. A paid plan applies after the trial, so set a reminder before the third day if you do not plan to continue.`
      },
      {
        question: 'Is there an AutoDS discount code?',
        answer: `We do not publish discount codes. The saving shown on the AutoDS pricing page itself on 1 December 2026 was the annual billing toggle, labelled 25% off, which showed $84, $120 and $204 a year off Import, Starter and Advanced. We re-read the page on 29 December 2026: the 25% off annual toggle, the 3-day trial for $0.99 and the add-on prices ($9.90 a month for auto ordering, $14.97 a month each for VA Access and the Product finding hub) were unchanged, and no coupon code was shown. AutoDS also runs sales, so check its pricing page for the current offer.`
      },
      {
        question: 'Is the AutoDS annual plan worth it?',
        answer: `Only once you know you will keep using it. The annual toggle is labelled 25% off, and the page showed savings of $84, $120 and $204 a year on Import, Starter and Advanced. That is a real saving, but paying a year up front before a product sells ties up cash you may need for ad testing.`
      },
      {
        question: 'Does AutoDS place orders automatically?',
        answer: `Yes, through the auto ordering system add-on, listed at $9.90 a month on 1 December 2026. AutoDS says it fulfills orders automatically, updates tracking numbers and sends three automatic messages to buyers. The Starter plan also lists automatic tracking updates. Extra auto order credits are sold separately, according to the AutoDS pricing FAQ.`
      },
      {
        question: 'Which AutoDS plan should a beginner choose?',
        answer: `Most beginners can start on Import, which covers up to 200 products, and move up when they need bulk importing or automatic tracking updates on Starter. The plan limit is about product count, so a store testing a few products at a time rarely needs Advanced. Spend the difference on testing ads and creative instead.`
      },
      {
        question: 'What is the difference between AutoDS and Zendrop pricing?',
        answer: `AutoDS splits plans by number of products listed, from $26.90 a month on monthly billing. Zendrop splits plans by features and listed a free plan, Pro at $49 a month and Plus at $79 a month on 1 December 2026. Compare the features you need on each pricing page, not just the headline price.`
      }
    ],
    related: ['/dropshipping', '/for/dropshipping', '/blog/how-to-find-winning-products', '/compare/zendrop-review', '/tools/mer-calculator', '/glossary/attribution', '/blog/facebook-ads-for-dropshipping', '/compare/shophunter-review'],
    cta: {
      heading: 'Found a product that sells?',
      text: 'Book a free Brand Growth Audit. We review your margins, ads and store and show you what it takes to turn a dropshipping winner into a brand.'
    }
  },

  // 3. ShopHunter review
  {
    path: '/compare/shophunter-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-01',
    primaryKeyword: 'shophunter',
    secondaryKeywords: ['shophunter review', 'shophunter pricing', 'shopify store sales tracker', 'shopify competitor revenue', 'shophunter alternatives'],
    titleTag: 'ShopHunter Review: Features, Limits | Brand Scaling',
    metaDescription: 'ShopHunter review: how it estimates Shopify store sales, what features its site lists, who it suits, its limits and how it compares with Koala Inspector.',
    h1: 'ShopHunter Review: Shopify Sales Tracking for Product Research',
    eyebrow: 'ShopHunter review',
    quickAnswer: {
      question: 'What is ShopHunter?',
      answer: `ShopHunter is a product research tool that estimates sales, revenue and ad activity for Shopify stores. You enter a store URL to see its estimated best sellers, revenue and order volume, and you can browse Facebook ads. It suits dropshippers validating products before testing ads. Its estimates are modeled, not real store data.`
    },
    intro: `Brand Scaling has not tested ShopHunter first-hand for this review; it is based on ShopHunter's own website and public documentation as of 1 December 2026.

ShopHunter answers one question dropshippers ask all the time: how much is that store actually selling? It tracks Shopify stores and estimates their revenue and best-selling products from public signals. This page explains what ShopHunter says it does, how it works, who it suits, where its limits are and how it compares with Koala Inspector and Ecomhunt. We could not load ShopHunter's plan prices on 1 December 2026, because they sit inside its app, so this page quotes no prices. Check ShopHunter's site for current pricing before you sign up.`,
    sections: [
      {
        id: 'what-shophunter-does',
        h2: 'What does ShopHunter do?',
        content: `ShopHunter describes itself as an easy-to-use product exploration tool that gives sales, revenue and ad insights for any Shopify store. Its homepage, checked on 1 December 2026, groups features into three areas.`,
        table: {
          headers: ['Area', 'What ShopHunter says it offers'],
          rows: [
            ['Competitor analysis', 'View any Shopify store\'s best-selling products; see estimated revenue, order volume and average product pricing; spy on Facebook competitor ads; monitor several stores with alerts on new product trends'],
            ['Product discovery', 'Curated lists of top products by niche; filters for sales velocity, store size, price point and product age'],
            ['Real-time data', 'Hourly updates on product performance for tracked Shopify stores; historical sales trends to spot seasonality; tracking of product and price changes'],
            ['Ads (Pro)', 'A banner announced browsing millions of ads using product revenue metrics, only on ShopHunter Pro']
          ]
        },
        sources: [
          { href: 'https://www.shophunter.io/', text: 'ShopHunter: homepage, features and FAQ' }
        ]
      },
      {
        id: 'how-shophunter-works',
        h2: 'How does ShopHunter estimate a store\'s sales?',
        content: `According to its FAQ, ShopHunter analyzes Shopify stores using public data signals. When you enter a store URL, it uses traffic patterns, ad counts and conversion behavior to estimate how much the store makes each day, and it highlights which products drive the most sales.

That word "estimate" matters. ShopHunter does not have access to another store's Shopify admin. Its figures are a model, useful for comparing stores and spotting direction, less useful as exact revenue. Treat a store showing strong estimated sales as a lead to investigate, not proof.`,
        sources: [
          { href: 'https://www.shophunter.io/', text: 'ShopHunter FAQ: How does Shophunter work?' }
        ]
      },
      {
        id: 'validation-process',
        h2: 'How do you use ShopHunter to validate a product?',
        content: `ShopHunter's own FAQ suggests layering several signals before you spend on ads. We have written its advice as a process, with the thresholds ShopHunter itself suggests.`,
        list: [
          '1. Sales concentration: look for a product making up 50% or more of a store\'s estimated revenue.',
          '2. Ad saturation: filter for products with 8 or more active ads launched in the last 2 to 3 weeks, which ShopHunter reads as a recent push.',
          '3. Revenue velocity: look for stores with steady or rising daily revenue of about $5K to $10K a day.',
          '4. Ad duplication: a spike in duplicate creatives often means an advertiser found a winning angle.',
          '5. Then check the basics yourself: margin after shipping and fees, supplier reliability, and whether you can make better creative than the store you found.'
        ],
        sources: [
          { href: 'https://www.shophunter.io/', text: 'ShopHunter FAQ: How can I validate a product\'s performance before running ads?' }
        ]
      },
      {
        id: 'pricing',
        h2: 'How much does ShopHunter cost?',
        content: `We could not read ShopHunter's prices on 1 December 2026. The marketing site links to sign-up and a free demo, and its plans sit on the app subdomain, which did not load for us. The homepage does mention a Pro tier with an ads feature, and its FAQ says cancelling is fully self-service with no need to contact support.

Because we will not quote a number we have not read, check ShopHunter's sign-up page for current plan prices, what each tier includes, and whether a trial is offered.`,
        sources: [
          { href: 'https://www.shophunter.io/', text: 'ShopHunter FAQ: Can I use Shophunter without a subscription?' }
        ]
      },
      {
        id: 'who-shophunter-suits',
        h2: 'Who is ShopHunter for?',
        content: `ShopHunter suits Shopify dropshippers and small brands that research products by studying other stores. It fits a workflow where you spot a product on TikTok or in a Facebook ad, then check the store behind it. A testimonial on its site describes exactly that.

It suits established brands less. If you already have a product that sells, competitor revenue estimates matter less than your own data: conversion rate, average order value, new-customer CAC and MER. At that stage your growth comes from creative testing and the store, which is the work of a Meta ads agency or ecommerce CRO agency, not a research tool.`
      },
      {
        id: 'limits-alternatives',
        h2: 'What are ShopHunter\'s limits, and what are the alternatives?',
        content: `ShopHunter's main limit is the one every store-tracking tool shares: revenue figures are estimates built from public signals. It is also focused on Shopify stores, so it will not tell you much about Amazon or TikTok Shop sellers. And with prices not visible on its marketing site, you cannot compare cost before signing up.

Here is how it compares with two other research tools, using only what each published on 1 December 2026.`,
        table: {
          headers: ['', 'ShopHunter', 'Koala Inspector', 'Ecomhunt'],
          rows: [
            ['Main format', 'Web app, enter a store URL', 'Free Chrome extension, click on any Shopify store', 'Web app with curated product lists'],
            ['Core data', 'Estimated store revenue, orders, best sellers, Facebook ads', 'Best sellers, theme, apps, traffic estimates, ad campaigns', 'Daily curated products with profit, engagement, ads, targeting and AliExpress data'],
            ['Store tracking', 'Monitor stores, hourly updates, alerts', 'Track up to 50 shops on Premium', 'Product tracker sessions by plan'],
            ['Published price', 'Not readable on 1 December 2026', 'Free plan; Premium $22 a month', 'From $29 a month monthly, or $279 a year on Basic']
          ]
        },
        sources: [
          { href: 'https://koala-apps.io/pricing', text: 'Koala Inspector: Pricing page' },
          { href: 'https://ecomhunt.com/pricing', text: 'Ecomhunt: Pricing page' }
        ]
      },
      {
        id: 'dtc-fit',
        h2: 'How does ShopHunter fit into a DTC ad workflow?',
        content: `Use a research tool at the start, then let your own numbers take over. ShopHunter can shortlist products and show which competitors are pushing ads right now. Once you launch, decisions should move to your own blended ROAS, MER and contribution margin. If a product works, the edge comes from better creative, a stronger offer and a store that converts, not from a tool everyone else can also use.`
      }
    ],
    faqs: [
      {
        question: 'Is ShopHunter accurate?',
        answer: `ShopHunter says it estimates store revenue from public signals such as traffic patterns, ad counts and conversion behavior. It does not read the store's own Shopify data, so figures are modeled estimates. Use them to compare stores and spot trends, and confirm a product with your own small ad test before you commit real budget.`
      },
      {
        question: 'How much does ShopHunter cost?',
        answer: `We could not read ShopHunter's plan prices on 1 December 2026, because they sit inside its app rather than on the marketing site. The homepage mentions a Pro tier and says cancelling is self-service. Check ShopHunter's sign-up page for current prices and what each plan includes before you subscribe.`
      },
      {
        question: 'Can ShopHunter show Facebook ads?',
        answer: `Yes, according to its website. ShopHunter says you can spy on Facebook competitor ads, and its FAQ describes an Adspy search with filters such as active ad count and launch date. A banner on 1 December 2026 also announced browsing millions of ads by product revenue metrics on ShopHunter Pro.`
      },
      {
        question: 'Is ShopHunter better than Koala Inspector?',
        answer: `They work differently. ShopHunter is a web app focused on estimated revenue, best sellers and store tracking with hourly updates. Koala Inspector is a Chrome extension that shows best sellers, theme, apps, traffic and ads when you open any Shopify store, with a free plan. Many dropshippers use a quick extension for browsing and a tracker for deeper checks.`
      },
      {
        question: 'What does ShopHunter consider a product worth testing?',
        answer: `Its FAQ says a product is worth testing when it shows early traction: recent ad launches, strong engagement and sales concentration, meaning 50% or more of a store's revenue. It adds that ideal products solve a clear problem, are not overly saturated and come from stores doing about $5K to $10K a day.`
      },
      {
        question: 'Do established brands need ShopHunter?',
        answer: `Usually not as a daily tool. Once a brand has products that sell, its own data on conversion rate, CAC and MER is far more useful than estimates of competitors' revenue. A tracker can still help with occasional competitor checks or new product launches, but growth comes mainly from creative testing and store conversion.`
      }
    ],
    related: ['/dropshipping', '/for/dropshipping', '/blog/how-to-find-winning-products', '/compare/koala-inspector-review', '/compare/ecomhunt-review', '/tools/mer-calculator', '/glossary/attribution', '/compare/autods-pricing'],
    cta: {
      heading: 'Found a product, now need it to sell?',
      text: 'Book a free Brand Growth Audit. We review your product, ads and store and show you what to fix before you scale spend.'
    }
  },

  // 4. Koala Inspector review
  {
    path: '/compare/koala-inspector-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-30',
    primaryKeyword: 'koala inspector',
    secondaryKeywords: ['koala inspector review', 'koala inspector pricing', 'koala inspector free', 'shopify spy chrome extension', 'koala inspector tokens'],
    titleTag: 'Koala Inspector Review: Pricing and Tokens | Brand Scaling',
    metaDescription: 'Koala Inspector review: what the Shopify spy extension shows, its free and Premium plans, how tokens work, its limits and the main alternatives.',
    h1: 'Koala Inspector Review: The Shopify Spy Extension Explained',
    eyebrow: 'Koala Inspector review',
    quickAnswer: {
      question: 'What is Koala Inspector and is it free?',
      answer: `Koala Inspector is a Chrome extension that shows a Shopify store's best sellers, theme, installed apps, traffic estimates and ad campaigns. It has a free plan with 15 tokens a month. Premium was listed at $22 a month on 1 December 2026, with 220 monthly tokens and tracking for up to 50 shops.`
    },
    intro: `Brand Scaling has not tested Koala Inspector first-hand for this review; it is based on Koala Inspector's own website and public documentation as of 1 December 2026.

Koala Inspector is one of the most common tools in a dropshipper's browser. You open a Shopify store, click the Koala icon, and see what the store sells and how it is built. This page explains what the extension shows, how its free plan, Premium plan and token system work, who it suits, and its limits. All facts come from koala-apps.io, checked on 1 December 2026. We could not reach its Chrome Web Store listing that day, so nothing here is taken from that page. Prices change, so confirm them on Koala's pricing page.`,
    sections: [
      {
        id: 'what-koala-does',
        h2: 'What does Koala Inspector show you?',
        content: `Koala Apps describes Koala Inspector as a free Chrome extension for Shopify competitive research. It says the extension is used by 250,000+ merchants. On any Shopify store, it lists these features:`,
        list: [
          'Best-seller identification: a store\'s top products ranked by estimated sales volume.',
          'Theme detection: which Shopify theme a store runs, including paid themes.',
          'Installed app discovery: the apps a competitor uses, such as reviews, upsell and loyalty tools.',
          'Traffic and ad tracking: traffic estimates, plus the Facebook and Google ad campaigns behind a store.',
          'Find Suppliers: matches a product with suppliers such as AliExpress, Alibaba, CJ Dropshipping and Amazon, with delivered cost, delivery time and estimated profit per unit.',
          'Data export: product data to CSV or Excel.',
          'Shop tracking alerts: notifications when a watched store adds new products.'
        ],
        sources: [
          { href: 'https://koala-apps.io/', text: 'Koala Apps: homepage, features and FAQ' }
        ]
      },
      {
        id: 'koala-pricing',
        h2: 'How much does Koala Inspector cost?',
        content: `Koala Inspector has a free plan and one paid plan, plus optional token packs. These are the prices on Koala's pricing page, re-read on 23 December 2026. Free and Premium are unchanged since 1 December 2026; the 100 token pack is now $15.99, up from $11.99.`,
        table: {
          headers: ['Plan or pack', 'Price', 'What it includes'],
          rows: [
            ['Free', '$0 a month', 'Shop structure, product statistics, newest products and best sellers, CSV export, 15 tokens a month'],
            ['Premium', '$22 a month (regular price)', 'Everything in Free, 220 renewing monthly tokens, track up to 50 shops, priority support'],
            ['10 token pack', '$3.99 one-time', 'Pack tokens never expire and stack on top of the monthly allowance'],
            ['25 token pack', '$6.99 one-time', 'As above'],
            ['100 token pack', '$15.99 one-time ($0.16 a token)', 'As above; for heavy research months']
          ]
        },
        subsections: [
          {
            h3: 'Cancelling and price changes',
            content: `Koala's pricing FAQ says Premium is month-to-month and can be cancelled at any time from your account. It also says existing paid subscribers keep their current price for as long as the subscription stays active.`
          }
        ],
        sources: [
          { href: 'https://koala-apps.io/pricing', text: 'Koala Inspector: Pricing page and pricing FAQ' }
        ]
      },
      {
        id: 'how-tokens-work',
        h2: 'How do Koala Inspector tokens work?',
        content: `Tokens are how Koala meters the deeper features. Its pricing FAQ says these features are always free, with no tokens needed: shop structure, app detection, theme detection, product browsing, best sellers, favorites and inspection history. The token-gated actions, as listed on 1 December 2026, cost:`,
        table: {
          headers: ['Action', 'Token cost'],
          rows: [
            ['Traffic analysis', '3 tokens'],
            ['Ad campaigns', '2 tokens'],
            ['Find Suppliers', '2 tokens'],
            ['Product trends', '2 tokens'],
            ['CSV export', '1 token'],
            ['AI shop chat', '1 token'],
            ['Shop tracking', '15 tokens per shop per month']
          ]
        },
        subsections: [
          {
            h3: 'Estimating your monthly token use',
            content: `A quick way to see whether Free is enough.`,
            list: [
              '1. Count the stores you study in a typical month.',
              '2. Multiply by the actions you run on each, for example traffic (3) plus ads (2) is 5 tokens a store.',
              '3. Add 15 tokens for each store you want to track all month.',
              '4. If the total is above 15, Free will run out; compare Premium\'s 220 tokens with buying token packs.',
              '5. Review after a month and drop to Free if you used little.'
            ]
          }
        ],
        sources: [
          { href: 'https://koala-apps.io/pricing', text: 'Koala Inspector pricing FAQ: What are tokens? Which features are free?' }
        ]
      },
      {
        id: 'who-koala-suits',
        h2: 'Who is Koala Inspector for?',
        content: `Koala Inspector suits anyone who browses competitor Shopify stores and wants quick answers: dropshippers looking for products, new store owners choosing a theme and apps, and marketers sizing up a category. The free plan alone covers best sellers, themes and apps, which is enough for many people.

It is also useful for established brands in a narrower way. Seeing which reviews, upsell or subscription apps a competitor uses can inform your own store tests. Turning those ideas into conversion gains is the work of a Shopify agency or ecommerce CRO agency, with tests run on your own traffic.`
      },
      {
        id: 'limits-alternatives',
        h2: 'What are Koala Inspector\'s limits, and what are the alternatives?',
        content: `Koala's own site says it covers only the Shopify ecosystem. That is a strength for Shopify research and a limit if you also study Amazon or TikTok Shop sellers. Best sellers are ranked by estimated sales volume, so they are estimates, not store data. And the deeper features, traffic and ads, use tokens, so heavy research on the free plan runs out quickly.

The table compares Koala with two other research tools on facts each published on 1 December 2026.`,
        table: {
          headers: ['', 'Koala Inspector', 'ShopHunter', 'Ecomhunt'],
          rows: [
            ['Format', 'Chrome extension', 'Web app, enter a store URL', 'Web app with curated product lists'],
            ['Free option', 'Free plan, 15 tokens a month', 'Free demo listed; plan prices not readable', 'Free trial button on homepage'],
            ['Paid entry price', 'Premium $22 a month', 'Not readable on 1 December 2026', 'Basic $29 a month monthly'],
            ['Store tracking', 'Up to 50 shops on Premium', 'Monitor stores with hourly updates', 'Product tracker sessions by plan'],
            ['Platform focus', 'Shopify stores only', 'Shopify stores', 'Products, with AliExpress data']
          ]
        },
        sources: [
          { href: 'https://www.shophunter.io/', text: 'ShopHunter: homepage' },
          { href: 'https://ecomhunt.com/pricing', text: 'Ecomhunt: Pricing page' }
        ]
      },
      {
        id: 'dtc-fit',
        h2: 'How does Koala Inspector fit a DTC ad workflow?',
        content: `Koala is a research input, not a growth engine. Use it to see what competitors sell and run, then test your own angle with ads. Once a product is live, judge it by your own numbers: blended ROAS, MER and contribution margin. The stores you inspect can show you what works for them, but your margin, creative and offer decide whether it works for you.`
      }
    ],
    faqs: [
      {
        question: 'How much does Koala Inspector cost per month?',
        answer: `Koala Inspector costs $0 a month on the Free plan and $22 a month on Premium, as listed on Koala's pricing page on 23 December 2026. Free includes 15 tokens a month. Premium includes 220 renewing monthly tokens, tracking for up to 50 shops and priority support. There is no annual plan on the pricing page. We re-read the page on 30 December 2026: Premium was still $22 a month and the token packs were still $3.99 for 10, $6.99 for 25 and $15.99 for 100.`
      },
      {
        question: 'How much are Koala Inspector token packs?',
        answer: `On 23 December 2026 Koala listed three one-time packs: 10 tokens for $3.99 ($0.40 a token), 25 tokens for $6.99 ($0.28 a token) and 100 tokens for $15.99 ($0.16 a token). Pack tokens never expire and stack on top of the monthly allowance. Premium works out cheaper per token, at $22 for 220 tokens, or $0.10 each.`
      },
      {
        question: 'Is Koala Inspector free?',
        answer: `Yes, there is a free plan that Koala says never expires. It covers shop structure, app and theme detection, product browsing, best sellers and CSV export, with 15 tokens a month for deeper features such as traffic and ads. Premium was listed at $22 a month on 1 December 2026, with 220 tokens a month.`
      },
      {
        question: 'What are Koala Inspector tokens used for?',
        answer: `Tokens unlock deeper actions. On 1 December 2026, Koala's pricing FAQ listed traffic analysis at 3 tokens, ad campaigns, Find Suppliers and product trends at 2 tokens each, CSV exports and AI shop chat at 1 token each, and shop tracking at 15 tokens per shop per month. Basic store details need no tokens.`
      },
      {
        question: 'Is Koala Inspector accurate?',
        answer: `Theme and app detection read what is on the store, so they are generally direct. Best sellers are ranked by estimated sales volume, and traffic figures are estimates, so treat them as signals rather than exact data. Confirm any product idea with your own margin check and a small ad test before you scale spend.`
      },
      {
        question: 'Does Koala Inspector work on non-Shopify stores?',
        answer: `Koala Apps says it covers only the Shopify ecosystem and was built for Shopify stores from the start. It presents that as a reason its data is more specific. If you also research stores on other platforms, or sellers on Amazon or TikTok Shop, you will need a different tool for those.`
      },
      {
        question: 'Can I cancel Koala Inspector Premium?',
        answer: `Yes. Koala's pricing FAQ says Premium is month-to-month and you can cancel at any time from your account. It also says paid subscribers are grandfathered at their current price while the subscription stays active. Token packs are one-time purchases, and Koala says pack tokens never expire.`
      },
      {
        question: 'Can Koala Inspector find suppliers?',
        answer: `Yes, according to its site. You right-click a product on a Shopify store or click Find Suppliers in the extension, and it lists suppliers such as AliExpress, Alibaba, CJ Dropshipping and Amazon, with delivered cost, delivery time and estimated profit per unit. Each search costs 2 tokens.`
      },
      {
        question: 'What is the best alternative to Koala Inspector?',
        answer: `It depends on the job. For revenue estimates and store tracking with hourly updates, ShopHunter is a web-based option. For daily curated product lists with AliExpress data, Ecomhunt is another. Our reviews of both use only facts each company published on 1 December 2026, so you can compare features and price.`
      }
    ],
    related: ['/dropshipping', '/for/dropshipping', '/blog/how-to-find-winning-products', '/compare/shophunter-review', '/compare/ecomhunt-review', '/glossary/attribution', '/tools/mer-calculator', '/shopify-agency'],
    cta: {
      heading: 'Seen what competitors do? Now beat them.',
      text: 'Book a free Brand Growth Audit. We compare your store and ads with your category and show you where the quickest gains are.'
    }
  },

  // 5. Ecomhunt review
  {
    path: '/compare/ecomhunt-review',
    kind: 'comparison',
    published: '2026-12-01',
    updated: '2026-12-30',
    primaryKeyword: 'ecomhunt',
    secondaryKeywords: ['ecomhunt review', 'ecomhunt pricing', 'ecomhunt winning products', 'ecomhunt alternatives', 'is ecomhunt worth it'],
    titleTag: 'Ecomhunt Review: Pricing, Plans and Fit | Brand Scaling',
    metaDescription: 'Ecomhunt review: how the curated product research tool works, its Basic, Pro and Suite prices as published today, its limits and the main alternatives.',
    h1: 'Ecomhunt Review: Curated Winning Products, Plans and Limits',
    eyebrow: 'Ecomhunt review',
    quickAnswer: {
      question: 'What is Ecomhunt and how much does it cost?',
      answer: `Ecomhunt is a product research tool that posts curated dropshipping products daily, each with profit, engagement, ad, targeting and AliExpress data. On 1 December 2026 it listed Basic at $29, Pro at $49 and Suite at $69 a month on monthly billing, with cheaper annual plans and a 30-day money-back guarantee.`
    },
    intro: `Brand Scaling has not tested Ecomhunt first-hand for this review; it is based on Ecomhunt's own website and public documentation as of 1 December 2026.

Ecomhunt takes a different approach from store trackers. Instead of asking you to enter a competitor's URL, it publishes a feed of products its team and tools pick each day, with the data you need to judge them attached. This page covers what Ecomhunt includes, every plan price it published on 1 December 2026, who it suits, its limits and how it compares with Koala Inspector and ShopHunter. Ecomhunt says it is a part of BLUEICON LTD. Prices change, so confirm them on its pricing page before you buy.`,
    sections: [
      {
        id: 'what-ecomhunt-does',
        h2: 'What does Ecomhunt do?',
        content: `Ecomhunt's homepage describes it as a curated hunting ground for new products, with AI-powered insights, market intelligence, supplier comparison and sales data. Each product card on 1 December 2026 listed data fields such as profit, analytics, engagement, links, Facebook ads, video, TikTok videos, targeting and AliExpress reviews. The homepage also lists Shopify explorer, online saturation, advice, free plus shipping, funnel and retail price.

Its feature menu names five tools:`,
        list: [
          'Ecomhunt Classic: the hand-picked product database, with saturation, targeting, related products, import to store and AliExpress reviews.',
          'AI Explorer (Adam): filtering and sorting with a product sales history graph.',
          'AliExpress Tracker: tracks chosen products.',
          'Live Trends: a set number of live trending products by plan.',
          'Feeling Lucky: random product spins with filters.'
        ],
        sources: [
          { href: 'https://ecomhunt.com/', text: 'Ecomhunt: homepage and feature menu' }
        ]
      },
      {
        id: 'ecomhunt-pricing',
        h2: 'How much does Ecomhunt cost?',
        content: `Ecomhunt has three paid plans with monthly or yearly billing. On 1 December 2026, the monthly view showed Suite at $69 against a struck-through $89. All figures are as published that day.`,
        table: {
          headers: ['Plan', 'Monthly billing', 'Yearly billing', 'Live trending products', 'Tracker sessions', 'Key additions'],
          rows: [
            ['Basic', '$29 a month', '$279 a year ($23 a month)', '50', '10', '2 years of the winning products database, product data and analytics'],
            ['Pro (marked popular)', '$49 a month', '$468 a year ($39 a month)', '80', '100', 'All Ecomhunt features, 1-on-1 ecommerce consultant, Dropshipping Masterclass course (70 video lessons)'],
            ['Suite', '$69 a month', '$588 a year ($49 a month)', '120', '500', 'Unlimited AliExpress info and extended product analysis, full content library, 3ET course']
          ]
        },
        subsections: [
          {
            h3: 'Other limits by plan',
            content: `The comparison table on the pricing page also listed: alerts of 5, 10 and 50; a product sales history graph of 14, 30 and 60 days; trend and AliExpress stats of 30 days, 3 months and unlimited; and Feeling Lucky spins of 5 on Basic and unlimited on Pro and Suite.`
          },
          {
            h3: 'Guarantee and contract',
            content: `Ecomhunt's pricing FAQ says it offers a 30-day, 100% money-back guarantee, has no contracts, and lets you cancel at any time without fees. It also says the subscription price you paid when you joined will not change.`
          }
        ],
        sources: [
          { href: 'https://ecomhunt.com/pricing', text: 'Ecomhunt: Pricing page (monthly and yearly views) and FAQ' }
        ]
      },
      {
        id: 'how-to-use',
        h2: 'How do you use Ecomhunt to pick a product?',
        content: `A curated list saves time, but anyone else paying for Ecomhunt sees the same products. Use it as a starting list and do your own work on top.`,
        list: [
          '1. Shortlist products from the daily feed that fit a niche you understand.',
          '2. Check saturation and how many stores already run ads for each product.',
          '3. Work out margin: retail price minus product cost, shipping, payment fees and a realistic cost per purchase.',
          '4. Study the existing ads and find an angle or offer they are not using.',
          '5. Run a small test, then judge it on blended ROAS and MER, not on the data Ecomhunt showed.'
        ]
      },
      {
        id: 'who-ecomhunt-suits',
        h2: 'Who is Ecomhunt for?',
        content: `Ecomhunt suits beginners and early dropshippers who want product ideas served to them, with the data and ad examples in one place. The Pro and Suite plans add courses and a consultant, which points at the same audience. Its FAQ says it does not limit the number of stores or the platforms you sell on, and that products from Ecomhunt Classic can be imported to Shopify with one button.

It suits brands less. A brand with a proven product needs creative volume, conversion work and retention far more than new product ideas. That is where a DTC marketing agency or Meta ads agency fits.`,
        sources: [
          { href: 'https://ecomhunt.com/pricing', text: 'Ecomhunt pricing FAQ: platforms and import to store' }
        ]
      },
      {
        id: 'limits-alternatives',
        h2: 'What are Ecomhunt\'s limits, and what are the alternatives?',
        content: `The main limit is shared visibility: curated products reach every subscriber at the same time, so the best picks can saturate quickly. Product and sales data are tied to AliExpress and public signals, so they guide rather than prove. Lower plans also cap live products, tracker sessions and history.

Here is how Ecomhunt compares with two other research tools, using what each published on 1 December 2026.`,
        table: {
          headers: ['', 'Ecomhunt', 'Koala Inspector', 'ShopHunter'],
          rows: [
            ['How you find products', 'Daily curated product feed', 'Inspect any Shopify store you visit', 'Enter a store URL or browse curated niche lists'],
            ['Entry paid price', 'Basic $29 a month monthly', 'Premium $22 a month', 'Not readable on 1 December 2026'],
            ['Free option', 'Free trial button; 30-day money-back guarantee', 'Free plan, 15 tokens a month', 'Free demo listed'],
            ['Supplier data', 'AliExpress stats and reviews', 'Find Suppliers across AliExpress, Alibaba, CJ Dropshipping, Amazon', 'Not listed on homepage'],
            ['Extras', 'Courses and 1-on-1 consultant on Pro and Suite', 'Theme and app detection', 'Hourly updates on tracked stores']
          ]
        },
        sources: [
          { href: 'https://koala-apps.io/pricing', text: 'Koala Inspector: Pricing page' },
          { href: 'https://www.shophunter.io/', text: 'ShopHunter: homepage' }
        ]
      },
      {
        id: 'dtc-fit',
        h2: 'How does Ecomhunt fit a DTC ad workflow?',
        content: `Ecomhunt sits at the very start: idea generation. After that, the work is the same as any store. Build ads with a clear angle, send traffic to a page that converts, and watch blended ROAS and MER weekly. If a product holds up, consider moving from a generic listing to your own branding and creative, which is where most dropshipping stores that last make the jump.`
      }
    ],
    faqs: [
      {
        question: 'What plans does Ecomhunt have?',
        answer: `Ecomhunt has three paid plans: Basic, Pro and Suite. Basic covers 2 years of the winning products database with product data and analytics. Pro adds all Ecomhunt features, a 1-on-1 ecommerce consultant and the Dropshipping Masterclass course of 70 video lessons. Suite adds the highest limits, including tracking for 100 Shopify stores and 500 AliExpress products. Every plan carries the 30-day money-back guarantee.`
      },
      {
        question: 'How much does Ecomhunt cost per year?',
        answer: `On 23 December 2026 Ecomhunt's pricing page listed yearly billing at $279 for Basic, $468 for Pro and $588 for Suite, which works out to $23, $39 and $49 a month. Those are the same yearly prices it showed on 1 December 2026. The page labels the yearly saving as $69 on Basic, $120 on Pro and $240 on Suite against monthly billing.`
      },
      {
        question: 'How much is Ecomhunt per month?',
        answer: `On 1 December 2026, Ecomhunt listed Basic at $29, Pro at $49 and Suite at $69 a month on monthly billing. Yearly billing was $279, $468 and $588 a year, which Ecomhunt shows as $23, $39 and $49 a month. We re-read the pricing page on 30 December 2026: the yearly prices ($279, $468 and $588) and the 30 day money-back guarantee were unchanged. Check the Ecomhunt pricing page for current prices before you subscribe.`
      },
      {
        question: 'Does Ecomhunt have a free trial or refund?',
        answer: `The Ecomhunt homepage showed a "Start your Free Trial" button on 1 December 2026, and its pricing page offered a 30-day money-back guarantee. The FAQ says you can get your money back within 30 days for any reason. Check the trial terms on sign-up, because the length was not stated on the pages we read.`
      },
      {
        question: 'Is Ecomhunt worth it for beginners?',
        answer: `It can save a beginner time by putting product ideas, ad examples and AliExpress data in one feed, and Pro adds a course and a consultant. The trade-off is that every subscriber sees the same products. It is worth it if you use the list as a starting point and add your own angle and margin checks.`
      },
      {
        question: 'Can I import Ecomhunt products to Shopify?',
        answer: `Yes. Ecomhunt's FAQ says products found on Ecomhunt Classic can be imported to your Shopify store with an "Import to Shopify" button. It also says Ecomhunt does not limit the number of stores or which marketplace or platform you sell on. Check supplier terms and shipping times before you list anything.`
      },
      {
        question: 'Does Ecomhunt lock in my price?',
        answer: `Ecomhunt's pricing FAQ says the subscription price you paid when you joined will never change, although it also says it cannot know what the future holds for pricing. It also says there are no contracts and you can cancel at any time without fees or penalties. Updates and new features are included in each plan.`
      },
      {
        question: 'What is the difference between Ecomhunt and Koala Inspector?',
        answer: `Ecomhunt gives you a curated daily feed of products with data attached. Koala Inspector is a Chrome extension that analyzes any Shopify store you open, showing its best sellers, theme, apps, traffic and ads. Koala has a free plan and Premium at $22 a month; Ecomhunt's Basic plan starts at $29 a month on monthly billing.`
      }
    ],
    related: ['/dropshipping', '/for/dropshipping', '/blog/how-to-find-winning-products', '/compare/koala-inspector-review', '/compare/shophunter-review', '/compare/autods-pricing', '/glossary/attribution', '/tools/mer-calculator'],
    cta: {
      heading: 'Ready to turn a product into a brand?',
      text: 'Book a free Brand Growth Audit. We look at your product, margins, ads and store, and map out what scaling would take.'
    }
  }
];
