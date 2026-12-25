// Blog batch 16 (1 Dec 2026): ecommerce and Shopify guides from the 1 December 2026 keyword plan
// (pinterest ads, ecommerce analytics, ecommerce customer service, ecommerce packaging,
// free shopify themes, shopify dropshipping apps). Third-party facts come only from each company's
// own pages fetched on 1 December 2026, listed in SOURCES below. Plain text only, no em dashes.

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

const PB = 'Pinterest Business';
const PH = 'Pinterest Business Help Center';
const SH = 'Shopify Help Center';
const SAS = 'Shopify App Store';
const STS = 'Shopify Theme Store';

export const SOURCES = {
  'pinterest-ads': [
    { title: 'How to advertise on Pinterest', url: 'https://business.pinterest.com/advertise/', publisher: PB },
    { title: 'Select a campaign objective', url: 'https://help.pinterest.com/en/business/article/campaign-objectives', publisher: PH },
    { title: 'Create shopping ads', url: 'https://help.pinterest.com/en/business/article/shopping-ads', publisher: PH },
    { title: 'Get started with retail catalogs', url: 'https://help.pinterest.com/en/business/article/before-you-get-started-with-catalogs', publisher: PH },
    { title: 'Install the Pinterest tag', url: 'https://help.pinterest.com/en/business/article/install-the-pinterest-tag', publisher: PH },
    { title: 'Pinterest app listing', url: 'https://apps.shopify.com/pinterest', publisher: SAS }
  ],
  'ecommerce-analytics': [
    { title: 'Reports and analytics', url: 'https://help.shopify.com/en/manual/reports-and-analytics', publisher: SH },
    { title: 'Acquisition reports', url: 'https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/acquisition-reports', publisher: SH },
    { title: 'Default Shopify reports', url: 'https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behavior-reports', publisher: SH },
    { title: 'Analyzing the success of online marketing campaigns', url: 'https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/third-party-attribution', publisher: SH }
  ],
  'ecommerce-customer-service': [
    { title: 'Shopify Inbox app listing', url: 'https://apps.shopify.com/inbox', publisher: SAS },
    { title: 'Returns and exchanges', url: 'https://help.shopify.com/en/manual/fulfillment/managing-orders/returns', publisher: SH },
    { title: 'Self-serve returns and cancellations', url: 'https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns', publisher: SH }
  ],
  'ecommerce-packaging': [
    { title: 'Ecommerce packaging guide', url: 'https://www.shopify.com/blog/ecommerce-packaging', publisher: 'Shopify Blog' },
    { title: 'Self-serve returns and cancellations', url: 'https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns', publisher: SH }
  ],
  'free-shopify-themes': [
    { title: 'Free themes filter', url: 'https://themes.shopify.com/themes?price%5B%5D=free', publisher: STS },
    { title: 'Dawn theme listing', url: 'https://themes.shopify.com/themes/dawn/presets/dawn', publisher: STS },
    { title: 'Horizon theme listing', url: 'https://themes.shopify.com/themes/horizon/presets/horizon', publisher: STS },
    { title: 'Adding, previewing, and buying themes', url: 'https://help.shopify.com/en/manual/online-store/themes/adding-themes', publisher: SH }
  ],
  'shopify-dropshipping-apps': [
    { title: 'DSers listing', url: 'https://apps.shopify.com/dsers', publisher: SAS },
    { title: 'Zendrop listing', url: 'https://apps.shopify.com/zendrop', publisher: SAS },
    { title: 'AutoDS listing', url: 'https://apps.shopify.com/autods', publisher: SAS },
    { title: 'Spocket listing', url: 'https://apps.shopify.com/spocket', publisher: SAS },
    { title: 'Syncee listing', url: 'https://apps.shopify.com/syncee-1', publisher: SAS },
    { title: 'Printful listing', url: 'https://apps.shopify.com/printful', publisher: SAS },
    { title: 'Printify listing', url: 'https://apps.shopify.com/printify', publisher: SAS },
    { title: 'Shopify Collective listing', url: 'https://apps.shopify.com/collective', publisher: SAS },
    { title: 'Dropshipping apps category', url: 'https://apps.shopify.com/categories/finding-products-sourcing-options-dropshipping/all', publisher: SAS }
  ]
};

export default [
  // 1. Pinterest ads
  {
    slug: 'pinterest-ads',
    title: 'Pinterest Ads for Ecommerce: Objectives, Formats, Costs and Setup',
    titleTag: 'Pinterest Ads for Ecommerce Brands | Brand Scaling',
    metaDescription: 'Pinterest ads for ecommerce: campaign objectives, ad formats, how bidding and costs work, catalog and tag setup, and when Pinterest beats Meta.',
    primaryKeyword: 'pinterest ads',
    secondaryKeywords: ['how much do pinterest ads cost', 'pinterest ads for shopify', 'pinterest shopping ads', 'pinterest ads vs facebook ads', 'pinterest ad formats'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-25',
    readTime: '9 min read',
    category: 'Growth Channels',
    relatedLinks: [
      { href: '/ecommerce-ppc-agency', title: 'Ecommerce Advertising', text: 'Paid media across Meta, Google, TikTok and more.' },
      { href: '/meta-ads-agency', title: 'Meta Ads Agency for Ecommerce', text: 'The channel most brands compare Pinterest against.' },
      { href: '/tools/cpc-calculator', title: 'CPC Calculator', text: 'Work out cost per click from spend and clicks.' },
      { href: '/glossary/meta-ads-metrics', title: 'What Is CPM?', text: 'How cost per thousand impressions works.' },
      { href: '/blog/retargeting-for-dtc-brands', title: 'Retargeting for DTC Brands', text: 'How to bring back visitors who did not buy.' }
    ],
    author,
    directAnswer: 'Pinterest ads are paid Pins that reach people while they browse and search for ideas. You choose an objective (awareness, video completion, consideration, leads or sales), pick a format such as image, video, carousel or shopping ads, and set a budget and bid. Pinterest sets no fixed price; you control spend and bids.',
    definitionBox: {
      term: 'Pinterest ads',
      definition: 'Paid placements on Pinterest, bought through Pinterest Ads Manager, that show a brand\'s Pins to chosen audiences across the home feed, search and related Pins. Ecommerce brands mostly use them with a product catalog to run shopping ads.'
    },
    tableOfContents: [
      { id: 'how-they-work', text: 'How do Pinterest ads work?' },
      { id: 'objectives', text: 'Which Pinterest campaign objective should you choose?' },
      { id: 'formats', text: 'What Pinterest ad formats are there?' },
      { id: 'cost', text: 'How much do Pinterest ads cost?' },
      { id: 'setup', text: 'How to set up Pinterest ads for a Shopify store' },
      { id: 'vs-meta', text: 'Pinterest ads vs Meta ads: which should you run?' },
      { id: 'who-for', text: 'Who are Pinterest ads for?' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'how-they-work',
        h2: 'How do Pinterest ads work?',
        content: `Pinterest describes itself as a place where people come to find ideas to try and buy, and it pitches ads as useful because they fit that intent. In practice, a Pinterest ad is a Pin you pay to show to more people. It looks like a normal Pin in the feed and search results, with a small label, and it links to your site.

Pinterest says on its advertising page (checked on 1 December 2026) that you can reach people across the whole buying journey, "whether they're browsing, searching or ready to act." Targeting covers new audiences, uploaded customer lists for retargeting, and layered keywords or interests. You set the budget, bid, duration and frequency, and you can change them while ads run.

For an ecommerce store the important difference from social feeds is timing. Many people on Pinterest are planning a purchase, a room, an outfit or an event, often weeks before they buy. That makes Pinterest a strong place for considered products with a visual hook, such as home goods, fashion, beauty, food and gifting. It is weaker for impulse products that need a hard sell in the first second.`
      },
      {
        id: 'objectives',
        h2: 'Which Pinterest campaign objective should you choose?',
        content: `Your campaign objective decides how you bid in Pinterest's ad auction and which formats you can use. Pinterest's help center lists five objectives, checked on 1 December 2026. For most stores the sales objective with a product catalog is where the money is, and the others support it.`,
        table: {
          headers: ['Objective', 'What it does (per Pinterest)', 'How you can bid'],
          rows: [
            ['Brand awareness', 'Helps people discover your brand, products or services', 'Performance+ (Pinterest manages bids) or a custom maximum CPM'],
            ['Video completion', 'Increases completed views of video ads (95% completion marker)', 'Performance+ only'],
            ['Consideration', 'Increases Pin clicks or outbound clicks', 'Performance+ or a custom maximum CPC; outbound click optimization needs Performance+'],
            ['Leads', 'Drives actions such as checkout, sign up or add to cart on your site', 'Performance+ or a custom target average CPA'],
            ['Sales', 'Promotes your products while people search Pinterest, using shopping ads', 'Performance+ or a custom target average CPA']
          ]
        }
      },
      {
        id: 'formats',
        h2: 'What Pinterest ad formats are there?',
        content: `Pinterest's advertising page lists eight formats: carousel, collections, idea, image, Premiere Spotlight, quiz, showcase and video. Premiere Spotlight is a premium takeover video placement, so it is aimed at large brands. For a DTC store, image, video, carousel and collections cover most needs.

Shopping ads sit on top of your product catalog. Pinterest's help center names four types: standard shopping ads (a single static image), video shopping ads, personalized collections ads (one large lifestyle image or video with three supporting product images) and carousel shopping ads. Pinterest notes that if a product has both an image and a video, it promotes the video.

Creative rules are simple. Use vertical images, show the product in use, keep text on the image short and make the first frame of a video carry the idea. Pins that look like useful ideas, not banner ads, tend to fit the feed better.`
      },
      {
        id: 'cost',
        h2: 'How much do Pinterest ads cost?',
        content: `Pinterest does not publish a price list. Its own FAQ says you have complete control over how much you spend and can set your own bids or let automatic bidding do it. What you pay depends on your objective, bid type, audience, competition and how well your Pins perform.

So the useful question is not "what does Pinterest charge" but "what can I afford to pay". Work it out from your own numbers before you launch.`,
        list: [
          'Break-even CPA: your gross margin per order after shipping and fees. Pay more than this per sale and you lose money on the first order.',
          'Target CPA: usually below break-even, unless repeat purchase data supports paying more.',
          'CPC you can afford: target CPA multiplied by your site conversion rate for Pinterest traffic.',
          'Test budget: enough to buy at least a few dozen clicks per ad, so results are not noise.'
        ]
      },
      {
        id: 'setup',
        h2: 'How to set up Pinterest ads for a Shopify store',
        content: `The Pinterest app on the Shopify App Store, checked on 1 December 2026, is listed as free to install, with the note that additional charges may apply (ad spend). It syncs your products to Pinterest as Pins, keeps the catalog updated and sets up conversion tracking. The listing also says eligible merchants can get ad credits for a first campaign, subject to terms. Here is the order we follow.`,
        list: [
          '1. Create a Pinterest business account and an advertiser account.',
          '2. Claim your website. Pinterest requires this, plus the tag, before you add a retail catalog.',
          '3. Install the Pinterest tag, through the Shopify app or another integration partner. Pinterest says it can take up to 24 hours to show in Ads Manager. Pinterest also offers its Conversions API alongside the tag.',
          '4. Check your site meets Pinterest\'s merchant guidelines: easy-to-find contact details, a shipping policy and a refund policy.',
          '5. Add your catalog. Pinterest accepts a hosted feed (read daily) or a manual upload, in TSV, CSV, XML or Google Sheets, with required fields such as id, title, description, link, image_link, price and availability.',
          '6. Group products into product groups by margin or category.',
          '7. Launch a sales campaign with shopping ads. Pinterest notes that keyword or interest targeting is not required for sales campaigns.',
          '8. Judge results against your break-even CPA after enough spend, then move budget to the product groups that hold their cost.'
        ]
      },
      {
        id: 'vs-meta',
        h2: 'Pinterest ads vs Meta ads: which should you run?',
        content: `For most DTC brands, Meta is the main paid channel and Pinterest is a second one. Meta's audience is larger and its delivery system finds buyers fast, which suits testing many creatives at once. Pinterest is slower to build but reaches people earlier in their planning, often with less competition for the same buyer.

The two work well together. Use Meta to find which angles and products sell, then bring the winning products and visuals to Pinterest as shopping ads. If you are still struggling to make Meta profitable, fix that first with a Meta ads agency or your own testing, because Pinterest will rarely rescue a weak offer.`,
        table: {
          headers: ['Factor', 'Pinterest ads', 'Meta ads'],
          rows: [
            ['User mindset', 'Planning and searching for ideas', 'Scrolling social feeds and video'],
            ['Best products', 'Visual, considered, seasonal, gifting', 'Broad range, including impulse buys'],
            ['Creative style', 'Polished, idea-led vertical Pins', 'UGC, hooks and fast video'],
            ['Shopping ads', 'Catalog-based shopping ads', 'Catalog ads and Advantage+ campaigns'],
            ['Role for most DTC brands', 'Second channel, often seasonal', 'Main paid acquisition channel']
          ]
        }
      },
      {
        id: 'who-for',
        h2: 'Who are Pinterest ads for?',
        content: `Pinterest ads suit stores whose products are easy to show in a picture and that people plan ahead for: home decor, furniture, kitchen, fashion, jewelry, beauty, wedding, baby, food and seasonal gifting. They also suit brands with a clean, catalog-ready feed and good product photography.

They are a weaker fit for brand-new stores with no proven product, very low-priced impulse items, and products that need a demonstration or a strong claim to sell. If that is you, a DTC marketing agency would usually start on Meta or TikTok and add Pinterest once there is a proven winner.`
      }
    ],
    faqs: [
      { question: 'What are Pinterest catalog ads?', answer: 'Catalog ads are Pinterest shopping ads built from your product catalog instead of made one by one. Pinterest\'s help center names four types: standard shopping ads, video shopping ads, personalized collections ads and carousel shopping ads. For a Shopify store, the Pinterest app syncs products as Pins and keeps the catalog updated, so prices and stock in the ads follow the store.' },
      { question: 'Are Pinterest ads worth it for a small store?', answer: 'They can be, if your products are visual and people plan purchases in your category. Pinterest says its ads are available to any business, large or small. Start with a sales campaign on your best products, set a clear target CPA from your margins, and judge results only after enough clicks to be meaningful. If Meta is not yet profitable, fix that first.' },
      { question: 'Is there a minimum budget for Pinterest ads?', answer: 'Pinterest does not publish a single minimum on its advertising page. It says you control how much you spend and can set your own bids or use automatic bidding. Check the budget field in Ads Manager when you set up a campaign, because limits can differ by country and currency and may change over time.' },
      { question: 'Do I need the Pinterest tag to run ads?', answer: 'You can run some campaigns without it, but you should not. Pinterest says the tag lets you track and optimize conversions, measure performance, build audiences and become a verified merchant. It is also required before you add a retail catalog for shopping ads. Install it first and confirm events show in Ads Manager.' },
      { question: 'How do Pinterest shopping ads work?', answer: 'You upload a product catalog, which Pinterest turns into product Pins with title, price and availability. You sort products into product groups, then create a campaign with the sales objective in Ads Manager or the bulk editor. Pinterest shows relevant products to people browsing and searching, as standard, video, collections or carousel shopping ads.' },
      { question: 'Can I run Pinterest ads from Shopify?', answer: 'Yes. The Pinterest app listing on the Shopify App Store says you can connect your store, sync products as Pins, set up conversion tracking and launch and manage campaigns in Shopify with Pinterest Performance+. The app is listed as free to install, with additional charges for ad spend. You can also manage everything in Pinterest Ads Manager.' },
      { question: 'What is Performance+ on Pinterest?', answer: 'Performance+ is the option where Pinterest manages bidding for you. Its help center offers Performance+ or custom bidding for most objectives, and makes Performance+ the only option for video completion and when optimizing for outbound clicks. Custom bidding lets you set a maximum CPM, a maximum CPC or a target average CPA, depending on the objective.' }
    ]
  },

  // 2. Ecommerce analytics
  {
    slug: 'ecommerce-analytics',
    title: 'Ecommerce Analytics: The Metrics, Tools and Weekly Routine That Matter',
    titleTag: 'Ecommerce Analytics: Metrics and Tools | Brand Scaling',
    metaDescription: 'Ecommerce analytics made simple: the metrics that decide profit, which tools to use, how Shopify counts sessions, and a weekly review routine.',
    primaryKeyword: 'ecommerce analytics',
    secondaryKeywords: ['ecommerce metrics', 'ecommerce analytics tools', 'shopify analytics', 'ecommerce kpis', 'ecommerce data analysis'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '10 min read',
    category: 'Metrics & Unit Economics',
    relatedLinks: [
      { href: '/tools/mer-calculator', title: 'MER Calculator', text: 'Total revenue divided by total ad spend, in seconds.' },
      { href: '/tools/conversion-rate-calculator', title: 'Conversion Rate Calculator', text: 'Orders divided by sessions, for any channel.' },
      { href: '/glossary/attribution', title: 'What Is Blended ROAS?', text: 'Why total results beat platform-reported ROAS.' },
      { href: '/compare/northbeam-review', title: 'Northbeam Review', text: 'A look at a dedicated attribution tool.' },
      { href: '/growth', title: 'DTC Growth Partner', text: 'Have the numbers read and acted on for you.' }
    ],
    author,
    directAnswer: 'Ecommerce analytics is the practice of measuring how people find, use and buy from your online store, then using that data to make decisions. The metrics that matter most are revenue, conversion rate, average order value, customer acquisition cost, MER and contribution margin. Start with Shopify\'s reports and add other tools only when needed.',
    definitionBox: {
      term: 'Ecommerce analytics',
      definition: 'The collection and analysis of store, marketing and customer data (sessions, orders, ad spend, repeat purchases) to understand what drives profitable sales and what to change next.'
    },
    tableOfContents: [
      { id: 'what-is', text: 'What is ecommerce analytics and why does it matter?' },
      { id: 'metrics', text: 'Which ecommerce metrics should you track?' },
      { id: 'shopify', text: 'What does Shopify analytics measure, and how?' },
      { id: 'tools', text: 'Shopify analytics vs Google Analytics vs attribution tools' },
      { id: 'routine', text: 'How to run a weekly ecommerce analytics review' },
      { id: 'mistakes', text: 'Common ecommerce analytics mistakes' },
      { id: 'who-for', text: 'Who needs more than the built-in reports?' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'what-is',
        h2: 'What is ecommerce analytics and why does it matter?',
        content: `Ecommerce analytics answers three questions: where your buyers come from, what they do on the store, and whether each sale makes money. Most stores have far more data than they use. The goal is not more dashboards. It is a short list of numbers you trust, checked on a fixed schedule, with a clear action attached to each one.

The stakes are real for any brand that buys traffic. If you judge ads only on the ROAS the ad platform reports, you can scale campaigns that lose money or cut ones that work. If you do not know your contribution margin per order, you cannot set a sane cost per acquisition target. Good analytics turns "the ads feel expensive" into "our blended CAC rose 18% while AOV stayed flat, so the problem is the offer, not the audience."`
      },
      {
        id: 'metrics',
        h2: 'Which ecommerce metrics should you track?',
        content: `These are the metrics we review for every DTC client. Each has a simple formula, so you can rebuild it from raw numbers instead of trusting one tool's version.`,
        table: {
          headers: ['Metric', 'Formula', 'What it tells you'],
          rows: [
            ['Revenue', 'Total sales in the period (state whether net of refunds)', 'Top-line growth'],
            ['Conversion rate', 'Orders divided by sessions', 'How well the store turns visits into buyers'],
            ['Average order value (AOV)', 'Revenue divided by orders', 'Basket size, and the effect of bundles and upsells'],
            ['MER', 'Total revenue divided by total ad spend', 'Overall paid media efficiency, across all channels'],
            ['Blended CAC', 'Total ad spend divided by new customers', 'What a new customer really costs'],
            ['Contribution margin', 'Revenue minus product cost, shipping, fees and ad spend', 'Whether growth is profitable'],
            ['Repeat purchase rate', 'Customers with 2+ orders divided by all customers', 'Retention and LTV potential'],
            ['Refund rate', 'Refunded orders divided by all orders', 'Product, fit or expectation problems']
          ]
        },
        subsections: [
          {
            h3: 'Why MER and blended ROAS matter more than platform ROAS',
            content: `Every ad platform counts conversions with its own attribution rules, so their totals overlap and rarely match your store. MER, which is the same idea as blended ROAS, uses your real revenue and your real total spend. It cannot tell you which ad worked, but it tells you if the whole system is working. Use platform data to compare ads with each other, and MER to decide whether to spend more.`
          }
        ]
      },
      {
        id: 'shopify',
        h2: 'What does Shopify analytics measure, and how?',
        content: `Shopify's help center, checked on 1 December 2026, explains several rules that change how you should read your numbers.

Sessions and visitors are based on cookies, one for the device and one for the session. A session ends after 30 minutes of inactivity, so one visitor can create several sessions. Acquisition reports show visitors only, not converted sales, and cover the Online Store sales channel only. Historical data for session-based metrics, including online store conversion rate, goes back only to October 1, 2022.

Shopify groups traffic by marketing channel dimensions, such as the ad product or tool a session is credited to (for example Google Ads, Meta Ads or Klaviyo), the platform, the referring site, the channel type (social, search, email) and the traffic category (direct, organic or paid). You can also filter human and bot traffic. Shopify notes a session measurement rollout from September 21 to 23, 2026, and says to treat it as a measurement change when you compare sessions and conversion rate across those dates. Its marketing pages also show sessions, conversion rate and AOV in a marketing summary, with different attribution models to compare.`
      },
      {
        id: 'tools',
        h2: 'Shopify analytics vs Google Analytics vs attribution tools',
        content: `Most stores need two or three tools, each used for what it is good at. The mistake is expecting any one of them to be the single source of truth for every question.`,
        table: {
          headers: ['Tool type', 'Best for', 'Watch out for'],
          rows: [
            ['Shopify analytics and reports', 'Orders, revenue, AOV, products, customers, store conversion rate', 'Sessions are cookie based and channel credit is not ad-level'],
            ['Google Analytics', 'On-site behavior, landing pages, funnels and content', 'Totals rarely match Shopify; needs careful setup'],
            ['Ad platforms (Meta, Google, TikTok, Pinterest)', 'Comparing ads, audiences and creatives inside one platform', 'Each claims credit with its own rules, so totals overlap'],
            ['Attribution tools', 'Credit across channels for brands with large, multi-channel spend', 'Monthly cost and setup time; models still disagree'],
            ['A simple spreadsheet', 'MER, CAC and contribution margin by week', 'Only as good as the inputs you update']
          ]
        },
        subsections: [
          {
            h3: 'Do you need a paid attribution tool?',
            content: `Usually not below a few hundred thousand dollars a month in spend across several channels. Until then, store data, platform data and a weekly MER sheet answer most questions. When you do look, read a neutral review such as our Northbeam review and check pricing on the vendor's own site.`
          }
        ]
      },
      {
        id: 'routine',
        h2: 'How to run a weekly ecommerce analytics review',
        content: `A short weekly review beats a long monthly one. This is the order we use with clients, and it takes under an hour once the sheet is set up.`,
        list: [
          '1. Pull revenue, orders, new customers and total ad spend for the last 7 days and the 7 days before.',
          '2. Calculate MER, blended CAC and AOV, and compare them with your break-even targets.',
          '3. Check store conversion rate by device and by channel, so a mobile problem does not hide in the average.',
          '4. Review each ad platform for spend, cost per purchase and creative fatigue, comparing ads with each other.',
          '5. Check refund rate and top customer service reasons for product or expectation problems.',
          '6. Pick one or two actions for the week, such as new creative, an offer test or a landing page fix.',
          '7. Write the actions down next to the numbers, so next week you can see what changed and why.'
        ]
      },
      {
        id: 'mistakes',
        h2: 'Common ecommerce analytics mistakes',
        content: `The same errors come up in almost every account audit we run.`,
        list: [
          'Adding up conversions from each ad platform and calling it revenue.',
          'Judging a channel on one day or one week of data.',
          'Comparing conversion rate across a period when the measurement method changed.',
          'Ignoring refunds, discounts and shipping costs when measuring profit.',
          'Tracking dozens of metrics with no owner and no action attached.',
          'Not checking that the Meta pixel and Conversions API purchase counts roughly match store orders.'
        ]
      },
      {
        id: 'who-for',
        h2: 'Who needs more than the built-in reports?',
        content: `A new store doing its first few hundred orders needs Shopify's reports, a clean pixel setup and a weekly sheet. That is enough.

Brands spending heavily across several channels, selling on more than one storefront, or running subscriptions need more: cohort views of repeat purchase, contribution margin by channel, and often a dedicated attribution tool. If your conversion rate is the weak point, an ecommerce CRO agency can turn the analytics into tests. If paid acquisition is the weak point, a DTC marketing agency that reports on MER and contribution margin, not just platform ROAS, will give you a truer picture.`
      }
    ],
    faqs: [
      { question: 'What is the most important ecommerce metric?', answer: 'There is no single one, but contribution margin is the closest. It shows whether sales make money after product cost, shipping, fees and ad spend. Revenue can grow while contribution margin shrinks. Track it with MER, blended CAC and AOV each week, so you can see which lever moved when profit changes.' },
      { question: 'Why do Shopify and Google Analytics show different numbers?', answer: 'They count differently. Shopify bases sessions on its own cookies and ends a session after 30 minutes of inactivity, while Google Analytics uses its own tracking, consent handling and rules. Ad blockers, consent choices and bot filtering also differ. Use Shopify for orders and revenue, and use Google Analytics for on-site behavior and trends.' },
      { question: 'What is a good ecommerce conversion rate?', answer: 'It depends on price point, traffic source, device mix and category, so compare your store with itself over time rather than with a generic average. Paid social traffic usually converts lower than email or returning visitors. Check conversion rate by channel and device. Our conversion rate calculator helps you compare periods quickly.' },
      { question: 'How do I calculate MER?', answer: 'Divide total revenue for a period by total ad spend across every paid channel for the same period. If you made $100,000 and spent $25,000 on ads, MER is 4. MER is the same idea as blended ROAS. It does not tell you which ad worked, but it shows whether paid media as a whole is efficient.' },
      { question: 'How often should I review ecommerce analytics?', answer: 'Check orders and ad spend daily for obvious faults, such as a broken checkout or tracking. Make decisions weekly, comparing at least seven days with the seven before and the same period last year. Review cohorts, retention and contribution margin monthly. Reacting to single days leads to changing things that were working.' },
      { question: 'Do I need a data analyst for ecommerce analytics?', answer: 'Not at first. A founder or marketer can run a weekly review with Shopify reports, ad platform data and a simple spreadsheet. An analyst or agency becomes useful when you run several channels and storefronts, when data sources disagree badly, or when you need cohort and margin analysis that the built-in reports do not provide.' }
    ]
  },

  // 3. Ecommerce customer service
  {
    slug: 'ecommerce-customer-service',
    title: 'Ecommerce Customer Service: Channels, Metrics and a Setup That Scales',
    titleTag: 'Ecommerce Customer Service Guide | Brand Scaling',
    metaDescription: 'Ecommerce customer service that protects margin: which channels to offer, response targets, returns setup, the metrics to track and when to outsource.',
    primaryKeyword: 'ecommerce customer service',
    secondaryKeywords: ['customer service for online store', 'ecommerce customer support', 'shopify customer service', 'ecommerce customer service best practices', 'customer service metrics ecommerce'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '9 min read',
    category: 'Retention',
    relatedLinks: [
      { href: '/retention-marketing-agency', title: 'Retention Marketing Agency', text: 'Turn first orders into repeat customers.' },
      { href: '/klaviyo-agency', title: 'Ecommerce Email Marketing', text: 'Post-purchase flows that cut support tickets.' },
      { href: '/blog/ecommerce-email-flows', title: 'Ecommerce Email Flows', text: 'The flows every store should run.' },
      { href: '/cro-agency', title: 'Ecommerce CRO Agency', text: 'Answer questions on the page before they become tickets.' },
      { href: '/glossary/ecommerce-kpis', title: 'What Is LTV?', text: 'Why service quality shows up in lifetime value.' }
    ],
    author,
    directAnswer: 'Ecommerce customer service is the help a store gives buyers before and after they order: answering product questions, tracking orders, and handling returns, exchanges and complaints. Good service is fast, consistent and easy to reach on the channels buyers use. It protects reviews, repeat purchases and ad performance, and it shows you what to fix.',
    definitionBox: {
      term: 'Ecommerce customer service',
      definition: 'All support an online store provides across chat, email, social and phone, from pre-sale product questions to delivery issues, returns, refunds and complaints.'
    },
    tableOfContents: [
      { id: 'why', text: 'Why does customer service matter for an ecommerce brand?' },
      { id: 'channels', text: 'Which customer service channels should an online store offer?' },
      { id: 'tickets', text: 'What do ecommerce customers contact you about?' },
      { id: 'setup', text: 'How to set up ecommerce customer service, step by step' },
      { id: 'metrics', text: 'Which customer service metrics should you track?' },
      { id: 'in-house', text: 'In-house vs outsourced customer service' },
      { id: 'who-for', text: 'Who should invest more in customer service?' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'why',
        h2: 'Why does customer service matter for an ecommerce brand?',
        content: `Customer service is usually treated as a cost. For a DTC brand it is closer to a growth channel. A pre-sale question answered in minutes can save a sale that an ad already paid for. A delivery problem handled well can turn an angry buyer into a repeat customer. A complaint ignored can become a public comment under your best-performing ad, where every new viewer sees it.

Support is also the cheapest research you will ever get. The questions people ask tell you what the product page fails to explain, which sizes run wrong and which promises in your ads set the wrong expectation. Brands that read their tickets every week fix their store faster than brands that only read their dashboards.`
      },
      {
        id: 'channels',
        h2: 'Which customer service channels should an online store offer?',
        content: `Offer fewer channels and answer them well. Most stores need email and on-site chat from day one, and add the others as volume grows.`,
        table: {
          headers: ['Channel', 'Best for', 'Response expectation', 'Watch out for'],
          rows: [
            ['On-site chat', 'Pre-sale questions, sizing, shipping times', 'Minutes during staffed hours', 'Leaving chat open with nobody to answer'],
            ['Email or contact form', 'Order issues, returns, anything needing detail', 'Within one business day', 'Slow replies that trigger follow-ups'],
            ['Social DMs and ad comments', 'Questions from people seeing your ads', 'Same day', 'Unanswered complaints under live ads'],
            ['Self-service (FAQ, order tracking, returns portal)', 'Where is my order, return requests', 'Instant', 'Out-of-date policies'],
            ['Phone', 'High-ticket or older audiences', 'Live during set hours', 'Cost of staffing for low volume']
          ]
        },
        subsections: [
          {
            h3: 'What Shopify offers out of the box',
            content: `Shopify Inbox is listed on the Shopify App Store as free and made by Shopify (checked on 1 December 2026). The listing describes an AI sales associate for the storefront that answers buyer questions using your catalog, policies and store content, with control over tone, style and rules. Shopify says you can run Inbox with or without the agent, and that it includes analytics such as orders assisted and buyer satisfaction. Larger teams often move to a dedicated help desk later, but Inbox covers chat for many small stores.`
          }
        ]
      },
      {
        id: 'tickets',
        h2: 'What do ecommerce customers contact you about?',
        content: `In most stores a handful of reasons make up the bulk of tickets. Track them by tag so you can see which ones to remove at the source.`,
        list: [
          'Where is my order: tracking, delays and lost parcels.',
          'Pre-sale product questions: size, fit, ingredients, compatibility.',
          'Returns and exchanges: wrong size, changed mind, not as expected.',
          'Damaged or wrong items: often a packaging or picking problem.',
          'Order changes and cancellations: address edits, removing items.',
          'Discount and payment issues: codes not working, failed payments.'
        ]
      },
      {
        id: 'setup',
        h2: 'How to set up ecommerce customer service, step by step',
        content: `This setup works for a store doing a few dozen orders a day and scales without a rebuild.`,
        list: [
          '1. Write clear shipping, returns and refund policies, and link them in the footer, on product pages and in order emails.',
          '2. Build an FAQ from real questions, and answer the top ones on the product page itself.',
          '3. Send shipping confirmation and delivery update emails with tracking, so buyers do not need to ask.',
          '4. Set up returns in Shopify. Shopify\'s help center says self-serve returns and cancellations let customers request a return or cancellation from their order status page, and your rules control which items qualify, how long customers have and whether return shipping is free.',
          '5. Pick one inbox for chat and email, and tag every ticket by reason.',
          '6. Write saved replies for the top ten reasons, in your brand voice, and review them monthly.',
          '7. Set response targets by channel and assign who covers weekends and sales periods.',
          '8. Review ticket tags weekly and send product, page and shipping fixes to the right owner.'
        ]
      },
      {
        id: 'metrics',
        h2: 'Which customer service metrics should you track?',
        content: `You do not need many. These five tell you whether service is fast, effective and shrinking over time relative to orders.`,
        table: {
          headers: ['Metric', 'How to calculate', 'Why it matters'],
          rows: [
            ['First response time', 'Time from ticket opened to first human or useful reply', 'Speed is the biggest driver of satisfaction'],
            ['Resolution time', 'Time from ticket opened to solved', 'Shows process problems, not just staffing'],
            ['Contact rate', 'Tickets divided by orders', 'Falls when pages, emails and shipping improve'],
            ['Customer satisfaction (CSAT)', 'Share of positive ratings after a ticket', 'Tracks quality, not only speed'],
            ['Top contact reasons', 'Tickets by tag, as a share of total', 'Tells you what to fix at the source']
          ]
        }
      },
      {
        id: 'in-house',
        h2: 'In-house vs outsourced customer service',
        content: `In-house support knows the product and the brand voice, and the founder or team hears problems first. It gets expensive and hard to cover around the clock as orders grow. An outsourced team covers more hours at a predictable cost, but needs strong saved replies, clear escalation rules and regular review, or quality drops.

Many brands use a mix: an outsourced team or AI agent for order tracking and simple returns, and an in-house person for complaints, product questions and anything involving a refund decision. Whichever you choose, keep ticket tags and weekly reviews in-house, because that is where the product insights live.`
      },
      {
        id: 'who-for',
        h2: 'Who should invest more in customer service?',
        content: `Invest early if you sell products where fit, sizing or results drive returns, such as apparel, skincare and supplements, or if you run paid social at scale, where unanswered comments sit under ads that thousands of people see. Subscription brands need it too, because cancellations and billing questions decide retention.

Strong service also makes the rest of your marketing work harder. A retention marketing agency or ecommerce CRO agency will get more from the same traffic when buyers get quick answers and smooth returns.`
      }
    ],
    faqs: [
      { question: 'What is good customer service in ecommerce?', answer: 'Good ecommerce customer service is fast, consistent and easy to find. Buyers get a useful reply quickly on the channel they used, policies are clear before purchase, order updates arrive without asking, and returns are simple. Behind the scenes, the team tags every ticket and fixes the causes, so the contact rate per order falls over time.' },
      { question: 'How fast should an online store reply to customers?', answer: 'Aim for minutes on live chat during staffed hours, the same day on social messages and comments, and within one business day on email. Set targets you can actually hit, including weekends and sales periods. An automatic acknowledgment helps, but buyers judge you on the first useful reply, not the auto reply.' },
      { question: 'How can I reduce where is my order tickets?', answer: 'Send shipping confirmation with a tracking link, add delivery update emails, show realistic delivery times on product and cart pages, and add a tracking page to your site. Shopify\'s order status page gives buyers one place to check. If tickets still spike, look for slow fulfillment or a carrier problem.' },
      { question: 'Should I use AI for ecommerce customer service?', answer: 'AI agents work well for common questions such as order status, shipping times and product details, as long as they learn from accurate policies and catalog data. Keep a person in charge of refunds, complaints and anything unusual. Review AI conversations regularly, correct wrong answers and update the source content they rely on.' },
      { question: 'Do I need a help desk app for my Shopify store?', answer: 'Not at first. Many small stores manage with Shopify Inbox for chat, which Shopify lists as free, plus a shared email inbox. Move to a dedicated help desk when several people answer tickets, when you need tags and reports across channels, or when ticket volume makes a shared inbox hard to manage.' },
      { question: 'How does customer service affect ad performance?', answer: 'Unanswered complaints under ads hurt click-through and trust for every new viewer. Slow pre-sale answers lose buyers your ads already paid to bring in. Poor post-purchase service reduces repeat orders, which raises the real cost of each customer. Good service supports the numbers a Meta ads agency or in-house team is trying to improve.' }
    ]
  },

  // 4. Ecommerce packaging
  {
    slug: 'ecommerce-packaging',
    title: 'Ecommerce Packaging: Types, Costs and How to Choose for Your Store',
    titleTag: 'Ecommerce Packaging Guide for DTC Brands | Brand Scaling',
    metaDescription: 'Ecommerce packaging explained: box, mailer and poly options, what drives shipping cost, branded vs stock packaging, and a step by step selection process.',
    primaryKeyword: 'ecommerce packaging',
    secondaryKeywords: ['ecommerce packaging ideas', 'custom packaging for small business', 'branded packaging', 'shipping boxes for ecommerce', 'sustainable ecommerce packaging'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '9 min read',
    category: 'Strategy & Scaling',
    relatedLinks: [
      { href: '/tools/profit-margin-calculator', title: 'Profit Margin Calculator', text: 'See how packaging cost changes margin per order.' },
      { href: '/glossary/ecommerce-kpis', title: 'What Is Contribution Margin?', text: 'Where packaging and shipping costs belong.' },
      { href: '/glossary/shopify-terms', title: 'What Is a 3PL?', text: 'When to hand packing and shipping to a partner.' },
      { href: '/retention-marketing-agency', title: 'Retention Marketing Agency', text: 'Turn the unboxing into a second order.' },
      { href: '/blog/how-to-start-a-candle-business', title: 'How to Start a Candle Business', text: 'A product where packaging decides breakage and margin.' }
    ],
    author,
    directAnswer: 'Ecommerce packaging is everything that protects and presents an order on its way to the customer: the product packaging, the shipping box or mailer, filler and inserts. The right choice protects the product, keeps shipping cost down by avoiding wasted space, fits your margin, and gives the customer a clear, on-brand first impression.',
    definitionBox: {
      term: 'Primary, secondary and tertiary packaging',
      definition: 'Primary packaging touches the product (a bottle, a jar, a hang tag). Secondary packaging is the box or mailer that groups or ships it. Tertiary packaging is the outer layer used to move many units, such as a carton of products sent to a warehouse.'
    },
    tableOfContents: [
      { id: 'why', text: 'Why does ecommerce packaging matter?' },
      { id: 'types', text: 'What are the main types of ecommerce packaging?' },
      { id: 'cost', text: 'What drives the cost of ecommerce packaging?' },
      { id: 'branded', text: 'Branded vs stock packaging: which should you use?' },
      { id: 'choose', text: 'How to choose packaging for your store, step by step' },
      { id: 'sustainable', text: 'Is sustainable ecommerce packaging worth it?' },
      { id: 'who-for', text: 'Who should invest in custom packaging?' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'why',
        h2: 'Why does ecommerce packaging matter?',
        content: `Packaging does three jobs at once. It protects the product, it affects what you pay to ship, and it is the first physical contact a customer has with your brand. Get the first job wrong and you pay for replacements, refunds and support tickets. Get the second wrong and every order carries a cost you never priced in. Get the third wrong and a product that looked premium in the ad arrives looking cheap.

For a DTC brand that pays to acquire each customer through ads, the unboxing is also the start of the second sale. A clear insert, a care card or a reorder prompt costs little and can lift repeat purchases, which lowers the real cost of every customer you bought.`
      },
      {
        id: 'types',
        h2: 'What are the main types of ecommerce packaging?',
        content: `Shopify's guide to ecommerce packaging (checked on 1 December 2026) describes corrugated cardboard boxes as the most common choice for online retailers, padded mailers for small, flat or delicate items such as jewelry and books, and unpadded poly mailers for soft items that need no impact protection, such as apparel. The table below sets out how we think about each for a DTC store.`,
        table: {
          headers: ['Packaging', 'Best for', 'Strengths', 'Trade-offs'],
          rows: [
            ['Corrugated box', 'Fragile, heavy or boxy items; premium unboxing', 'Strong, stackable, easy to brand', 'Bulkier and costlier to ship than a mailer'],
            ['Mailer box', 'Subscription boxes, beauty, gifting', 'Opens like a gift; prints well', 'Higher unit cost; needs right sizing'],
            ['Padded mailer', 'Small, flat or delicate items', 'Light, cushioned, compact', 'Limited protection against crushing'],
            ['Poly mailer', 'Apparel and soft goods', 'Light, cheap, self-sealing', 'No impact protection; less premium feel'],
            ['Filler and inserts', 'Any order with empty space or loose parts', 'Stops movement and breakage', 'Adds cost and waste if overused']
          ]
        }
      },
      {
        id: 'cost',
        h2: 'What drives the cost of ecommerce packaging?',
        content: `The material is only part of the cost. Most of the money is in shipping and in mistakes.`,
        list: [
          'Unit cost of the box or mailer, which falls with order quantity.',
          'Printing and customization, such as custom print inside and out.',
          'Size and weight, because carriers price many parcels on dimensional weight as well as actual weight. Check your carrier\'s published rules before you pick a box size.',
          'Filler, inserts, tissue and stickers added to each order.',
          'Packing time, since complex packaging slows every order at your warehouse or 3PL.',
          'Damage and returns, which cost far more than slightly better protection.'
        ],
        subsections: [
          {
            h3: 'Put packaging into your unit economics',
            content: `Add packaging per order to your product cost when you calculate contribution margin and break-even ROAS. A $1.50 difference per order sounds small until you multiply it by every order you ship in a year, or set it against a $40 average order value.`
          }
        ]
      },
      {
        id: 'branded',
        h2: 'Branded vs stock packaging: which should you use?',
        content: `This is the main decision most stores face. Stock packaging is cheaper, has low minimum orders and is quick to restock. Branded packaging costs more per unit and usually needs larger orders, but it makes the product feel premium and is more likely to be shared online.

There is a middle path that works for most early brands: plain stock boxes or mailers with a branded sticker, branded tape, a printed insert card and tissue paper. Shopify's guide makes the same point, suggesting stickers and tape as lower-cost ways to brand plain packaging. Move to fully printed packaging once order volume brings unit costs down and your product and price point justify it.`,
        table: {
          headers: ['Factor', 'Stock packaging', 'Fully branded packaging'],
          rows: [
            ['Unit cost', 'Lower', 'Higher, falls with volume'],
            ['Minimum order', 'Small', 'Often large'],
            ['Lead time', 'Short', 'Longer, includes proofing'],
            ['Brand impression', 'Neutral; add stickers or inserts', 'Strong and consistent'],
            ['Best stage', 'Testing products, early sales', 'Proven products, premium price points']
          ]
        }
      },
      {
        id: 'choose',
        h2: 'How to choose packaging for your store, step by step',
        content: `Use this process before you order in bulk.`,
        list: [
          '1. Measure and weigh each product, and list the common order combinations.',
          '2. Decide the protection each item needs, based on how fragile it is and what has broken before.',
          '3. Pick the smallest box or mailer that protects the product, with little empty space.',
          '4. Get quotes for a few sizes and compare shipping cost with your carrier or 3PL, including dimensional weight.',
          '5. Order samples and ship test parcels to yourself and a few friends in different regions.',
          '6. Add the insert: thank you, how to use, care instructions and a reason to reorder.',
          '7. Add packaging cost per order to your margin calculations and pricing.',
          '8. Review damage claims and return reasons each month, and adjust.'
        ]
      },
      {
        id: 'sustainable',
        h2: 'Is sustainable ecommerce packaging worth it?',
        content: `Often, yes, especially when it means less material. The most sustainable box is usually the right-sized one, because it uses less material, less filler and less space in the truck. Recycled cardboard, paper tape, paper filler and recyclable or compostable mailers are widely available. Shopify's guide lists options such as recycled crinkle paper, wood fiber excelsior and biodegradable packing peanuts.

Be careful with claims. Only say packaging is recyclable or compostable if your supplier can back it up, and tell customers how to dispose of it. Vague green claims can backfire, and some are regulated, so check the rules that apply where you sell. This is general information, not legal advice.`
      },
      {
        id: 'who-for',
        h2: 'Who should invest in custom packaging?',
        content: `Custom packaging pays off fastest for brands where the unboxing is part of the product: beauty, skincare, jewelry, candles, gifting, subscription boxes and premium apparel. It also suits brands whose customers post on social media, because a good unboxing becomes free content.

It matters less for low-priced, practical products, for stores still testing which product will sell, and for dropshipping stores where the supplier packs the order. If you dropship, ask suppliers what branding options they offer, such as inserts or custom packaging, before promising a branded experience in your ads.`
      }
    ],
    faqs: [
      { question: 'What is the cheapest ecommerce packaging?', answer: 'For soft goods such as clothing, plain poly mailers are usually the cheapest option because they are light, compact and self-sealing. For anything fragile, the cheapest packaging is the one that stops breakage, since a damaged order costs a replacement, shipping and support time. Compare quotes, but always include shipping and damage, not just unit cost.' },
      { question: 'How much should I spend on packaging per order?', answer: 'There is no fixed rule. Work backwards from your margin: add packaging to product cost, shipping and fees, then check that your break-even ROAS still works. Higher-priced products and gifting brands can justify more. Products with thin margins should keep packaging simple and add branding through low-cost inserts or stickers.' },
      { question: 'Does packaging affect shipping cost?', answer: 'Yes. Carriers price many parcels on dimensional weight as well as actual weight, so a large, light box can cost more to ship than a small, heavy one. Use the smallest packaging that protects the product, and compare a few box sizes with your carrier or 3PL before ordering in bulk. Check each carrier\'s own published rules.' },
      { question: 'What should I put inside an ecommerce package?', answer: 'Include the product, enough filler to stop movement, and an insert card. The insert can thank the customer, explain how to use the product, give care instructions and offer a reason to come back, such as a QR code to reorder or join your email list. Keep the packing slip out of the way of the first view.' },
      { question: 'When should a small brand switch to custom printed boxes?', answer: 'Switch once your product is proven, order volume is steady enough to meet supplier minimums, and the extra cost per order fits your margin. Until then, use stock boxes with branded stickers, tape, tissue and a printed insert. That gives most of the brand effect at a fraction of the cost and keeps you flexible.' }
    ]
  },

  // 5. Free Shopify themes
  {
    slug: 'free-shopify-themes',
    title: 'Free Shopify Themes: Every Free Theme in the Theme Store and How to Choose',
    titleTag: 'Free Shopify Themes: All 24 Compared | Brand Scaling',
    metaDescription: 'Free Shopify themes compared: all 24 free themes in the Shopify Theme Store, what each is designed for, their shared features and when to pay instead.',
    primaryKeyword: 'free shopify themes',
    secondaryKeywords: ['best free shopify themes', 'shopify free themes list', 'dawn theme shopify', 'horizon shopify theme', 'free vs paid shopify themes'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-25',
    readTime: '10 min read',
    category: 'Shopify & CRO',
    relatedLinks: [
      { href: '/shopify-web-design', title: 'Shopify Web Design', text: 'Have a theme customized for conversion.' },
      { href: '/shopify-agency', title: 'Shopify Agency', text: 'Store builds, apps and growth in one team.' },
      { href: '/blog/shopify-conversion-rate-optimization', title: 'Shopify Conversion Rate Optimization', text: 'What to change after you pick a theme.' },
      { href: '/compare/pagefly-review', title: 'PageFly Review', text: 'A page builder some stores add on top of a theme.' },
      { href: '/hire-shopify-developer', title: 'Hire a Shopify Developer', text: 'For changes the theme editor cannot make.' }
    ],
    author,
    directAnswer: 'The Shopify Theme Store listed 24 free themes when we checked on 1 December 2026, all designed by Shopify, including Horizon, Dawn, Spotlight, Sense and Refresh. Most new stores start on Horizon. Free themes cover mega menus, sticky headers and color swatches, so most stores can launch on one and pay only for specific features.',
    definitionBox: {
      term: 'Free Shopify theme',
      definition: 'A storefront theme from the Shopify Theme Store that costs nothing to add and publish. Shopify designs the free themes, keeps them updated and supports help with customizations.'
    },
    tableOfContents: [
      { id: 'list', text: 'What free Shopify themes are available?' },
      { id: 'features', text: 'What features do the free Shopify themes include?' },
      { id: 'best', text: 'Which free Shopify theme is best for your store?' },
      { id: 'vs-paid', text: 'Free vs paid Shopify themes: when should you pay?' },
      { id: 'install', text: 'How to add and test a free Shopify theme' },
      { id: 'who-for', text: 'Who should use a free Shopify theme?' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'list',
        h2: 'What free Shopify themes are available?',
        content: `We checked the Shopify Theme Store on 1 December 2026 with the price filter set to free. It showed 24 free themes, against 1,371 paid themes. Every free theme lists Shopify as the designer. The descriptions below are Shopify's own, shortened in a few places. The list changes as Shopify adds and retires themes, so check the Theme Store before you decide.`,
        table: {
          headers: ['Theme', 'How Shopify describes it'],
          rows: [
            ['Horizon', 'Polished design with a clean setup, to launch faster without sacrificing style'],
            ['Dawn', 'A minimalist theme that lets product images take center stage'],
            ['Spotlight', 'A streamlined theme designed to quickly start selling'],
            ['Refresh', 'A bold theme that elevates product quality and brand storytelling'],
            ['Sense', 'An energizing theme featuring extensive product detail layouts'],
            ['Rise', 'A flexible theme with detail-focused layouts for catalogs of any size'],
            ['Craft', 'A refined theme that celebrates craftsmanship'],
            ['Crave', 'An eye-catching theme optimized for shopping on the go'],
            ['Origin', 'A stylish theme designed for makers selling unique pieces'],
            ['Studio', 'A stylish theme with special attention to artists and collections'],
            ['Taste', 'Ideal for speciality products and bold branding'],
            ['Colorblock', 'A striking theme ideal for high-end fashion'],
            ['Publisher', 'An avant-garde theme inspired by independent studios and publishers'],
            ['Ride', 'A distinct, dynamic theme that champions the world of sports'],
            ['Trade', 'A professional theme specifically designed for wholesale'],
            ['Atelier', 'A luxurious, handcrafted shopping experience with calming elegance'],
            ['Dwell', 'A warm, inviting space where customers love to dwell'],
            ['Fabric', 'A versatile, modern storefront with bold, casual appeal'],
            ['Heritage', 'Tell an authentic story with rich visuals and immersive experiences'],
            ['Pitch', 'Bright, beautiful, enticing layouts for a bold pitch'],
            ['Ritual', 'Bold luxury and designer-inspired aesthetics'],
            ['Savor', 'A tasteful theme that brings spice and brightness to any brand'],
            ['Tinker', 'A smart, modern storefront that showcases your creative vision'],
            ['Vessel', 'Sophisticated warmth that turns shoppers into loyal customers']
          ]
        }
      },
      {
        id: 'features',
        h2: 'What features do the free Shopify themes include?',
        content: `The Theme Store's feature filter, checked on 1 December 2026, shows how many of the 24 free themes include each feature. All 24 list a mega menu and a sticky header. Color swatches and swatch filters are listed on 23. Stock counter is on 13, quick view on 11, and account menu, EU translations, in-menu promos, infinite scroll and Sign in with Shop on 10 each. Combined listing is on 7, quantity pricing on 3 and quick order list on 1.

Some features show zero free themes in the filter: age verifier, countdown timer, before and after image slider, back-to-top button, breadcrumbs and right-to-left support. If you need one of those, you will need a paid theme, an app or custom code.

On catalog size, the filter tags 20 free themes for some products (11 to 100+), 3 for lots of products (500+) and 1 for a few products (2 to 10). Dawn's listing shows the detail for one theme: features such as quick buy, cart notes, in-store pickup, cross-selling, size chart, image zoom, product videos, enhanced search and product filtering.`
      },
      {
        id: 'best',
        h2: 'Which free Shopify theme is best for your store?',
        content: `There is no single best free Shopify theme. Pick the one whose layout matches how your buyers shop, then judge it on mobile speed and clarity, not on the demo photos. Shopify's help center says most new stores start with Horizon, so many merchants never need to change.`,
        list: [
          'One hero product or a small range: Horizon, Dawn or Spotlight keep the page simple and fast to set up.',
          'Products that need a lot of explanation, such as skincare or supplements: Sense or Rise, which Shopify describes as detail-focused.',
          'Fashion and lifestyle: Colorblock, Fabric or Refresh for bolder visual branding.',
          'Handmade, art and makers: Craft, Origin or Studio.',
          'Food and drink: Crave, Taste or Savor.',
          'Wholesale and B2B buyers: Trade, which Shopify describes as designed for wholesale.',
          'Sports and outdoor: Ride.'
        ]
      },
      {
        id: 'vs-paid',
        h2: 'Free vs paid Shopify themes: when should you pay?',
        content: `Free themes are not a cheap version. They are built by Shopify, and Shopify's help center says help with customizations for free themes is supported by Shopify. Paid themes come from third-party designers and are licensed to the store you buy them for; Shopify notes that unlicensed themes are not eligible for support or updates. You can try a paid theme in the editor before buying, but you must buy it before you publish it.

Pay for a theme when it has a specific feature you need and cannot easily add, such as one of the features the free filter shows at zero, or a layout built for your exact catalog. Do not pay because a demo looks nicer. Demo stores use professional photography and copy; your results depend far more on your images, offer and product page content.`,
        table: {
          headers: ['Factor', 'Free Shopify themes', 'Paid themes'],
          rows: [
            ['Price', 'Free', 'One-time price set by the designer'],
            ['Designer', 'Shopify', 'Third-party theme designers'],
            ['Support', 'Customization help supported by Shopify', 'From the theme designer, for licensed stores'],
            ['Choice', '24 themes when checked', 'Over 1,300 themes when checked'],
            ['Best for', 'Most new and growing stores', 'Stores needing a specific feature or layout']
          ]
        }
      },
      {
        id: 'install',
        h2: 'How to add and test a free Shopify theme',
        content: `Shopify's help center (checked on 1 December 2026) says stores on the Basic, Grow and Advanced plans can add up to 20 themes, Shopify Plus up to 100, and stores on the Starter or Retail plans can only use Spotlight. Only one theme can be published at a time. Shopify also lets eligible stores generate up to three free personalized themes with AI from the Shopify app or a mobile browser.`,
        list: [
          '1. Back up your current theme by duplicating it on the Themes page.',
          '2. Add the free theme from the Theme Store or from your Shopify admin.',
          '3. Customize it in the theme editor with your real images, copy and menus.',
          '4. Check the home page, a collection page, a product page and the cart on a phone.',
          '5. Share a preview link with a few customers or team members for feedback.',
          '6. Reinstall your apps\' theme blocks and check reviews, upsells and tracking still work.',
          '7. Publish, then compare conversion rate and AOV against the old theme for at least two weeks.'
        ]
      },
      {
        id: 'who-for',
        h2: 'Who should use a free Shopify theme?',
        content: `Almost every new store, and many established ones. A free theme, set up well, is enough to test products, run paid traffic and reach strong conversion rates. In our own work, the gains come from product page content, offers, speed and trust, not from the theme's price tag.

Consider a paid theme or custom work when you need a feature the free themes lack, when you have outgrown the layout, or when your brand needs a look the free options cannot reach. A Shopify agency or ecommerce CRO agency can customize a free theme first, which is usually cheaper than replacing it.`
      }
    ],
    faqs: [
      { question: 'What features do Shopify\'s free themes include?', answer: 'In the Theme Store feature filter, checked on 1 December 2026, all 24 free themes listed a mega menu and a sticky header, and 23 listed color swatches and swatch filters. A stock counter was on 13 and quick view on 11. So the basics are covered on almost every free theme; check the filter for the less common features before you choose.' },
      { question: 'How many free Shopify themes are there?', answer: 'When we checked the Shopify Theme Store on 1 December 2026, the free filter showed 24 themes, all designed by Shopify. The paid filter showed 1,371. Shopify adds and retires themes over time, so check the Theme Store with the price filter set to free for the current list before you decide.' },
      { question: 'What is the best free Shopify theme?', answer: 'It depends on your catalog and buyers. Horizon is the default for most new stores, Dawn is a clean minimalist option, Sense and Rise suit products that need detailed pages, and Trade is designed for wholesale. Judge any theme on mobile speed, product page clarity and how easily you can update it, not on demo photos.' },
      { question: 'Are free Shopify themes good enough for a serious brand?', answer: 'Yes, for most brands. They are designed and updated by Shopify, and every free theme lists features such as mega menu and sticky header, with color swatches on almost all of them. Conversion depends far more on images, copy, offer and speed. Pay for a theme only when you need a feature the free ones lack.' },
      { question: 'Can I switch from a free theme to a paid theme later?', answer: 'Yes. You can add several themes to your store and preview them before publishing, and only one is live at a time. Plan the switch carefully: rebuild key pages, re-add app blocks and check tracking. Shopify notes that you must buy a paid theme before you publish it, and the license covers one store.' },
      { question: 'Do free Shopify themes get updates?', answer: 'Yes. Shopify publishes new versions of its themes. Dawn, for example, listed version 16.2.0 dated November 16, 2026 when we checked. Updates are not applied automatically to a customized theme in every case, so review the update notes and test on a copy of your theme before publishing.' },
      { question: 'Which free Shopify theme is fastest?', answer: 'Shopify does not publish a speed ranking for its free themes on the Theme Store. Speed depends mostly on what you add: image sizes, video, apps and custom code. Pick a theme with the layout you need, keep sections and apps lean, compress images and test your real product pages on a phone.' }
    ]
  },

  // 6. Shopify dropshipping apps
  {
    slug: 'shopify-dropshipping-apps',
    title: 'Shopify Dropshipping Apps Compared: Features and Published Pricing',
    titleTag: 'Shopify Dropshipping Apps Compared | Brand Scaling',
    metaDescription: 'Shopify dropshipping apps compared from their App Store listings: DSers, Zendrop, AutoDS, Spocket, Syncee, Printful, Printify and Shopify Collective.',
    primaryKeyword: 'shopify dropshipping apps',
    secondaryKeywords: ['best dropshipping apps for shopify', 'dropshipping app shopify', 'dsers vs zendrop', 'free dropshipping apps shopify', 'print on demand apps shopify'],
    publishDate: '2026-12-01',
    updatedDate: '2026-12-01',
    readTime: '10 min read',
    category: 'Growth Channels',
    relatedLinks: [
      { href: '/compare/zendrop-review', title: 'Zendrop Review', text: 'What Zendrop does, its plans and its limits.' },
      { href: '/compare/autods-pricing', title: 'AutoDS Pricing', text: 'AutoDS plans explained from its own pages.' },
      { href: '/glossary/shopify-terms', title: 'What Is Shopify Collective?', text: 'Selling other Shopify brands\' products.' },
      { href: '/blog/best-dropshipping-suppliers', title: 'Best Dropshipping Suppliers', text: 'Where the products behind these apps come from.' },
      { href: '/for/dropshipping', title: 'Dropshipping Ads Agency', text: 'Paid ads for dropshipping stores ready to scale.' }
    ],
    author,
    directAnswer: 'Shopify dropshipping apps connect your store to suppliers, import products and send orders for fulfillment. Popular options on the Shopify App Store include DSers, Zendrop, AutoDS, Spocket and Syncee for general products, Printful and Printify for print on demand, and Shopify Collective for other Shopify brands. Most have a free plan or trial.',
    definitionBox: {
      term: 'Dropshipping app',
      definition: 'A Shopify app that lets you list a supplier\'s products in your store and passes each order to that supplier, who ships it to your customer. Most also sync stock, prices and tracking numbers.'
    },
    tableOfContents: [
      { id: 'what', text: 'What do Shopify dropshipping apps do?' },
      { id: 'compare', text: 'Shopify dropshipping apps compared' },
      { id: 'general', text: 'General product apps: DSers, Zendrop, AutoDS, Spocket, Syncee' },
      { id: 'pod', text: 'Print on demand apps: Printful and Printify' },
      { id: 'collective', text: 'Shopify Collective vs third-party dropshipping apps' },
      { id: 'choose', text: 'How to choose a Shopify dropshipping app' },
      { id: 'who-for', text: 'Who are these apps for?' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'what',
        h2: 'What do Shopify dropshipping apps do?',
        content: `A dropshipping app does four jobs: it gives you a catalog of supplier products, imports chosen products into your Shopify store, forwards each order to the supplier, and syncs tracking, stock and price changes back. The apps differ in where their suppliers are, how much they automate, and how they charge.

All facts below come from each app's Shopify App Store listing, checked on 1 December 2026. Brand Scaling has not tested these apps first-hand for this article. Prices are quoted as published in USD; the listings say recurring charges are billed every 30 days, and some apps bill product and shipping costs separately. Plans change often, so confirm on the listing before you install. We do not include star ratings.`
      },
      {
        id: 'compare',
        h2: 'Shopify dropshipping apps compared',
        content: `This table summarizes each listing. "Free plan" means the listing shows a free tier; it does not include the cost of products and shipping.`,
        table: {
          headers: ['App', 'Focus (per listing)', 'Free option', 'Paid plans as listed', 'Trial'],
          rows: [
            ['DSers', 'AliExpress, 1688, Alibaba and TikTok product sourcing and bulk ordering', 'Basic plan free', 'Advanced $19.90/month, Pro $49.90/month', '14-day free trial on paid plans'],
            ['Zendrop', 'AI product finding, US and global suppliers, POD, custom packaging, 3PL', 'Free plan (no linked products)', 'Beginner $29, Pro $49, Plus $79 per month', 'Not stated on plan cards'],
            ['AutoDS', 'Product research, import from 1,000+ suppliers, order management', 'No free plan listed', 'Import 200 $26.90, Starter 500 $39.90, Advanced 1K $66.90 per month', '3-day free trial'],
            ['Spocket', 'US and EU suppliers, AliExpress, POD, branded invoicing', 'Free plan', 'Starter $39.99, Pro $59.99, Empire $99.99 per month', '7-day free trial on paid plans'],
            ['Syncee', 'Vetted US, CA, EU, UK and Brazil suppliers with an AI agent', 'Free plan (25 products)', 'Basic $39.99, Pro $59.99, Business $99.99 per month', '3-day free trial'],
            ['Printful', 'Print on demand and embroidery, in-house production', 'Free to install', 'Growth $24.99/month', 'Not stated'],
            ['Printify', 'Print on demand through a network of print providers', 'Free plan', 'Premium $39/month', 'Not stated'],
            ['Shopify Collective', 'Products from other Shopify brands; suppliers ship', 'Free', 'None listed', 'Not applicable']
          ]
        }
      },
      {
        id: 'general',
        h2: 'General product apps: DSers, Zendrop, AutoDS, Spocket, Syncee',
        content: `These five cover most general dropshipping stores. The main difference is where products ship from and what the paid plans unlock.`,
        subsections: [
          {
            h3: 'DSers',
            content: `DSers describes itself as an AI-automated dropship solution for AliExpress, 1688, Alibaba and TikTok products. The free Basic plan includes product recommendations, one-click listing with auto-pricing, bulk ordering and tracking sync. Advanced adds cost-change alerts, automatic price updates and a branded tracking page. Pro adds AI supplier selection and mapping, multi-store and multi-supplier management and 24/7 live support. The listing notes an extra fee if products exceed the plan's limit. It launched on the App Store on October 26, 2018.`
          },
          {
            h3: 'Zendrop',
            content: `Zendrop lists a catalog of 1M+ items from US and global suppliers, AI product finding, AI ad generation, automated fulfillment, print on demand, custom packaging and 3PL. Plans are tiered by linked products: the free plan allows none, Beginner 1 to 20, Pro 21 to 100 and Plus 101 or more. The listing warns that external charges may be billed by Zendrop separately from your Shopify invoice. See our Zendrop review for more detail.`
          },
          {
            h3: 'AutoDS',
            content: `AutoDS lists product sourcing from US and EU suppliers, one-click import, order fulfillment, custom branding, product image editing and an AI store builder. Plans are tiered by how many products you can import: 200, 500 or 1,000. The listing says a hand-picked winning products selection costs $14.97, while the full marketplace is free. Our AutoDS pricing page breaks the plans down.`
          },
          {
            h3: 'Spocket',
            content: `Spocket focuses on suppliers in the USA, UK, Europe, Canada, Brazil and India, plus AliExpress and other marketplaces. Its paid plans list a 0% transaction fee and unlimited orders, with Pro adding branded invoicing and supplier chat, and Empire adding eBay dropshipping. The free plan lists 24/7 chat support. The listing warns that external charges may be billed separately.`
          },
          {
            h3: 'Syncee',
            content: `Syncee connects stores with vetted suppliers in the US, Canada, EU, UK and Brazil and includes an AI agent that finds products from a description. Plans are tiered by products you can import: 25 on the free plan, then 100, 250 and 10,000. Paid plans list a 0% transaction fee. The listing carries Shopify's Built for Shopify badge, which Shopify describes as meeting its highest standards for performance, design and integration.`
          }
        ]
      },
      {
        id: 'pod',
        h2: 'Print on demand apps: Printful and Printify',
        content: `Print on demand apps are dropshipping for products made to order with your designs. You pay nothing for stock; the app charges for production and shipping when an order comes in.

Printful lists in-house production, 607 custom products on its free plan, automatic fulfillment and a free design maker and mockup generator. Its Growth plan, listed at $24.99 a month, offers discounts such as up to 33% off product pricing, and the listing says it becomes free once you reach $12K in yearly sales. Printify lists over 1,300 products through a global network of print providers. Its free plan allows 5 stores, and Premium at $39 a month adds up to 33% off products and 10 stores per account.

Choose Printful if you want production in its own facilities and one consistent quality standard. Choose Printify if you want a wider product range and the option to compare print providers.`
      },
      {
        id: 'collective',
        h2: 'Shopify Collective vs third-party dropshipping apps',
        content: `Shopify Collective is Shopify's own option, listed as free and developed by Shopify. Instead of overseas suppliers, it lets you import products from eligible Shopify brands, with real-time sync of details, pricing and inventory. Suppliers fulfill the orders, payments are processed when they ship, and returns can be automated. The listing launched on April 28, 2025.

The trade-off is range and margin. Third-party apps give access to very large catalogs and lower product costs, which suits testing many products. Collective gives you products from established brands with domestic shipping and less risk of quality complaints, but fewer products and less room to set your own margin. Many stores use Collective to add complementary products, and a third-party app for their core range.`,
        table: {
          headers: ['Factor', 'Shopify Collective', 'Third-party apps (DSers, Zendrop, AutoDS and others)'],
          rows: [
            ['Suppliers', 'Eligible Shopify brands', 'Marketplaces and supplier networks, often overseas'],
            ['Cost to install', 'Free', 'Free plan or trial, then monthly plans'],
            ['Range', 'Smaller, brand-led', 'Very large catalogs'],
            ['Brand control', 'Products carry the supplier brand', 'Some apps offer custom branding and packaging'],
            ['Best for', 'Adding trusted complementary products', 'Testing and selling a core product range']
          ]
        }
      },
      {
        id: 'choose',
        h2: 'How to choose a Shopify dropshipping app',
        content: `Choose the supplier first and the software second. The app only matters if the products, shipping times and quality are right for your buyers.`,
        list: [
          '1. Decide where your customers are and how fast they expect delivery.',
          '2. Shortlist apps whose suppliers ship from or near those markets.',
          '3. Check the plan limits that matter to you: linked or imported products, stores and order volume.',
          '4. Add product and shipping costs to the monthly fee to get a true cost per order.',
          '5. Order samples of your top products to check quality, packaging and delivery time.',
          '6. Test order sync, tracking updates and refunds with a real order before you run ads.',
          '7. Check what branding the supplier allows, such as invoices, inserts or packaging.',
          '8. Re-check pricing on the App Store listing, since plans change often.'
        ]
      },
      {
        id: 'who-for',
        h2: 'Who are these apps for?',
        content: `Free plans suit new store owners testing products with little budget. Paid plans with automation suit stores already getting regular orders, where price and stock sync save real time. Print on demand apps suit creators and brands built around designs. Shopify Collective suits established stores adding complementary products from other brands.

Whatever app you pick, the products still need to sell. Our dropshipping ads agency service works with stores that already have a proven product and want to scale it on Meta and TikTok. If you are still choosing products, read our guide to the best dropshipping suppliers and our product research tool reviews first.`
      }
    ],
    faqs: [
      { question: 'What is the best Shopify dropshipping app?', answer: 'It depends on your suppliers and market. DSers is built around AliExpress and 1688, Spocket and Syncee focus on US and EU suppliers, Zendrop and AutoDS bundle product research with fulfillment, and Printful and Printify handle print on demand. Choose the supplier network that fits your customers first, then compare plan limits on each App Store listing.' },
      { question: 'Are there free dropshipping apps for Shopify?', answer: 'Yes. When we checked on 1 December 2026, DSers, Spocket and Syncee listed free plans, Zendrop listed a free plan that allows no linked products, Printful and Printify were free to install, and Shopify Collective was free. You still pay for products and shipping on each order, and free plans have limits on products or features.' },
      { question: 'Can I use more than one dropshipping app on Shopify?', answer: 'Yes, many stores do, for example one app for general products and a print on demand app for custom designs, or Shopify Collective alongside a third-party app. Keep each product linked to one supplier, watch for duplicate fulfillment, and check that tracking syncs correctly for orders that contain items from different apps.' },
      { question: 'Do dropshipping apps charge transaction fees?', answer: 'It varies. Spocket and Syncee list a 0% transaction fee on their paid plans. Others charge through monthly plans, usage limits or product costs. Some listings, including Zendrop and Spocket, warn that external charges may be billed by the app separately from your Shopify invoice. Read each listing\'s pricing section before installing.' },
      { question: 'What is the difference between DSers and Zendrop?', answer: 'Per their listings, DSers centers on AliExpress, 1688, Alibaba and TikTok sourcing with a free Basic plan and paid plans for automation. Zendrop centers on its own catalog of 1M+ items with US and global suppliers, plus print on demand, custom packaging and 3PL, with plans tiered by linked products. Our Zendrop review covers it in more depth.' },
      { question: 'Is Shopify Collective a dropshipping app?', answer: 'It works in a similar way. Shopify Collective lets you import products from eligible Shopify brands into your store, and the supplier fulfills each order. The difference is that suppliers are other Shopify brands rather than overseas marketplaces, and inventory, pricing and details sync in real time. Shopify lists it as free on the App Store.' }
    ]
  }
];
