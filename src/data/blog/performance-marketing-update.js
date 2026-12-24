// 9 Nov 2026 additions to /blog/performance-marketing-agency, for the queries Search Console shows
// it is found for: "dtc performance marketing", "dtc brand performance marketing" and
// "ecommerce roas improvement agency". Inserted after the opening section; nothing else changes.
const dtcSection = {
  id: 'what-is-dtc-performance-marketing',
  h2: 'What is DTC performance marketing?',
  content: `DTC performance marketing is paid advertising for direct-to-consumer brands that is judged only on what it sells. An ecommerce performance marketing agency is the team that runs it for you, paid to grow orders and profit rather than reach. Every campaign on Meta, TikTok or Google is measured on orders, revenue, cost per new customer and profit after ad spend, not on reach or awareness.

It differs from performance marketing for lead generation or apps in three ways. The product is bought on the spot, often from a single video, so creative carries most of the work. The store is part of the funnel, so product page speed, the offer and checkout decide how much of the paid traffic converts. And margins are thin enough that the same ROAS can be profitable for one brand and a loss for another, so targets start from unit economics rather than benchmarks.`
};

const roasSection = {
  id: 'roas-improvement-agency',
  h2: 'What an ecommerce ROAS improvement agency actually changes',
  content: `When an agency promises to improve ROAS, ask what it will change, because ROAS only moves for a few reasons: more revenue from the same spend, or the same revenue for less spend. In practice the work falls into four areas.`,
  list: [
    'Creative: new hooks and angles every week, so spend moves to fresh winners instead of fatigued ads.',
    'Account structure: fewer, broader campaigns with clear budget and bid rules, so the platform optimises on enough purchases.',
    'Store and offer: product page, bundles and post-purchase upsells, so each click is worth more.',
    'Measurement: Conversions API and blended MER, so you can see whether a higher platform ROAS is real or only a shift in attribution.'
  ]
};

// 10 Nov 2026: the page ranks around position 26 for "ecommerce growth agencies specialized in
// scaling dtc brands" and 38 for "which google ads agencies are best for scaling dtc ecommerce
// brands?". Answer-first section and FAQs for those questions.
const specialistSection = {
  id: 'choose-dtc-growth-agency',
  h2: 'How to find an ecommerce growth agency that specializes in scaling DTC brands',
  content: `An ecommerce growth agency that specializes in DTC brands works only, or mostly, with brands that sell their own products online, and it can show published results from stores like yours. Generalist agencies that also serve SaaS, local businesses or lead generation tend to optimize for leads and clicks, not for orders and contribution margin.

Use five checks before you sign. They apply whether you are hiring for Meta, TikTok or a Google Ads agency.`,
  list: [
    'Proof in your range: case studies with spend, revenue and ROAS from brands at your monthly revenue, not only logos.',
    'Creative in-house: DTC scaling depends on new ads every week, so ask who writes, films and edits them.',
    'Profit-based targets: they should ask for your margins and set a break-even ROAS before setting any target.',
    'Store work included: product page, offer and checkout changes, because paid traffic converts on your Shopify store.',
    'You own everything: ad accounts, pixel, data and creative stay in your name, and reporting shows blended MER, not platform ROAS alone.'
  ]
};

const extraFaqs = [
  {
    question: 'What is a DTC marketing agency?',
    answer: 'A DTC marketing agency grows brands that sell direct to consumers through their own online store. It runs paid ads, ad creative, store conversion and email and SMS as one system, and is judged on orders, customer acquisition cost and margin, not on leads or reach. A DTC performance marketing agency is the same thing with the paid side leading.'
  },
  {
    question: 'What DTC marketing services does an agency provide?',
    answer: 'The core DTC marketing services are paid social on Meta and TikTok, weekly ad creative, Google Shopping and search, Shopify conversion work, email and SMS retention, and tracking and reporting. Some agencies sell one of these; a full-service DTC agency runs all of them under one team so the ads, the store and the retention flows are planned together.'
  },
  {
    question: 'Which Google Ads agencies are best for scaling DTC ecommerce brands?',
    answer: 'The best Google Ads agencies for DTC brands run Shopping and Performance Max from a clean product feed, split branded from non-branded search, and judge results on new-customer revenue and blended MER rather than Google-reported ROAS. Ask for DTC case studies with spend and revenue at your size before choosing one.'
  },
  {
    question: 'What does an ecommerce growth agency that specializes in DTC do differently?',
    answer: 'It plans around orders and margin instead of leads: creative testing every week, account structures that give the algorithm enough purchases, store and offer changes that raise conversion rate and order value, and reporting on contribution margin and new-customer CAC.'
  }
];

// 16 Dec 2026: the guide is the page Search Console shows for "dtc marketing agency", "dtc growth
// agency" and "dtc performance agency", so it now ends with a plain lead path. Facts match the
// "Brand Scaling at a glance" table on the home page.
const workWithUsSection = {
  id: 'work-with-brand-scaling',
  h2: 'Hiring Brand Scaling as your DTC performance marketing agency',
  content: `Brand Scaling is a DTC marketing agency in New York that runs this whole system for ecommerce brands: media buying, ad creative, store conversion and retention under one team. If you are comparing agencies, this is what an engagement includes.

The first step is a Brand Growth Audit. It is a call where we look at your ad account, store and margins and tell you what we would change first. You can also message the team on WhatsApp from any page.`,
  list: [
    'Channels: Meta ads, TikTok ads and TikTok Shop, Google Shopping, Shopify CRO and store builds, Klaviyo email and SMS.',
    'Creative: 30 to 50+ new ad creatives a month, briefed from a 45+ cell hook and angle matrix.',
    'First 14 days: tracking, offers and landing pages are fixed first, and weekly creative testing starts in the first month.',
    'Reporting: Shopify revenue, blended MER, new-customer CAC and contribution margin, not platform ROAS alone.',
    'Proof: 128 published case studies, for example $2.3M in sales at 11.6x ROAS on $200K Meta spend.'
  ],
  bookCta: 'Book a Brand Growth Audit'
};

// 24 Dec 2026: "dtc marketing agency" (474 impressions, position 31) and "dtc marketing services" (46, 41.9)
// land here with no section naming the services. Plain service map, no new claims.
const servicesSection = {
  id: 'dtc-marketing-services',
  h2: 'DTC marketing services: what a DTC marketing agency covers',
  content: `A DTC marketing agency sells a set of services that only work together. Paid ads bring the visitor, creative earns the click, the store converts it and retention pays for the next order. When you compare agencies, ask which of these they run themselves and which they leave to you.`,
  table: {
    headers: ['DTC marketing service', 'What it covers', 'Sign you need it'],
    rows: [
      ['Paid social (Meta and TikTok ads)', 'Account structure, budgets, bidding, weekly creative testing', 'CPA rises every time you raise the budget'],
      ['Ad creative', 'Hooks, angles, UGC and video edits produced every week', 'The same two or three ads have carried the account for months'],
      ['Google Shopping and search', 'Product feed, Shopping and Performance Max, branded and non-branded search split', 'People search for your product type and find competitors'],
      ['Shopify CRO', 'Product pages, offers, bundles, mobile speed, checkout', 'Traffic is growing but conversion rate and order value are flat'],
      ['Email and SMS retention', 'Welcome, abandoned cart and post-purchase flows, campaigns, list growth', 'Most revenue comes from first orders'],
      ['Tracking and reporting', 'Pixel and Conversions API, blended MER, new-customer CAC, contribution margin', 'Ads Manager and Shopify disagree on what was sold']
    ]
  }
};

export default (post) => {
  const sections = [...post.sections];
  const at = sections.findIndex((s) => s.id === 'what-is-performance-marketing') + 1;
  sections.splice(at, 0, dtcSection, roasSection, specialistSection);
  sections.push(servicesSection, workWithUsSection);
  const toc = [...post.tableOfContents];
  const tAt = toc.findIndex((t) => t.id === 'what-is-performance-marketing') + 1;
  toc.splice(tAt, 0, { id: dtcSection.id, text: 'What is DTC performance marketing?' }, { id: roasSection.id, text: 'What a ROAS improvement agency changes' }, { id: specialistSection.id, text: 'Finding an agency that specializes in DTC' });
  const fAt = toc.findIndex((t) => /frequently asked/i.test(t.text));
  toc.splice(fAt === -1 ? toc.length : fAt, 0, { id: servicesSection.id, text: 'DTC marketing services' }, { id: workWithUsSection.id, text: 'Hiring Brand Scaling' });
  return {
    sections,
    tableOfContents: toc,
    faqs: [...(post.faqs || []), ...extraFaqs],
    // 12 Nov: the post now appears at position 23 for "ecommerce performance marketing agency"
    metaDescription: 'What a DTC performance marketing agency does: Meta, TikTok and Google ads, creative, CRO and margin-based reporting, plus how to choose one.',
    secondaryKeywords: [...(post.secondaryKeywords || []), 'ecommerce performance marketing agency', 'dtc performance marketing agency'],
    updatedDate: '2026-12-24'
  };
};
