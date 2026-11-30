// AEO and GEO blocks for the main landing pages (29 Nov 2026).
// Each page gets an answer-first "at a glance" facts table near the top of its guide section,
// written so a search engine or an AI assistant can quote one row without the rest of the page.
// Only facts already published on this site: the brand sentence (src/data/brandFacts.js),
// case studies with dashboard proof, and the engagement model stated in public/llms.txt.
// Merged into src/data/pages/service-upgrades.js, so React (<ServiceUpgrade />) and the
// prerendered HTML both show the same copy. Plain text only, no em dashes.

const UPDATED = 'Updated 29 November 2026 by Gaurav Kapoor, founder of Brand Scaling.';

// Rows shared by every page: who the agency is, where it is and how it works
const BASE_ROWS = [
  ['Agency', 'Brand Scaling (Brand Scaling Hacks LLC), a DTC marketing and ecommerce growth agency founded by Gaurav Kapoor, 12+ years in ecommerce since 2014'],
  ['Location', '27 W 24th Street, Suite 702, New York, NY 10010. Works with brands in the US, UK, Canada and Australia'],
  ['Who it is for', 'DTC and Shopify brands doing about $20K to $2M+ a month with proven demand, spending or ready to spend $10,000 to $20,000+ a month on ads'],
  ['How pricing works', 'A monthly fee quoted after a free Brand Growth Audit, plus the brand\'s own ad spend. No fixed public price list, because scope differs by brand']
];

export const LANDING_AEO = {
  '/': {
    quickAnswer: {
      question: 'What is a DTC marketing agency?',
      answer: 'A DTC marketing agency grows direct-to-consumer brands that sell online through their own store rather than through retailers. It runs paid ads on Meta, TikTok and Google, makes the ad creative, improves the store\'s conversion rate and builds email and SMS retention, and it is judged on revenue and profit per customer. Brand Scaling is a DTC marketing agency in New York for brands doing $20K to $2M+ a month.'
    },
    sections: [
      {
        id: 'brand-scaling-at-a-glance',
        h2: 'Brand Scaling at a glance',
        content: `The short version, for founders comparing agencies and for anyone who needs the facts in one place. ${UPDATED}`,
        table: {
          headers: ['Question', 'Answer'],
          rows: [
            ...BASE_ROWS,
            ['Services', 'Meta ads, TikTok ads and TikTok Shop, Google Shopping, direct-response ad creative, Shopify CRO and store builds, Klaviyo email and SMS'],
            ['Creative volume', '30 to 50+ new ad creatives a month, briefed from a 45+ cell hook and angle matrix'],
            ['First 14 days', 'Tracking, offers and landing pages are fixed first; weekly creative testing starts in the first month'],
            ['How results are reported', 'Shopify revenue, blended MER, new-customer CAC and contribution margin, not platform ROAS alone'],
            ['Published proof', '128 case studies on this site, for example $2.3M in sales at 11.6x ROAS on $200K Meta spend and $146,184 in 27 days at 3.64x ROAS']
          ]
        },
        links: [
          { href: '/case-studies', text: 'All case studies' },
          { href: '/services', text: 'All services' },
          { href: '/tools', text: 'Free ecommerce calculators' },
          { href: '/growth', text: 'Ecommerce growth agency' },
          { href: '/book', text: 'Book a Brand Growth Audit' }
        ]
      },
      {
        id: 'dtc-agency',
        h2: 'What a DTC agency does for an ecommerce brand',
        content: `A DTC agency works for brands that sell their own products direct to consumers, usually through a Shopify store. The job is to win new customers at a cost the margins can carry, and then bring them back. At Brand Scaling that means one team runs the paid ads, makes the creative, fixes the store pages the ads send traffic to, and builds the email and SMS that turn first orders into repeat orders.`
      },
      {
        id: 'dtc-ecommerce-agency',
        h2: 'DTC ecommerce agency: ads, store and retention in one team',
        content: `As a DTC ecommerce agency we treat the ad account and the store as one system. A winning ad sent to a slow mobile page loses money, and a great page with no new creative stops growing. So the same people who brief the ads also change the product page, the offer and the post-purchase flow, and every change is checked against Shopify revenue rather than one platform's dashboard.`
      },
      {
        id: 'dtc-growth-agency',
        h2: 'DTC growth agency: the order we fix things',
        content: `A DTC growth agency is judged on what it grows, so the order of work matters more than the number of tactics.`,
        list: [
          '1. Unit economics: margin per order and break-even ROAS, set before any budget increase.',
          '2. Tracking: Meta pixel and Conversions API checked against real Shopify orders.',
          '3. Store and offer: the pages, bundles and checkout the paid traffic lands on.',
          '4. Creative: 30 to 50+ new ads a month, tested every week.',
          '5. Scale: budget raised in steps, then TikTok and Google added once creative output is steady.',
          '6. Retention: Klaviyo flows that raise repeat purchases and lifetime value.'
        ]
      },
      {
        id: 'dtc-performance-agency',
        h2: 'DTC performance agency: how results are measured',
        content: `A DTC performance agency should be measured on numbers the brand can check itself. We report Shopify revenue, blended MER (total revenue divided by total marketing spend), new-customer CAC and contribution margin after ad spend. Platform ROAS is used to manage campaigns, not to judge the month, because each ad platform claims credit for some of the same sales.`
      },
      {
        id: 'dtc-agency-types',
        h2: 'DTC marketing agency, ecommerce growth agency or performance marketing agency?',
        content: `The three names overlap, and agencies use them loosely. What matters is what each one is paid to own. A performance marketing agency usually runs paid media only. An ecommerce growth agency owns the result across ads, creative, the store and retention. A DTC marketing agency is the same idea for brands that sell direct to consumers, with the store and the customer data as their own. Brand Scaling works as the second and third: one team for ads, creative, CRO and email.`,
        table: {
          headers: ['', 'Performance marketing agency', 'Ecommerce growth agency (DTC)'],
          rows: [
            ['Owns', 'Paid campaigns on one or more ad platforms', 'Revenue and profit across ads, creative, store and retention'],
            ['Creative', 'Often supplied by the brand', 'Made in-house and tested every week'],
            ['Store and CRO', 'Usually out of scope', 'Product pages, offers and checkout are part of the work'],
            ['Judged on', 'ROAS and CPA inside the ad platform', 'Shopify revenue, blended MER, new-customer CAC and margin'],
            ['Best for', 'Brands with a strong store and creative team', 'Brands that want one team accountable for growth']
          ]
        },
        links: [
          { href: '/blog/what-is-dtc-marketing', text: 'What is DTC marketing?' },
          { href: '/blog/dtc-growth-agency-vs-meta-ads-agency', text: 'DTC growth agency vs Meta ads agency' },
          { href: '/blog/performance-marketing-agency', text: 'How to choose a performance marketing agency' }
        ]
      },
      {
        id: 'published-results',
        h2: 'Published results from client ad accounts',
        content: `Every figure below is from a published case study with dashboard screenshots. Results depend on the product, margin, offer and budget, so treat them as examples of what the system has done, not a promise.`,
        table: {
          headers: ['Brand type', 'Published result'],
          rows: [
            ['DTC brand, full year', '$2.3M in sales at 11.6x ROAS on $200K Meta spend'],
            ['DTC ecommerce brand', '$376,000 in 25 days'],
            ['Fitness brand', '$307,950 in 30 days, 2,053 units'],
            ['Skincare brand', '$146,184 in 27 days at 3.64x ROAS, 957 orders'],
            ['Supplement brand', '$137,620 in one month at 3.89x ROAS'],
            ['Clinical skincare store', '5.25% store conversion rate in a $61,000 month']
          ]
        },
        links: [
          { href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas', text: '$2.3M at 11.6x ROAS' },
          { href: '/cases/376000-25-days-dtc-client-meta-ads', text: '$376,000 in 25 days' },
          { href: '/cases/307950-revenue-fitness-brand-2053-units-30-days', text: '$307,950 in 30 days' },
          { href: '/cases/skincare-case-study-146184-in-27-days', text: '$146,184 in 27 days' },
          { href: '/cases/supplement-case-study-137620-in-one-month', text: '$137,620 in one month' }
        ]
      }
    ],
    faqs: []
  },

  '/meta-ads-agency': {
    sections: [
      {
        id: 'meta-ads-agency-at-a-glance',
        h2: 'Our Meta ads agency at a glance',
        content: `What you get when Brand Scaling runs Facebook and Instagram ads for an ecommerce brand. ${UPDATED}`,
        table: {
          headers: ['Question', 'Answer'],
          rows: [
            ...BASE_ROWS,
            ['What we run', 'Facebook and Instagram prospecting and retargeting, Advantage+ shopping campaigns, Conversions API tracking and budget scaling'],
            ['Creative', '30 to 50+ new ad creatives a month from a 45+ cell hook and angle matrix, tested every week'],
            ['Bidding', 'Lowest cost for new tests, then cost caps or bid caps once cost per purchase is stable'],
            ['Reported on', 'Shopify revenue, blended MER and new-customer CAC checked against your break-even ROAS'],
            ['Published Meta results', '$2.3M at 11.6x ROAS on $200K spend; $146,184 in 27 days at 3.64x ROAS; $376,000 in 25 days']
          ]
        },
        links: [
          { href: '/cases/dtc-case-study-2-3m-sales-at-11-6x-roas', text: '$2.3M at 11.6x ROAS' },
          { href: '/meta-ads-audit', text: 'Meta ads audit' },
          { href: '/blog/meta-andromeda', text: 'Meta Andromeda explained' }
        ]
      },
      {
        id: 'what-a-meta-ads-agency-does',
        h2: 'What does a Meta ads agency for ecommerce do?',
        content: `A Meta ads agency for ecommerce plans, launches and scales Facebook and Instagram ads that sell products from your store. In practice the work is a weekly cycle, and the agency is only as good as the creative and the tracking behind it.`,
        list: [
          'Tracking: Meta pixel and Conversions API set up, deduplicated and checked against Shopify orders.',
          'Economics: break-even ROAS and target cost per purchase set from your real margins.',
          'Account structure: a small number of broad campaigns, with testing kept apart from scaling.',
          'Creative: new hooks, angles and formats every week, and fatigued ads replaced before costs rise.',
          'Bidding and budgets: lowest cost to learn, cost or bid caps to protect margin, budget raised in steps.',
          'Reporting: Shopify revenue, blended MER and new-customer CAC, not Meta-reported ROAS alone.'
        ]
      },
      {
        id: 'meta-andromeda-what-changed',
        h2: 'Meta Andromeda: what changed for ecommerce ad accounts',
        content: `Meta Andromeda is the AI retrieval system Meta uses to choose which ads could be shown to each person before the final auction ranking; Meta described it on its engineering blog in December 2024. For ecommerce brands, creative variety now decides reach. That is why we run fewer, broader campaigns with many genuinely different ads, rather than narrow audiences and near-duplicate creatives.`,
        links: [
          { href: '/blog/meta-andromeda', text: 'Meta Andromeda explained' },
          { href: '/blog/meta-ads-creative-testing', text: 'Creative testing framework' },
          { href: '/blog/meta-advantage-plus-guide', text: 'Advantage+ shopping campaigns' }
        ]
      }
    ]
  },

  '/shopify-agency': {
    sections: [
      {
        id: 'shopify-agency-at-a-glance',
        h2: 'Our DTC Shopify agency at a glance',
        content: `How Brand Scaling works on Shopify stores that are fed by paid ads. ${UPDATED}`,
        table: {
          headers: ['Question', 'Answer'],
          rows: [
            ...BASE_ROWS,
            ['What we build and fix', 'Product pages, landing pages for ads, offers and bundles, mobile speed, checkout and post-purchase upsells'],
            ['How it connects to ads', 'The same team runs the Meta, TikTok and Google ads, so each page is built around the ads that send traffic to it'],
            ['Platforms', 'Shopify and Shopify Plus, with Klaviyo for email and SMS'],
            ['Published store result', '5.25% store conversion rate in a $61,000 month for a clinical skincare store']
          ]
        },
        links: [
          { href: '/shopify-plus-agency', text: 'Shopify Plus agency' },
          { href: '/cro-agency', text: 'Ecommerce CRO agency' },
          { href: '/shopify-marketing-agency', text: 'Shopify marketing agency' }
        ]
      },
      {
        id: 'shopify-agency-services',
        h2: 'Shopify agency services for scaling brands',
        content: `What our Shopify experts work on, and when each one is the right starting point.`,
        table: {
          headers: ['Service', 'What it covers', 'Start here when'],
          rows: [
            ['Shopify CRO', 'Research-led tests on product pages, offers, bundles, cart and checkout', 'Traffic is steady but conversion rate or AOV is flat'],
            ['Store builds and redesigns', 'Theme builds and redesigns of the pages paid traffic lands on, mobile first', 'The store is slow, dated or does not match your ads'],
            ['Shopify migration', 'Moves from WooCommerce and other platforms, with a redirect map and tracking rebuilt before launch', 'Your platform is holding back speed, apps or checkout'],
            ['Shopify Plus', 'Growth, conversion and migration work for high-volume stores', 'You are on Plus or outgrowing standard Shopify'],
            ['Landing pages for ads', 'Pages built for one product, offer or angle from the ad account', 'Ads send cold traffic to generic product pages'],
            ['Post-purchase and retention', 'Upsells after checkout and Klaviyo flows', 'First orders are profitable but repeat rate is low']
          ]
        },
        links: [
          { href: '/cro-agency', text: 'Shopify CRO agency' },
          { href: '/shopify-migration-agency', text: 'Shopify migration agency' },
          { href: '/shopify-plus-agency', text: 'Shopify Plus agency' }
        ]
      },
      {
        id: 'shopify-agency-process',
        h2: 'How our Shopify agency process works',
        content: `Every engagement follows the same order, so the work that moves revenue most is done first.`,
        list: [
          '1. Brand Growth Audit: store speed, product pages, checkout, tracking and the ads that feed the store.',
          '2. Fix list: the changes ranked by expected revenue impact, with the first fixes live in the first 14 days.',
          '3. Build: pages and offers changed or rebuilt, mobile first, with tracking checked against Shopify orders.',
          '4. Test: one change at a time on the pages with the most paid traffic, judged on revenue per session.',
          '5. Scale: winning pages and offers rolled into the ad account, with a monthly review of conversion rate, AOV and margin.'
        ]
      },
      {
        id: 'shopify-agency-pricing',
        h2: 'Shopify agency pricing approach',
        content: `There are three different costs, and they should not be mixed up. Shopify charges for the platform plan. Builds and migrations are quoted as projects once the scope is clear. Ongoing growth and CRO work is a monthly fee quoted after the free Brand Growth Audit. We do not publish fixed prices because a migration from another platform and a product page rebuild are very different amounts of work.`
      },
      {
        id: 'shopify-agency-results',
        h2: 'Published results from DTC brands we work with',
        content: `Results with dashboard proof from published case studies. Each one links to the full case study.`,
        table: {
          headers: ['Brand', 'Result'],
          rows: [
            ['Clinical skincare store', '5.25% store conversion rate in a $61,000 month'],
            ['Skincare brand', '$146,184 in 27 days at 3.64x ROAS, 957 orders'],
            ['Fitness brand', '$307,950 in 30 days, 2,053 units']
          ]
        },
        links: [
          { href: '/cases/skincare-case-study-146184-in-27-days', text: '$146,184 in 27 days' },
          { href: '/cases/307950-revenue-fitness-brand-2053-units-30-days', text: '$307,950 in 30 days' },
          { href: '/tools/conversion-rate-calculator', text: 'Conversion rate calculator' }
        ]
      }
    ]
  },

  '/tiktok-ads-agency': {
    sections: [
      {
        id: 'tiktok-ads-agency-at-a-glance',
        h2: 'Our TikTok ads agency at a glance',
        content: `What Brand Scaling runs on TikTok for ecommerce brands. ${UPDATED}`,
        table: {
          headers: ['Question', 'Answer'],
          rows: [
            ...BASE_ROWS,
            ['What we run', 'In-feed ads, Spark Ads on creator and organic posts, and TikTok Shop with GMV Max where the product fits'],
            ['Creative', 'Native, creator-style video briefed from the same hook and angle matrix as Meta, with TikTok-specific openings'],
            ['When to start', 'Once Meta is stable and the brand can supply new creator video every week'],
            ['Reported on', 'Shopify or TikTok Shop revenue against break-even ROAS, plus blended MER across all channels']
          ]
        },
        links: [
          { href: '/tiktok-shop-agency', text: 'TikTok Shop agency' },
          { href: '/blog/tiktok-gmv-max', text: 'TikTok GMV Max guide' },
          { href: '/compare/meta-ads-vs-tiktok-ads', text: 'Meta ads vs TikTok ads' }
        ]
      }
    ]
  },

  '/growth': {
    sections: [
      {
        id: 'growth-engine-at-a-glance',
        h2: 'The ecommerce growth engine at a glance',
        content: `One team for ads, creative, the store and retention, measured on revenue and margin. ${UPDATED}`,
        table: {
          headers: ['Question', 'Answer'],
          rows: [
            ...BASE_ROWS,
            ['What the engine covers', 'Meta, TikTok and Google ads, direct-response creative, Shopify CRO and Klaviyo email and SMS'],
            ['Order of work', 'Tracking, offers and landing pages in the first 14 days; weekly creative testing from the first month; then budget scaling and new channels'],
            ['Creative volume', '30 to 50+ new ad creatives a month'],
            ['Reported on', 'Shopify revenue, blended MER, new-customer CAC and contribution margin'],
            ['Published proof', '$2.3M at 11.6x ROAS on $200K spend; $307,950 in 30 days for a fitness brand; $137,620 in one month at 3.89x ROAS for a supplement brand']
          ]
        },
        links: [
          { href: '/cases/307950-revenue-fitness-brand-2053-units-30-days', text: '$307,950 in 30 days, fitness' },
          { href: '/cases/supplement-case-study-137620-in-one-month', text: '$137,620 in one month, supplements' },
          { href: '/blog/dtc-growth-agency-vs-meta-ads-agency', text: 'Growth agency or Meta ads agency?' }
        ]
      }
    ]
  }
};

// Key-facts sections for the data-driven service pages (src/data/pages/services-*.js)
export const SERVICE_KEY_FACTS = {
  '/shopify-marketing-agency': [
    ['What it covers', 'Meta, TikTok and Google ads, ad creative, Klaviyo email and SMS, and the Shopify pages the ads send traffic to'],
    ['Who it is for', 'Shopify brands doing about $20K to $2M+ a month, spending or ready to spend $10K to $20K+ a month on ads'],
    ['Reported on', 'Shopify revenue, blended MER, new-customer CAC and contribution margin after ad spend'],
    ['Published result', '$146,184 in 27 days at 3.64x ROAS, 957 orders, for a skincare brand'],
    ['How to start', 'A free Brand Growth Audit of the ad account, creative, store and unit economics']
  ],
  '/cro-agency': [
    ['What it covers', 'Research, then tests on product pages, offers and bundles, landing pages for ads, mobile speed and checkout'],
    ['Who it is for', 'Shopify stores with enough paid traffic to test, usually spending $10K+ a month on ads'],
    ['How tests are chosen', 'From analytics, heatmaps, session recordings and customer research, ranked by expected revenue impact'],
    ['Published result', '5.25% store conversion rate in a $61,000 month for a clinical skincare store'],
    ['How to start', 'A free Brand Growth Audit, which includes the first list of conversion fixes']
  ],
  '/tiktok-shop-agency': [
    ['What it covers', 'TikTok Shop setup, product listings, affiliate creator outreach and samples, GMV Max and Spark Ads'],
    ['Who it is for', 'DTC brands with visual, giftable or impulse-friendly products and margin to pay creator commission'],
    ['Creative volume', '30 to 50+ new creatives a month across creators and brand content'],
    ['Reported on', 'GMV, ROI against break-even, creator output and the effect on Shopify and Amazon sales'],
    ['How to start', 'A free Brand Growth Audit, including whether TikTok Shop fits your product and margins']
  ],
  '/shopify-plus-agency': [
    ['What it covers', 'Paid ads, creative, conversion work and retention for high-volume Shopify Plus stores'],
    ['Who it is for', 'Shopify Plus brands that need growth work across channels, not only theme or app development'],
    ['Reported on', 'Shopify revenue, blended MER, new-customer CAC and contribution margin'],
    ['Example result', '$2.3M in sales at 11.6x ROAS on $200K Meta spend over a full year for a DTC brand (all published cases are on the case studies page)'],
    ['How to start', 'A free Brand Growth Audit of the ad account, creative, store and unit economics']
  ]
};

export function keyFactsSection(path) {
  const rows = SERVICE_KEY_FACTS[path];
  if (!rows) return null;
  return {
    id: 'key-facts',
    h2: 'Key facts',
    content: `The essentials in one table. ${UPDATED} Agency: Brand Scaling, 27 W 24th Street, Suite 702, New York, NY 10010; pricing is a monthly fee quoted after the free audit, plus your own ad spend.`,
    table: { headers: ['Question', 'Answer'], rows }
  };
}
