// Registry for the data-driven content pages (services, industries, tools, glossary,
// comparisons, benchmarks) and their hubs. One object per URL drives the React page
// (src/pages/ContentPage.jsx), the prerendered HTML, the JSON-LD and the sitemap.
import services1 from './pages/services-1.js';
import services2 from './pages/services-2.js';
import services3 from './pages/services-3.js';
import industry1 from './pages/industry-1.js';
import industry2 from './pages/industry-2.js';
import glossary from './pages/glossary.js';
import compareBenchmarks from './pages/compare-benchmarks.js';
import tools from './pages/tools.js';
import tools2 from './pages/tools-2.js';
import locationsUs from './pages/locations-us.js';
import locationsIntl from './pages/locations-intl.js';
import { keyFactsSection } from './pages/landing-aeo.js';
import kwCalculators from './pages/kw-calculators.js';
import kwServices from './pages/kw-services.js';
import KwTools1 from './pages/kw-tools-1.js';
import KwEcomCompare from './pages/kw-ecom-compare.js';
import KwTools2 from './pages/kw-tools-2.js';
import KwShopifyCompare from './pages/kw-shopify-compare.js';
import KwShopifyGlossary from './pages/kw-shopify-glossary.js';
import searchServices from './pages/search-services.js';
import { buildGlossaryGuides, mapGlossaryHref } from './pages/glossary-guides.js';
import locationsGlobal1 from './pages/locations-global-1.js';
import locationsGlobal2 from './pages/locations-global-2.js';
import locationsGlobal3 from './pages/locations-global-3.js';
import locationsGlobal4 from './pages/locations-global-4.js';
import locationsGlobal5 from './pages/locations-global-5.js';
import locationsGlobal6 from './pages/locations-global-6.js';
import locationsGlobal7 from './pages/locations-global-7.js';
import locationsGlobal8 from './pages/locations-global-8.js';

// Date each group of pages was published / last substantively updated (sitemap lastmod, schema dates)
export const CONTENT_PUBLISHED = '2026-11-05';

// Where each kind sits in the site: hub path and breadcrumb label
export const KIND_HUB = {
  service: { path: '/services', name: 'Services' },
  industry: { path: '/for', name: 'Industries' },
  tool: { path: '/tools', name: 'Free Tools' },
  glossary: { path: '/glossary', name: 'Glossary' },
  benchmark: { path: '/benchmarks', name: 'Benchmarks' },
  comparison: { path: '/services', name: 'Services' },
  location: { path: '/locations', name: 'Locations' }
};

const LEAF_PAGES_RAW = [...services1, ...services2, ...services3, ...industry1, ...industry2, ...glossary, ...compareBenchmarks, ...tools, ...tools2, ...kwCalculators, ...kwServices, ...KwTools1, ...KwEcomCompare, ...KwTools2, ...KwShopifyCompare, ...KwShopifyGlossary, ...searchServices]
  .map((p) => ({ ...p, published: p.published || CONTENT_PUBLISHED, updated: p.updated || CONTENT_PUBLISHED }))
  .map((p) => (p.path === '/tools/discount-break-even-calculator' || p.path === '/tools/profit-margin-calculator' ? { ...p, published: '2026-11-09', updated: p.updated > '2026-11-09' ? p.updated : '2026-11-09' } : p))
  .map((p) => (p.path === '/tools/tiktok-shop-break-even-roas-calculator' ? { ...p, published: '2026-11-12', updated: p.updated > '2026-11-12' ? p.updated : '2026-11-12' } : p))
  .concat([...locationsUs, ...locationsIntl, ...locationsGlobal1, ...locationsGlobal2, ...locationsGlobal3, ...locationsGlobal4, ...locationsGlobal5, ...locationsGlobal6, ...locationsGlobal7, ...locationsGlobal8].map((p) => ({ ...p, published: p.published || '2026-11-06', updated: p.updated || '2026-11-06' })))
  // AEO key-facts table first on the main lane service pages (29 Nov 2026)
  .map((p) => { const kf = keyFactsSection(p.path); return kf ? { ...p, updated: p.updated > '2026-11-29' ? p.updated : '2026-11-29', sections: [kf, ...(p.sections || [])] } : p; });

// 9 Dec 2026: single-term glossary pages are merged into guides; links to the old term URLs
// are mapped to the guide and de-duplicated.
const TERM_PAGES = LEAF_PAGES_RAW.filter((p) => p.kind === 'glossary' && p.term);
const LEAF_PAGES = [...LEAF_PAGES_RAW.filter((p) => !(p.kind === 'glossary' && p.term)), ...buildGlossaryGuides(TERM_PAGES)]
  .map((p) => ({ ...p, related: [...new Set((p.related || []).map(mapGlossaryHref))].filter((h) => h !== p.path) }));

const byKind = (kind) => LEAF_PAGES.filter((p) => p.kind === kind);
// First sentence of an answer; when it is only a word or two ("Yes."), the next sentence is added
const firstSentences = (t) => { const parts = String(t || '').split(/(?<=\.)\s/); return parts[0].length < 25 && parts[1] ? `${parts[0]} ${parts[1]}` : parts[0]; };
const card = (p) => ({ href: p.path, title: p.term ? `${p.term.name}${p.term.alternateName && p.term.alternateName !== p.term.name ? ` (${p.term.alternateName})` : ''}` : p.h1, text: p.term ? p.term.shortDefinition : firstSentences(p.quickAnswer.answer) });

/* -------------------------------------------------------------------------- */
/* Hubs                                                                        */
/* -------------------------------------------------------------------------- */

const HUBS = [
  {
    path: '/dropshipping',
    kind: 'hub',
    childKind: 'dropship-hub',
    childLabel: 'Dropshipping guides and tool reviews',
    primaryKeyword: 'dropshipping guides',
    titleTag: 'Dropshipping Guides and Tool Reviews | Brand Scaling',
    metaDescription: 'Dropshipping guides and tool reviews in one place: suppliers, AliExpress, eBay, TikTok, branded dropshipping, legal basics and product research tools.',
    h1: 'Dropshipping Guides and Tool Reviews',
    eyebrow: 'Dropshipping hub',
    quickAnswer: {
      question: 'Where should a new dropshipper start?',
      answer: 'Start with the product and the margin, not the store. Find a product that solves a clear problem and can be shown on video, check the supplier and shipping times, work out your break-even ROAS, then test it with a small ad budget. The guides below cover each step, and the reviews cover the tools people use for each one.'
    },
    intro: `This hub collects every dropshipping guide and tool review on Brand Scaling. The guides explain how dropshipping works on AliExpress, eBay and TikTok, how to choose suppliers, what is legal, and how to move from a generic store to a brand. The reviews describe the product research, supplier and attribution tools dropshippers use, based on each tool's own website and checked on 1 December 2026.

When a store has a proven product and wants to scale it with paid ads, our dropshipping store page explains how we run Meta and TikTok ads for stores at that stage.`,
    sections: [
      {
        id: 'start-here',
        h2: 'How do you start a dropshipping store, step by step?',
        content: `Most failed stores skip the order below. Each step links to the guide that covers it.`,
        list: [
          '1. Decide the model: generic dropshipping, branded dropshipping or a print on demand store.',
          '2. Find product ideas and test which ones can sell profitably.',
          '3. Choose suppliers, checking shipping times, quality and returns.',
          '4. Check the legal basics for selling and advertising in the US.',
          '5. Work out your break-even ROAS and break-even CPA before you spend on ads.',
          '6. Launch ads on Meta or TikTok with several creatives per product, and cut losers fast.'
        ]
      }
    ],
    faqs: [
      { question: 'Is dropshipping still worth it?', answer: 'It can be, for stores that pick products with real demand and enough margin to pay for ads, and that ship reliably. It is not a shortcut: most products fail testing, and slow shipping or poor quality leads to refunds and ad account problems. Read the guides on suppliers and winning products before you spend money.' },
      { question: 'Which dropshipping guide should I read first?', answer: 'If you have no store yet, start with how to start dropshipping for free, then product ideas and how to find winning products. If you already sell, read the supplier guides and branded dropshipping, which cover the changes that let a store grow past its first winning product.' },
      { question: 'Are the tool reviews based on testing?', answer: 'No. Each review says plainly that Brand Scaling has not tested the tool first-hand and that it is based on the tool\'s own website and public documentation as of 1 December 2026. They describe features, published pricing, limits and alternatives so you can shortlist tools before trying them.' },
      { question: 'Does Brand Scaling work with dropshipping stores?', answer: 'Yes, with stores that already have sales and want to scale them with paid ads. A large share of our published case studies come from dropshipping and general DTC stores. Stores that have not found a product yet usually get more from these free guides and calculators than from an agency.' }
    ],
    related: ['/for/dropshipping', '/case-studies/dropshipping-dtc', '/blog/how-to-find-winning-products', '/blog/facebook-ads-for-dropshipping', '/tools', '/tools/break-even-roas-calculator'],
    cta: { heading: 'Found a product that sells?', text: 'Book a free Brand Growth Audit. We review your store, ads and margins and show how to scale the product without losing money.' }
  },
  {
    path: '/for',
    kind: 'hub',
    childKind: 'industry',
    primaryKeyword: 'ecommerce marketing agency by industry',
    titleTag: 'Ecommerce Marketing Agency by Industry | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency by industry: how we run Meta, TikTok and Shopify growth for skincare, supplements, fashion, fitness and 11 more niches.',
    h1: 'Ecommerce Marketing Agency by Industry',
    eyebrow: 'Industries we scale',
    quickAnswer: {
      question: 'Does the industry change how an ecommerce brand should advertise?',
      answer: 'Yes. The channels stay similar, but the angles, proof, compliance rules, margins and buying cycle change by category. A supplement brand fights ad policy and repeat purchase economics, a fashion brand fights returns and sizing, a luxury brand fights trust. Each industry page below explains the playbook we run for that category.'
    },
    intro: `Brand Scaling works as an ecommerce marketing agency by industry: we run accounts across 30+ niches, and the way we run Meta ads, TikTok, creative and the Shopify store changes with the category. These industry pages explain what is different for each one: the angles that sell, the compliance traps, the unit economics and the proof we can show.\n\nWhere we have published case studies for a niche, the page links to them. Where we do not, the page says so and uses agency-wide numbers instead, so you always know what is a verified result and what is our process.`,
    sections: [],
    faqs: [
      { question: 'Which industries does Brand Scaling work with?', answer: 'We work with DTC ecommerce brands across 30+ niches. Our published case studies are strongest in dropshipping and general DTC, skincare and beauty, supplements, fashion and apparel, fitness and jewelry. We also run accounts in categories such as home, pet and wellness, and each industry page states clearly which results are published for that niche.' },
      { question: 'Do you need experience in my exact niche to scale my brand?', answer: 'It helps with angles and compliance, but the bigger drivers are creative volume, tracking and unit economics, which carry across categories. In the Brand Growth Audit we look at your margins, offer and current ads first, then tell you honestly whether our experience fits your category before you commit to anything.' },
      { question: 'What size of brand is a good fit?', answer: 'Most partner brands do about $20K to $2M+ a month in revenue, already have product-market fit and spend at least $10K to $20K a month on paid ads, or are ready to. Below that, the free calculators and guides on this site are usually a better first step than an agency retainer.' },
      { question: 'How do I start?', answer: 'Book a Brand Growth Audit. It is a 1-on-1 review of your ad account, creative, store and unit economics with Gaurav Kapoor. You leave with the three biggest bottlenecks and a 90-day plan for your category, whether or not you decide to work with us afterwards.' }
    ],
    related: ['/case-studies', '/services', '/meta-ads-agency', '/tools'],
    cta: { heading: 'Get a plan for your category', text: 'Book a Brand Growth Audit and we will map the angles, offer and budget steps that fit your niche and margins.' }
  },
  {
    path: '/tools',
    kind: 'hub',
    childKind: 'tool',
    primaryKeyword: 'free ecommerce calculators',
    titleTag: 'Free Ecommerce Calculators for DTC Brands | Brand Scaling',
    metaDescription: 'Free ecommerce calculators for DTC brands: break-even ROAS, TikTok Shop profit, MER, CAC, LTV, AOV, Meta ads budget and more. No signup, instant results.',
    h1: 'Free Ecommerce Calculators for DTC Brands',
    eyebrow: 'Free tools',
    quickAnswer: {
      question: 'Which ecommerce numbers should a DTC brand calculate first?',
      answer: 'Start with break-even ROAS, because it tells you the lowest return your ads can run at without losing money on each order. Then track MER for the whole business, CAC against first-order profit, and LTV to see how much a customer is worth over time. These free ecommerce calculators do each of these in seconds.'
    },
    intro: `These free ecommerce calculators are the same numbers we check in every Brand Growth Audit before we scale a single ad account. Each one runs in your browser, needs no signup and explains the formula, a worked example and what to do with the result.\n\nFor a full profit model with price, product cost, fees and CAC together, use the original ROAS calculator; the tools below each answer one specific question.`,
    sections: [
      {
        id: 'which-calculator',
        h2: 'Which calculator answers your question?',
        content: `Many searches name a calculation by a different name than the tool that does it. Use this table to find the right one; the full list with links follows below.`,
        table: {
          headers: ['If you want to work out', 'Use', 'What you get'],
          rows: [
            ['Ecommerce ROAS, or Facebook and Meta ROAS, with real profit', 'ROAS calculator (with profit model)', 'Break-even ROAS, profit per order and monthly profit from price, product cost, fees and CAC'],
            ['The lowest ROAS your ads can run at', 'Break-even ROAS calculator', 'Break-even ROAS from your margin, with the formula and a worked example'],
            ['Break-even ROAS for TikTok Shop orders', 'TikTok Shop break-even ROAS calculator', 'Break-even ROAS after the referral fee and affiliate commission'],
            ['Advertising to sales ratio (A/S ratio)', 'MER calculator', 'MER (revenue divided by marketing spend) and its inverse, the share of sales spent on ads'],
            ['Cost to win a new customer', 'CAC calculator', 'Customer acquisition cost to compare with first-order profit and LTV'],
            ['Daily ad budget for a revenue goal', 'Meta ads budget calculator', 'Daily spend, target CPA and weekly purchases needed'],
            ['Store conversion rate', 'Conversion rate calculator', 'Conversion rate from sessions and orders'],
            ['Whether a discount still makes money', 'Discount break-even calculator', 'Extra orders needed to make the same profit at a given discount'],
            ['ACoS from ROAS, or ROAS from ACoS', 'ROAS to ACoS calculator', 'ROAS, ACoS, break-even ACoS and break-even ROAS'],
            ['The most you can pay in ads per order', 'Break-even CPA calculator', 'Break-even CPA, target CPA for your profit goal and break-even ROAS'],
            ['Markup, margin or a price from a target markup', 'Markup calculator', 'Markup, gross margin, profit per unit and the price for your target markup'],
            ['Return on any investment', 'ROI calculator', 'ROI, net profit and return multiple'],
            ['Profit on an Amazon FBA product', 'FBA calculator', 'Referral fee, total Amazon fees, profit per unit and break-even ACoS'],
            ['Etsy fees and profit per sale', 'Etsy fee calculator', 'Listing, transaction, processing and Offsite Ads fees and your profit'],
            ['Stripe fees on a payment', 'Stripe fee calculator', 'Fee, net payout and what to charge to receive a set amount'],
            ['Click-through rate', 'CTR calculator', 'CTR, CPC and CPM from impressions, clicks and spend'],
            ['Cost per click and what a click is worth', 'CPC calculator', 'CPC, cost per purchase, ROAS and revenue per click']
          ]
        }
      }
    ],
    extraLinksFirst: true,
    extraLinks: [{ href: '/roas-calculator', title: 'ROAS calculator for ecommerce (with profit model)', text: 'For Meta, Facebook, TikTok and dropshipping stores: price, product cost, fees and CAC in one model, giving break-even ROAS, profit per order and monthly profit.' }],
    faqs: [
      { question: 'How do I convert ROAS to ACoS?', answer: 'Divide 1 by ROAS. A ROAS of 4x is an ACoS of 25%, and a ROAS of 2.5x is an ACoS of 40%. To check whether either is profitable, compare ACoS with your contribution margin before ads, which is your break-even ACoS. The ROAS to ACoS calculator does all three at once.' },
      { question: 'How do I convert ACoS to ROAS?', answer: 'Divide 1 by ACoS written as a decimal. An ACoS of 25% is 1 / 0.25, a ROAS of 4x. An ACoS of 40% is a ROAS of 2.5x, and an ACoS of 20% is a ROAS of 5x. The ROAS to ACoS calculator on this page converts in both directions.' },
      { question: 'How do I work out break-even ROAS for TikTok Shop?', answer: 'Break-even ROAS is the selling price divided by the profit per order before ads. On TikTok Shop, take the price and subtract product cost, shipping, the referral fee and any affiliate commission to get that profit. The TikTok Shop break-even ROAS calculator does this from your own numbers and shows profit per order.' },
      { question: 'Are these ecommerce calculators free?', answer: 'Yes. Every calculator on this page is free, runs in your browser and does not ask for an email. Nothing you type is stored or sent anywhere. They are built from the same formulas we use when we audit an ad account, and each page explains the maths so you can rebuild it in a spreadsheet.' },
      { question: 'Which calculator should I use before scaling Meta ads?', answer: 'Use the break-even ROAS calculator first, then the Meta ads budget calculator. Break-even ROAS tells you the floor your campaigns must stay above, and the budget calculator turns a revenue goal into the daily spend, target CPA and weekly purchases you need. Together they show whether a scaling plan is realistic.' },
      { question: 'What is the difference between ROAS and MER?', answer: 'ROAS measures revenue attributed to one channel or campaign divided by that channel\'s ad spend. MER divides total store revenue by total marketing spend across every channel, so it does not depend on attribution. We manage campaigns on ROAS and judge the business on MER, because platform attribution often over or under counts.' },
      { question: 'How accurate are the results?', answer: 'The maths is exact, but the result is only as good as the inputs. Use real numbers from Shopify and your ad accounts for the last 30 to 90 days, include shipping, fees and returns in your costs, and re-run the calculators whenever prices, margins or your channel mix change.' }
    ],
    related: ['/roas-calculator', '/glossary', '/blog/what-is-roas', '/meta-ads-agency'],
    cta: { heading: 'Want us to check your numbers?', text: 'Book a Brand Growth Audit and we will build your break-even ROAS, CAC and budget plan from your real ad account and Shopify data.' }
  },
  {
    path: '/glossary',
    kind: 'hub',
    childKind: 'glossary',
    primaryKeyword: 'ecommerce marketing glossary',
    titleTag: 'Ecommerce Marketing Glossary: DTC Terms | Brand Scaling',
    metaDescription: 'Ecommerce marketing glossary for DTC founders: MER, CAC, LTV, AOV, CPM, Advantage+, Conversions API and more, each with a plain definition and formula.',
    h1: 'Ecommerce Marketing Glossary for DTC Brands',
    eyebrow: 'Glossary',
    quickAnswer: {
      question: 'What ecommerce marketing terms should a DTC founder know?',
      answer: 'The core set is MER, ROAS, CAC, LTV, AOV, contribution margin and conversion rate for the economics, plus CPM, CPC and CTR for ad delivery, and Advantage+, Conversions API, attribution windows and creative fatigue for how Meta works today. The four guides below group these terms, each with a plain definition, the formula where one exists and an example.'
    },
    intro: `This ecommerce marketing glossary explains the terms we use every day when we run ads and stores for DTC brands. Each entry gives a one-line definition, the formula where there is one, a worked example and the decision the number should drive.\n\nThe terms link to the free calculators where you can work out your own numbers, and to the guides that go deeper.`,
    sections: [],
    extraLinks: [{ href: '/blog/what-is-roas', title: 'ROAS (Return on Ad Spend)', text: 'Revenue from ads divided by ad spend. The full guide covers the formula, benchmarks and break-even ROAS.' }],
    faqs: [
      { question: 'What is the most important metric for a DTC brand?', answer: 'There is no single metric, but contribution margin after ad spend comes closest, because it shows whether growth makes money. MER, CAC and break-even ROAS all feed into it. A brand can show a high ROAS and still lose money if product cost, shipping, fees and returns are not counted first.' },
      { question: 'What is the difference between CAC and CPA?', answer: 'CPA is the cost per acquisition a platform reports for a conversion event, usually a purchase, and it includes returning customers. CAC is what it costs to win a brand new customer, ideally including all marketing costs. CAC is the number to compare with first-order profit and LTV.' },
      { question: 'Why do Meta and Shopify show different numbers?', answer: 'They measure differently. Meta credits purchases within its attribution window after a click or view, models some conversions it cannot observe, and can count a sale another channel also claims. Shopify records actual orders. That is why we track MER from Shopify alongside platform ROAS and check the Conversions API setup.' },
      { question: 'Where can I calculate these metrics?', answer: 'Use the free tools hub. There are calculators for break-even ROAS, MER, CAC, LTV, AOV, Meta ads budget and conversion rate, plus the original ROAS calculator with a full profit model. Each one explains the formula and how to act on the result.' }
    ],
    related: ['/tools', '/blog/what-is-roas', '/roas-calculator', '/blog'],
    cta: { heading: 'Turn the metrics into a plan', text: 'In a Brand Growth Audit we calculate your real MER, CAC and break-even ROAS and show which lever moves profit fastest.' }
  },
  {
    path: '/benchmarks',
    kind: 'hub',
    childKind: 'benchmark',
    primaryKeyword: 'ecommerce benchmarks',
    titleTag: 'Ecommerce Benchmarks from Real Ad Accounts | Brand Scaling',
    metaDescription: 'Ecommerce benchmarks built from our own published case studies, starting with ROAS by niche: median, middle half and range, with every source linked.',
    h1: 'Ecommerce Benchmarks from Real Ad Accounts',
    eyebrow: 'Benchmarks',
    quickAnswer: {
      question: 'Where do these ecommerce benchmarks come from?',
      answer: 'Every number here comes from Brand Scaling\'s own published case studies, which show screenshots from real ad accounts and Shopify stores. Across the 25 case studies that state a ROAS, the median is 3.97x and the middle half sits between 3.61x and 4.39x. We do not repeat third-party survey statistics we cannot verify.'
    },
    intro: `Most ecommerce benchmarks online come from surveys or platform averages you cannot check. These ecommerce benchmarks are different: they are calculated from our own published case studies, and every figure links back to the case it came from.\n\nThe first report covers ROAS by niche. We will add CPM, conversion rate and CAC reports once we have enough consistently measured accounts to publish them honestly.`,
    sections: [
      {
        id: 'roas-by-niche',
        h2: 'Ecommerce ROAS benchmarks by niche',
        content: `ROAS from Brand Scaling case studies that publish one, grouped by niche. Ranges show the lowest and highest published figure in each group; every number links back to a case in the case study library. Across all 25 cases the median is 3.97x and the middle half sits between 3.61x and 4.39x.`,
        table: {
          headers: ['Niche', 'Published ROAS range', 'Where to see the cases'],
          rows: [
            ['Supplements', '3.89x to 4.51x', 'Supplement case studies'],
            ['Fashion and apparel', '3.56x to 5.49x', 'Fashion and jewelry case studies'],
            ['Jewelry', '4.43x (one case)', 'Fashion and jewelry case studies'],
            ['Fitness', '3.61x to 4.37x', 'Fitness and health case studies'],
            ['Skincare', '3.64x to 4.39x', 'Skincare and beauty case studies'],
            ['Dropshipping', '2.53x to 11.6x', 'Dropshipping and DTC store case studies'],
            ['General DTC', '2.06x to 3.8x', 'All case studies']
          ]
        }
      },
      {
        id: 'uk-roas',
        h2: 'What about average ROAS for UK ecommerce?',
        content: `We have one published UK result, a skincare brand that reached EUR 118,000 in its first month, and that post does not state a ROAS, so we do not publish a UK average. UK brands price with 20 percent VAT included, so calculate ROAS and break-even on revenue excluding VAT, or the number will look about a fifth better than it is. How we work with UK brands is on the London page.`
      },
      {
        id: 'method',
        h2: 'How the benchmarks are built',
        content: `We only use figures that appear in a published case study with a screenshot of the ad account or store. Where a case shows revenue and spend, we calculate ROAS from those two numbers. Cases without both numbers are left out rather than estimated.\n\nThe sample is our own client work, so it reflects brands that chose to scale with an agency and accounts that went well enough to publish. Treat the numbers as what good looks like for brands like these, not as an industry average.`,
        list: [
          '25 case studies with a stated ROAS',
          'Median ROAS 3.97x, middle half 3.61x to 4.39x',
          'Full range 2.06x to 11.6x',
          'Every figure links to its source case study'
        ]
      }
    ],
    faqs: [
      { question: 'What is a good ROAS for an ecommerce brand?', answer: 'It depends on your margin. A good ROAS is one comfortably above your break-even ROAS, which is 1 divided by your contribution margin before ads. In our published case studies the median is 3.97x, but a brand with 70% margins can be very profitable at 2x while a 30% margin brand loses money below 3.3x.' },
      { question: 'Why not use industry-wide benchmark reports?', answer: 'Many reports mix brands of every size, margin and attribution setup, and some cannot be checked at all. We prefer a smaller set of numbers we can prove with screenshots. When you compare yourself with any benchmark, compare against your own break-even ROAS and MER trend first.' },
      { question: 'Will you publish CPM, conversion rate and CAC benchmarks?', answer: 'Yes, once we have enough accounts measured the same way to publish them honestly. Until then, use the free conversion rate, CAC and Meta ads budget calculators to work from your own data, which is more useful for decisions than any average.' }
    ],
    related: ['/case-studies', '/blog/what-is-roas', '/tools/break-even-roas-calculator', '/glossary/attribution'],
    cta: { heading: 'See how your account compares', text: 'Book a Brand Growth Audit and we will compare your ROAS, MER and CAC with your own break-even point and with what we see across client accounts.' }
  },
  {
    path: '/locations',
    kind: 'hub',
    childKind: 'location',
    primaryKeyword: 'ecommerce marketing agency locations',
    titleTag: 'Ecommerce Marketing Agency Locations | Brand Scaling',
    metaDescription: 'Ecommerce marketing agency locations: our New York office plus remote work for DTC brands in the US, UK, Canada, Australia, Germany and the UAE.',
    h1: 'Ecommerce Marketing Agency Locations',
    eyebrow: 'Where we work',
    quickAnswer: {
      question: 'Where is Brand Scaling based, and which markets do you serve?',
      answer: 'Brand Scaling has one office, in New York at 27 W 24th Street, Suite 702. We run ads, creative and Shopify growth remotely for DTC brands across the United States, the United Kingdom, Canada, Australia, Germany and the United Arab Emirates. Each page below explains how we work with brands in that market, including time zones, currency, tax and privacy rules.'
    },
    intro: `These are the ecommerce marketing agency locations we serve. Our only office is in New York, and every other market is run remotely from there, with reporting and calls scheduled around your time zone.\n\nCountry pages cover the national rules, US state pages cover state sales tax and privacy rules, and city pages link back to them. Each page covers what actually changes for a DTC brand in that market: pricing with sales tax or VAT, consent rules that affect tracking, shipping expectations and the local sales calendar.`,
    sections: [],
    faqs: [
      { question: 'Do you only work with brands in these cities?', answer: 'No. These pages cover the markets we are asked about most. We work with DTC brands anywhere in the United States, the United Kingdom, Canada, Australia, Germany and the United Arab Emirates, all managed from our New York office. What matters more than the city is your margin, your offer and whether you are ready to spend at least $10K to $20K a month on ads.' },
      { question: 'Can I meet the team in person?', answer: 'Yes, in New York. Brand Growth Audits can be held at our office at 27 W 24th Street, Suite 702 by appointment. For every other market the audit and the ongoing work run over video calls, shared dashboards and written weekly reports, which is how most of our client relationships work anyway.' },
      { question: 'How do you handle time zones?', answer: 'We schedule a fixed weekly call in a slot that suits both sides and send written reports so nothing waits on a meeting. New York, Toronto and Miami share Eastern time, London overlaps with New York mornings, the US West Coast is three hours behind, and Sydney gets a report waiting each morning plus an early or late call. Berlin is six hours ahead of New York and Dubai eight or nine, so calls there sit in the New York morning.' }
    ],
    related: ['/contact', '/about', '/services', '/for'],
    cta: { heading: 'Book an audit from anywhere', text: 'Book a Brand Growth Audit at our New York office or on a video call, and get a 90-day plan for your market.' }
  }
];

const HUB_UPDATED = { '/benchmarks': '2026-11-09', '/tools': '2026-12-25', '/dropshipping': '2026-12-01', '/locations': '2026-12-11', '/services': '2026-12-09', '/glossary': '2026-12-09' };

// Cards for the /dropshipping hub: dropshipping guides (blog) and tool review pages
const DROPSHIP_GUIDES = [
  ['/blog/how-to-start-dropshipping-for-free', 'How to Start Dropshipping for Free', 'What is free, what is not, and the first steps.'],
  ['/blog/product-ideas', 'Product Ideas to Sell Online', 'Ideas and a process to test them.'],
  ['/blog/how-to-find-winning-products', 'How to Find Winning Products', 'The research and testing process behind real stores.'],
  ['/blog/best-dropshipping-suppliers', 'Best Dropshipping Suppliers', 'Supplier types and how to choose one.'],
  ['/blog/dropshipping-suppliers-usa', 'Dropshipping Suppliers USA', 'US-based options and how to compare them.'],
  ['/blog/aliexpress-dropshipping', 'AliExpress Dropshipping', 'How it works and how to do it well.'],
  ['/blog/ebay-dropshipping', 'eBay Dropshipping', 'What eBay allows and how to do it right.'],
  ['/blog/tiktok-dropshipping', 'TikTok Dropshipping', 'Selling with TikTok ads and TikTok Shop.'],
  ['/blog/branded-dropshipping', 'Branded Dropshipping', 'Moving from generic products to a brand.'],
  ['/blog/is-dropshipping-legal', 'Is Dropshipping Legal?', 'General information on the rules that apply.'],
  ['/blog/shopify-dropshipping-apps', 'Shopify Dropshipping Apps', 'Apps compared by features and published pricing.'],
  ['/blog/facebook-ads-for-dropshipping', 'Facebook Ads for Dropshipping', 'Running dropshipping ads that scale.']
].map(([href, title, text]) => ({ href, title, text }));
const DROPSHIP_TOOLS = ['/compare/ppspy-review', '/compare/zendrop-review', '/compare/minea-review', '/compare/pipiads-review', '/compare/winning-hunter-review', '/compare/dropship-io-review', '/compare/autods-pricing', '/compare/shophunter-review', '/compare/koala-inspector-review', '/compare/ecomhunt-review', '/compare/northbeam-review'];

const hubWithChildren = (h) => {
  const children = h.childKind === 'dropship-hub' ? [] : byKind(h.childKind);
  if (h.childKind === 'dropship-hub') {
    const tools = DROPSHIP_TOOLS.map((t) => LEAF_PAGES.find((p) => p.path === t)).filter(Boolean).map(card);
    const items = [...DROPSHIP_GUIDES, ...tools];
    return { ...h, published: '2026-12-01', updated: HUB_UPDATED[h.path], children: items, sections: [{ id: 'guides', h2: 'Dropshipping guides', cards: DROPSHIP_GUIDES }, { id: 'tools', h2: 'Dropshipping tool reviews', cards: tools }, ...h.sections] };
  }
  // The locations hub groups its pages by country: country page first, then states, then cities
  if (h.childKind === 'location') {
    const GROUPS = [['US', 'United States'], ['GB', 'United Kingdom'], ['CA', 'Canada'], ['AU', 'Australia'], ['DE', 'Germany'], ['AE', 'United Arab Emirates']];
    const rank = (p) => (p.location?.state ? 1 : p.location?.city ? 2 : 0);
    const locCard = (p) => ({ href: p.path, title: p.titleTag.replace(/\s*\|\s*Brand Scaling$/, ''), text: p.metaDescription });
    const sections = GROUPS.map(([code, name]) => ({
      id: `market-${code.toLowerCase()}`,
      h2: name,
      cards: children.filter((c) => (c.location?.country || 'US') === code).sort((x, y) => rank(x) - rank(y)).map(locCard)
    })).filter((sec) => sec.cards.length);
    return { ...h, published: CONTENT_PUBLISHED, updated: HUB_UPDATED[h.path] || CONTENT_PUBLISHED, children: children.map(locCard), sections: [...sections, ...h.sections] };
  }
  // extraLinksFirst: the hub leads with its extra link (on /tools, the main ROAS calculator,
  // so the hub stops competing with /roas-calculator for "roas calculator ecommerce")
  const items = h.extraLinksFirst ? [...(h.extraLinks || []), ...children.map(card)] : [...children.map(card), ...(h.extraLinks || [])];
  return {
    ...h,
    published: CONTENT_PUBLISHED,
    updated: HUB_UPDATED[h.path] || CONTENT_PUBLISHED,
    children: items,
    // children are prepended as the first section so the hub always leads with its links
    sections: [{ id: 'all', h2: h.childKind === 'tool' ? 'All calculators' : h.childKind === 'glossary' ? 'Glossary guides' : h.childKind === 'benchmark' ? 'Benchmark reports' : h.childKind === 'location' ? 'Markets we serve' : 'Industries', cards: items }, ...h.sections]
  };
};

// Location hierarchy: a city page sits under its country page (or its US state page when one exists),
// so breadcrumbs read Home / Locations / Country or State / City.
const locationParent = (p) => {
  const loc = p.location;
  if (p.kind !== 'location' || !loc || !loc.city) return null;
  const parent = loc.country === 'US'
    ? LEAF_PAGES.find((x) => x.kind === 'location' && x.location?.state && x.location.state === loc.region)
    : LEAF_PAGES.find((x) => x.kind === 'location' && x.location && !x.location.city && !x.location.state && x.location.country === loc.country);
  return parent ? { path: parent.path, name: parent.eyebrow || parent.h1 } : null;
};

export const CONTENT_PAGES = [...LEAF_PAGES.map((p) => { const parent = locationParent(p); return parent ? { ...p, parent } : p; }), ...HUBS.map(hubWithChildren)];

const MAP = new Map(CONTENT_PAGES.map((p) => [p.path, p]));
export const contentPageByPath = (p) => MAP.get(p) || null;
export const contentPagesOfKind = (kind) => CONTENT_PAGES.filter((p) => p.kind === kind);

/** Short label for a link to any content page (used in related links). */
export const contentLabel = (p) => (p.term ? `${p.term.name}: ${p.term.alternateName || 'definition'}` : p.h1);
