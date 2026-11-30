// Blog batch 12 (30 Nov 2026): question and problem guides from the DEVSYNX site build
// ("how long it takes" and "what to check when sales drop"). Platform facts cite Meta's own help
// pages (src/data/blogSources.js); results quoted link to published Brand Scaling case studies.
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
    slug: 'how-long-do-facebook-ads-take-to-work',
    title: 'How Long Do Facebook Ads Take to Work for an Ecommerce Store?',
    titleTag: 'How Long Do Facebook Ads Take to Work? | Brand Scaling',
    metaDescription: 'How long Facebook ads take to work for ecommerce: the learning phase, the first 30 days, when to judge results and what slows them down.',
    primaryKeyword: 'how long do facebook ads take to work',
    secondaryKeywords: ['how long does it take for facebook ads to work', 'facebook ads learning phase how long', 'how long to run facebook ads before judging', 'when will my facebook ads start working'],
    publishDate: '2026-11-30',
    updatedDate: '2026-11-30',
    readTime: '8 min read',
    category: 'Meta Ads',
    relatedLinks: [
      { href: '/meta-ads-agency', title: 'Meta Ads Agency for Ecommerce', text: 'Have the account set up, tested and scaled for you.' },
      { href: '/blog/meta-ads-learning-phase', title: 'Meta Ads Learning Phase', text: 'What learning limited means and how to exit it.' },
      { href: '/tools/break-even-cpa-calculator', title: 'Break Even CPA Calculator', text: 'The number to judge your first results against.' },
      { href: '/blog/how-to-scale-facebook-ads', title: 'How to Scale Facebook Ads', text: 'What to do once the first ads work.' },
      { href: '/meta-ads-audit', title: 'Meta Ads Audit', text: 'Find out why an account is slow to work.' },
      { href: '/cases/dtc-case-study-16k-in-one-day', title: '$16K in One Day at 2.06x ROAS', text: 'A DTC case study where platform ROAS under-reported real sales.' }
    ],
    author,
    directAnswer: 'For an ecommerce store, Facebook ads usually need about one to two weeks for each new ad set to get through Meta\'s learning phase, and about 30 days of steady creative testing before you can judge the account fairly. Meta says an ad set needs about 50 optimisation events in a week to exit learning. Accounts with little budget, few purchases or poor tracking take longer.',
    definitionBox: {
      term: 'Learning phase',
      definition: 'The period after an ad set launches, or after a significant edit, when Meta\'s delivery system is still exploring who to show ads to. Results are less stable until the ad set gathers enough optimisation events.'
    },
    tableOfContents: [
      { id: 'timeline', text: 'A realistic timeline for the first 30 days' },
      { id: 'learning-phase', text: 'How long does the Facebook learning phase take?' },
      { id: 'when-to-judge', text: 'When should you judge Facebook ad results?' },
      { id: 'what-slows', text: 'What makes Facebook ads take longer to work?' },
      { id: 'speed-up', text: 'How to get results faster, step by step' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'timeline',
        h2: 'A realistic timeline for the first 30 days',
        content: `Facebook ads rarely work in the first few days, and that is normal. The account has to learn who buys, and you have to learn which creative sells. This is the timeline we plan around for a new or rebuilt ecommerce account.`,
        table: {
          headers: ['Period', 'What happens', 'What to watch'],
          rows: [
            ['Days 1 to 3', 'Ads launch and start spending; delivery is uneven', 'Tracking: purchases in Ads Manager match Shopify orders'],
            ['Days 3 to 14', 'Ad sets gather purchases and move through learning', 'Cost per purchase by ad, against your break-even CPA'],
            ['Days 14 to 30', 'First winners clear; new creative tested every week', 'Which concepts hold their cost as budget rises'],
            ['After 30 days', 'Budget moves to proven ads in steps', 'Blended revenue against total ad spend']
          ]
        }
      },
      {
        id: 'learning-phase',
        h2: 'How long does the Facebook learning phase take?',
        content: `Meta's help centre says an ad set exits the learning phase once it gets about 50 optimisation events (for a store, usually purchases) within a week of its last significant edit. How long that takes depends on budget and cost per purchase. An ad set spending $100 a day with a $40 cost per purchase gets about 17 purchases a week, so it may stay in learning, which Meta reports as "learning limited".

Significant edits, such as large budget changes, new creative in the ad set or a new optimisation event, can send an ad set back into learning. That is one reason to change budgets in steps and to test new creative in a separate campaign.`
      },
      {
        id: 'when-to-judge',
        h2: 'When should you judge Facebook ad results?',
        content: `Judge individual ads early and the account late. An ad that has spent one to two times your break-even cost per purchase without a sale is unlikely to become a winner, so cut it and move the budget. The account as a whole needs about 30 days of weekly testing before you know whether the product, offer and creative can scale, because the first ads you launch are rarely your best ones.

Always judge against your own break-even numbers, not against another brand's ROAS. A 2x ROAS can be profitable for one product and a loss for another.`
      },
      {
        id: 'what-slows',
        h2: 'What makes Facebook ads take longer to work?',
        content: `Most slow starts come from the same few causes.`,
        list: [
          'Broken or partial tracking, so Meta optimises on missing purchase data.',
          'Budget spread across many small ad sets, none of which gathers enough purchases.',
          'Too few genuinely different creatives, so the account cannot find new buyers.',
          'A product page that does not match the ad or loads slowly on mobile.',
          'Frequent large edits that keep resetting the learning phase.',
          'A margin so thin that almost any cost per purchase loses money.'
        ]
      },
      {
        id: 'speed-up',
        h2: 'How to get results faster, step by step',
        content: `You cannot skip learning, but you can stop wasting the first month. This is the order we work in for new clients, with tracking, offers and landing pages fixed in the first 14 days and weekly creative testing from the first month.`,
        list: [
          '1. Work out your break-even CPA and break-even ROAS before you spend.',
          '2. Install the Meta pixel and Conversions API and check purchases against Shopify orders.',
          '3. Launch a small number of broad campaigns, so each ad set can gather purchases.',
          '4. Test several genuinely different creatives per week, not small edits of one ad.',
          '5. Fix the product page the ads send traffic to: speed, proof and a clear offer.',
          '6. Raise budget on winners in steps rather than large jumps.'
        ]
      }
    ],
    faqs: [
      { question: 'How long should I run a Facebook ad before turning it off?', answer: 'Judge each ad on spend, not days. If an ad has spent one to two times your break-even cost per purchase without a sale, turn it off and move the budget to ads that are converting. An ad that is selling below your target cost per purchase should keep running even if it is only a few days old.' },
      { question: 'Why are my Facebook ads not getting sales after a week?', answer: 'The most common reasons are tracking that is not recording purchases, too little budget spread across too many ad sets, creative that does not stop the right people, or a product page that loses visitors. Check tracking against your real orders first, because every other decision depends on it.' },
      { question: 'Do Facebook ads need 50 conversions to work?', answer: 'Meta says an ad set needs about 50 optimisation events within a week to exit the learning phase. Ads can still sell before that, but results are less stable. If an ad set cannot reach that level, consolidate budget into fewer ad sets or optimise for an event that happens more often.' },
      { question: 'How much should I spend while Facebook ads are learning?', answer: 'Enough for each ad set to gather purchases at your expected cost. Multiply your break-even cost per purchase by the number of purchases you need to learn from, and keep enough in reserve to test several creatives. Spreading a small budget across many ad sets slows every one of them down.' },
      { question: 'Can an agency make Facebook ads work faster?', answer: 'An experienced Meta ads agency for ecommerce can avoid common setup mistakes, fix tracking quickly and bring a steady flow of new creative, which shortens the time to find winners. It cannot remove the learning phase. Be wary of anyone who promises results in the first few days.' }
    ]
  },
  {
    slug: 'shopify-sales-dropped',
    title: 'Shopify Sales Dropped? A Step-by-Step Checklist to Find the Cause',
    titleTag: 'Shopify Sales Dropped? Diagnostic Checklist | Brand Scaling',
    metaDescription: 'Shopify sales dropped? Work through tracking, traffic, conversion rate, order value and ads in order to find the cause before you change anything.',
    primaryKeyword: 'shopify sales dropped',
    secondaryKeywords: ['why did my shopify sales drop', 'shopify sales down', 'sudden drop in shopify sales', 'shopify conversion rate dropped'],
    publishDate: '2026-11-30',
    updatedDate: '2026-11-30',
    readTime: '9 min read',
    category: 'Shopify & CRO',
    relatedLinks: [
      { href: '/cro-agency', title: 'Ecommerce CRO Agency', text: 'Find and fix what stops visitors buying.' },
      { href: '/tools/conversion-rate-calculator', title: 'Conversion Rate Calculator', text: 'See what a change in conversion rate is worth.' },
      { href: '/meta-ads-audit', title: 'Meta Ads Audit', text: 'Check the ad account when paid traffic is the cause.' },
      { href: '/blog/shopify-conversion-rate-optimization', title: 'Shopify CRO Tips', text: 'A 10-point conversion checklist.' },
      { href: '/glossary/creative-fatigue', title: 'Creative Fatigue', text: 'The most common cause of falling paid sales.' },
      { href: '/cases/dtc-case-study-16k-in-one-day', title: '$16K in One Day at 2.06x ROAS', text: 'Why platform numbers can under-report what the store actually sold.' }
    ],
    author,
    directAnswer: 'When Shopify sales drop, break revenue into its three parts before changing anything: sessions, conversion rate and average order value. Revenue equals sessions times conversion rate times order value, so whichever part fell points to the cause. Check tracking and site errors first, then traffic by channel, then the store\'s conversion funnel, then ads and creative fatigue.',
    definitionBox: {
      term: 'Revenue equation',
      definition: 'Revenue = sessions x conversion rate x average order value. Splitting a sales drop into these three parts shows whether the problem is traffic, the store or order size.'
    },
    tableOfContents: [
      { id: 'split', text: 'Step 1: split the drop into its three parts' },
      { id: 'checklist', text: 'The diagnostic checklist, in order' },
      { id: 'causes', text: 'Common causes and where they show up' },
      { id: 'what-not-to-do', text: 'What not to do while you diagnose' },
      { id: 'when-to-get-help', text: 'When to get outside help' },
      { id: 'faq-section', text: 'Frequently asked questions' }
    ],
    sections: [
      {
        id: 'split',
        h2: 'Step 1: split the drop into its three parts',
        content: `Compare the last 7 or 14 days with the period before, and with the same period last year if you have it. In Shopify analytics, look at sessions, conversion rate and average order value side by side.

If sessions fell, the problem is traffic. If sessions held but conversion rate fell, the problem is on the store or in the quality of the traffic. If both held but order value fell, look at offers, bundles and discounts. Most drops show up clearly in one of the three.`
      },
      {
        id: 'checklist',
        h2: 'The diagnostic checklist, in order',
        content: `Work through these in order. Each step rules out a cause before you spend time on the next.`,
        list: [
          '1. Check for site problems: a broken checkout, an app conflict, a theme update or an out-of-stock best seller.',
          '2. Check tracking: are orders in Shopify still showing as purchases in Meta, TikTok and Google? A tracking break can make ads cut spend.',
          '3. Split sessions by channel: paid social, search, email, direct. Find which one fell.',
          '4. For paid channels, check spend, cost per click and the age of your best ads.',
          '5. Check the conversion funnel: sessions that added to cart, reached checkout and completed checkout.',
          '6. Check mobile separately: most paid traffic is mobile, and mobile problems hide in blended numbers.',
          '7. Check order value: did a discount end, a bundle change or a high-value product sell out?',
          '8. Check the calendar: seasonality, a sale that ended, or a holiday the year before.'
        ]
      },
      {
        id: 'causes',
        h2: 'Common causes and where they show up',
        content: `Match what you see to the likely cause.`,
        table: {
          headers: ['What fell', 'Likely causes', 'Where to look first'],
          rows: [
            ['Sessions from paid social', 'Creative fatigue, budget cuts, tracking break, rising costs', 'Ads Manager: spend, frequency, ad age'],
            ['Sessions from search', 'Lost rankings, site changes, seasonality', 'Search Console: queries and pages'],
            ['Sessions from email', 'Flows paused, deliverability problems', 'Klaviyo: flow status, open and click rates'],
            ['Conversion rate', 'Broken checkout, slow mobile pages, stock-outs, weaker offer', 'Shopify conversion funnel, mobile test order'],
            ['Average order value', 'Discount or bundle ended, top product sold out', 'Shopify sales by product']
          ]
        }
      },
      {
        id: 'what-not-to-do',
        h2: 'What not to do while you diagnose',
        content: `Avoid changing several things at once. Pausing all ads, launching a site-wide discount and redesigning the product page in the same week makes it impossible to know what worked. Do not judge on one or two days of data either; daily numbers swing, especially at lower order volumes. Fix the clear problems first, such as a broken checkout or tracking, then change one thing at a time.`
      },
      {
        id: 'when-to-get-help',
        h2: 'When to get outside help',
        content: `If you have ruled out site problems and tracking and the drop is in conversion rate, an ecommerce CRO agency can research why visitors stop buying and test fixes. If the drop is in paid traffic, a Meta ads audit will show whether the cause is creative fatigue, account structure or tracking. Brand Scaling covers both in its free Brand Growth Audit. One clinical skincare store we work with reached a 5.25% store conversion rate in a $61,000 month after this kind of work.`
      }
    ],
    faqs: [
      { question: 'Why did my Shopify sales suddenly drop?', answer: 'Sudden drops usually have a simple cause: a broken checkout or app, a tracking break that made ads stop spending, a best seller going out of stock, or a promotion ending. Check those first. Gradual declines are more often creative fatigue, rising ad costs or a slow fall in conversion rate.' },
      { question: 'How do I know if the problem is my ads or my store?', answer: 'Compare sessions and conversion rate. If sessions from paid channels fell while conversion rate held, the problem is in the ads. If sessions held but conversion rate fell, the problem is on the store or in the quality of traffic. Check mobile conversion rate on its own, because blended figures can hide it.' },
      { question: 'Can creative fatigue cause a drop in Shopify sales?', answer: 'Yes, and it is one of the most common causes for brands that rely on Meta and TikTok. When the same ads run for weeks, frequency rises, costs climb and the account spends less efficiently, so fewer buyers reach the store. The fix is a steady flow of new creative tested every week.' },
      { question: 'How long should I wait before reacting to a sales drop?', answer: 'React at once to clear faults such as a broken checkout or tracking. For everything else, compare at least a week of data with the week before and the same period last year, so normal daily swings and seasonality do not lead you to change the wrong thing.' },
      { question: 'Does a drop in conversion rate always mean a store problem?', answer: 'No. Conversion rate also falls when traffic quality changes, for example when ads start reaching colder audiences or a cheaper traffic source grows. Check conversion rate by channel and by device before changing the store, so you fix the real cause.' }
    ]
  }
];
