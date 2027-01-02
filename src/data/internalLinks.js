// Site-wide contextual internal linking. One rule list drives:
//  1. in-text links in blog posts (first mention of a phrase links to its page),
//  2. "Related guides" on case study pages (picked by what the post talks about),
//  3. "Guides for this service" blocks on service pages,
// in both the React pages and the prerendered HTML, so crawlers see the same links.
//
// Rules are ordered: more specific phrases first. Each target is linked at most once per page.

// Sister sites (SevenFigureStudio, FunnelsThatPrint) are not auto-linked: repeated links between
// sites owned by one operator look like a link network. One nofollow link remains on /viral-creatives.
export const LINK_RULES = [
  // 7 Dec 2026 search services
  { re: /\bquestions to ask a Meta ads agency\b/i, href: '/blog/questions-to-ask-meta-ads-agency', title: 'Questions to Ask a Meta Ads Agency' },
  { re: /\bSEO experts?\b|\becommerce SEO (agency|services)\b/i, href: '/seo-experts', title: 'SEO Experts for Ecommerce Brands' },
  { re: /\bAEO experts?\b|\banswer engine optimization\b/i, href: '/aeo-experts', title: 'AEO Experts: Answer Engine Optimization' },
  { re: /\bGEO experts?\b|\bgenerative engine optimization\b/i, href: '/geo-experts', title: 'GEO Experts: Generative Engine Optimization' },
  // 1 Dec 2026 keyword plan pages
  { re: /\bdropshipping (guides|tool reviews|hub)\b/i, href: '/dropshipping', title: 'Dropshipping Guides and Tool Reviews' },
  { re: /\bAmazon (marketing|PPC|advertising) agenc(y|ies)\b|\bAmazon PPC management\b/i, href: '/amazon-marketing-agency', title: 'Amazon Marketing Agency' },
  { re: /\bFBA (profit |fee )?calculator\b|\bAmazon FBA fees?\b/i, href: '/tools/fba-calculator', title: 'FBA Calculator' },
  { re: /\bEtsy fee calculator\b|\bEtsy (transaction|listing) fees?\b/i, href: '/tools/etsy-fee-calculator', title: 'Etsy Fee Calculator' },
  { re: /\bStripe fee calculator\b|\bStripe (processing )?fees\b/i, href: '/tools/stripe-fee-calculator', title: 'Stripe Fee Calculator' },
  { re: /\bmarkup calculator\b|\bmarkup vs margin\b/i, href: '/tools/markup-calculator', title: 'Markup Calculator' },
  { re: /\bROI calculator\b|\breturn on investment calculator\b/i, href: '/tools/roi-calculator', title: 'ROI Calculator' },
  { re: /\bCTR calculator\b|\bclick-through rate calculator\b/i, href: '/tools/ctr-calculator', title: 'CTR Calculator' },
  { re: /\bCPC calculator\b|\bcost per click calculator\b/i, href: '/tools/cpc-calculator', title: 'CPC Calculator' },
  { re: /\bhire a Shopify developer\b|\bShopify developers?\b/i, href: '/hire-shopify-developer', title: 'Hire a Shopify Developer' },
  { re: /\bShopify (web|website|store) design\b/i, href: '/shopify-web-design', title: 'Shopify Web Design' },
  { re: /\bShopify free trial\b/i, href: '/shopify-free-trial', title: 'Shopify Free Trial' },
  { re: /\bShop Pay\b/, href: '/glossary/shopify-terms', title: 'What Is Shop Pay?' },
  { re: /\bShopify Payments\b/, href: '/glossary/shopify-terms', title: 'Shopify Payments' },
  { re: /\bShopify Collective\b/, href: '/glossary/shopify-terms', title: 'Shopify Collective' },
  { re: /\bShopify Capital\b/, href: '/glossary/shopify-terms', title: 'Shopify Capital' },
  { re: /\bShopify Flow\b/, href: '/glossary/shopify-terms', title: 'Shopify Flow' },
  { re: /\bShopify alternatives?\b/i, href: '/compare/shopify-alternatives', title: 'Shopify Alternatives' },
  { re: /\bEtsy alternatives?\b/i, href: '/compare/etsy-alternatives', title: 'Etsy Alternatives' },
  { re: /\bKlaviyo alternatives?\b/i, href: '/compare/klaviyo-alternatives', title: 'Klaviyo Alternatives' },
  { re: /\b3PLs?\b|\bthird-party logistics\b/, href: '/glossary/shopify-terms', title: 'What Is a 3PL?' },
  { re: /\bCPG brands?\b|\bconsumer packaged goods\b/i, href: '/glossary/shopify-terms', title: 'CPG Meaning' },
  { re: /\bbundle pricing\b/i, href: '/glossary/shopify-terms', title: 'Bundle Pricing' },
  { re: /\bPinterest ads\b/i, href: '/blog/pinterest-ads', title: 'Pinterest Ads Guide' },
  { re: /\bdropshipping suppliers\b/i, href: '/blog/best-dropshipping-suppliers', title: 'Best Dropshipping Suppliers' },
  { re: /\bAliExpress dropshipping\b/i, href: '/blog/aliexpress-dropshipping', title: 'AliExpress Dropshipping' },
  { re: /\bTikTok dropshipping\b/i, href: '/blog/tiktok-dropshipping', title: 'TikTok Dropshipping' },
  { re: /\bbranded dropshipping\b/i, href: '/blog/branded-dropshipping', title: 'Branded Dropshipping' },
  { re: /\bproduct ideas\b/i, href: '/blog/product-ideas', title: 'Product Ideas' },
  { re: /\becommerce analytics\b/i, href: '/blog/ecommerce-analytics', title: 'Ecommerce Analytics' },
  { re: /\bhow to sell on TikTok Shop\b/i, href: '/blog/tiktok-shop-strategy', title: 'How to Sell on TikTok Shop' },
  { re: /\bdropshipping stores?\b/i, href: '/for/dropshipping', title: 'Dropshipping Store Ads' },
  { re: /\b(Meta|Facebook) Ads? Library\b/i, href: '/blog/meta-ads-library', title: 'Meta Ads Library: $376K Case Study' },
  { re: /\bMeta Andromeda\b/i, href: '/blog/meta-andromeda', title: 'Meta Andromeda Explained' },
  { re: /\bFacebook ads for (a )?Shopify( store)?\b|\bFacebook and Instagram app\b/i, href: '/blog/facebook-ads-for-shopify', title: 'Facebook Ads for Shopify: The 2026 Setup' },
  { re: /\b(BFCM|Black Friday)( ad strategy| ads)?\b/, href: '/blog/bfcm-meta-ads-playbook', title: 'BFCM 2026 Meta Ads Playbook' },
  { re: /\b(BFCM|Black Friday) ads management\b/i, href: '/bfcm-ads-management', title: 'BFCM Ads Management' },
  { re: /\baffiliate program management\b|\bmanaged affiliate program\b/i, href: '/dtc-affiliate-program-management', title: 'DTC Affiliate Program Management' },
  { re: /\b(DTC |creator |ecommerce )?affiliate (program|marketing)\b|\bTikTok Shop affiliates\b/i, href: '/blog/dtc-affiliate-program', title: 'How to Scale a DTC Affiliate Program' },
  { re: /\bTikTok Shop break[ -]even ROAS( calculator)?\b|\bTikTok Shop (profit|fees?) calculator\b/i, href: '/tools/tiktok-shop-break-even-roas-calculator', title: 'TikTok Shop Break-Even ROAS Calculator' },
  { re: /\bbreak[ -]even ROAS calculator\b/i, href: '/tools/break-even-roas-calculator', title: 'Break-Even ROAS Calculator' },
  { re: /\b(real )?ROAS calculator\b|\bfree ROAS calculator\b/i, href: '/roas-calculator', title: 'Free ROAS Calculator' },
  // ROAS cluster: each intent points at one page so internal anchors do not make them compete
  { re: /\b(what is a |a )?good ROAS( for ecommerce)?\b|\bwhat a good ROAS\b/i, href: '/blog/good-roas-for-ecommerce', title: 'What Is a Good ROAS for Ecommerce?' },
  { re: /\baverage (ecommerce )?ROAS\b|\bROAS benchmarks?\b/i, href: '/benchmarks/ecommerce-roas', title: 'Ecommerce ROAS Benchmarks' },
  { re: /\bbreak[ -]even ROAS\b/i, href: '/tools/break-even-roas-calculator', title: 'Break-Even ROAS Calculator' },
  { re: /\bROAS formula\b|\bwhat is ROAS\b|\bReturn On Ad Spend\b|\bimprov(e|ing) (your |ecommerce )?ROAS\b/i, href: '/blog/what-is-roas', title: 'What Is ROAS? Formula and Examples' },
  { re: /\bblended ROAS\b/i, href: '/glossary/attribution', title: 'Blended ROAS' },
  { re: /\bBrand Growth Audit\b|\bbook (a|an|your) (call|audit)\b/i, href: '/book', title: 'Book a Brand Growth Audit' },
  { re: /\bGoogle Ads agenc(y|ies)\b/i, href: '/blog/choose-google-ads-agency-dtc', title: 'How to Choose a Google Ads Agency for DTC' },
  { re: /\bretargeting( ads| campaigns| strategy)?\b|\bremarketing\b/i, href: '/blog/retargeting-for-dtc-brands', title: 'Retargeting for DTC Brands' },
  { re: /\bDTC brands\b/, href: '/blog/dtc-brands', title: 'DTC Brands: What They Are and How They Grow' },
  { re: /\bscal(e|ing) (a|your) DTC brand\b|\bDTC brand accelerator\b/i, href: '/blog/how-to-scale-a-dtc-brand', title: 'How to Scale a DTC Brand' },
  { re: /\bperformance marketing agenc(y|ies)\b/i, href: '/', title: 'Performance Marketing Agency for DTC Ecommerce Brands' },
  { re: /\bimprov(e|ing) (your |ecommerce )?ROAS\b|\bROAS (improvement|optimi[sz]ation)( agency)?\b|\bincrease (your )?ROAS\b/i, href: '/roas-improvement-agency', title: 'Ecommerce ROAS Improvement Agency' },
  { re: /\b(Meta|Facebook) ads? (account )?audit\b|\bad account audit\b/i, href: '/meta-ads-audit', title: 'Meta Ads Audit' },
  { re: /\bMeta ads agency\b/i, href: '/meta-ads-agency', title: 'Meta Ads Agency for Ecommerce' },
  { re: /\b(Product |LIVE )?GMV Max\b/i, href: '/blog/tiktok-gmv-max', title: 'TikTok GMV Max Guide' },
  { re: /\bTikTok Shop( agency| scaling( services)?)?\b/i, href: '/tiktok-shop-agency', title: 'TikTok Shop Agency' },
  { re: /\bTikTok (ads|Spark Ads)( agency)?\b|\bSpark Ads\b/i, href: '/tiktok-ads-agency', title: 'TikTok Ads Agency' },
  { re: /\bGoogle Shopping( ads)?\b|\bPerformance Max\b/i, href: '/google-shopping-ads-agency', title: 'Google Shopping Ads Agency' },
  { re: /\bconversion rate optimi[sz]ation\b|\bShopify CRO\b|\b(DTC |ecommerce )?CRO agency\b/i, href: '/cro-agency', title: 'Ecommerce CRO Agency' },
  { re: /\bShopify marketing( agency)?\b/i, href: '/shopify-marketing-agency', title: 'Shopify Marketing Agency' },
  { re: /\bShopify Plus( agency)?\b/i, href: '/shopify-plus-agency', title: 'Shopify Plus Agency' },
  { re: /\bShopify migration( agency)?\b/i, href: '/shopify-migration-agency', title: 'Shopify Migration Agency' },
  { re: /\becommerce (advertising|ads agency|PPC( agency)?)\b/i, href: '/ecommerce-ppc-agency', title: 'Ecommerce PPC Agency' },
  { re: /\becommerce email marketing\b|\bemail marketing for ecommerce\b/i, href: '/klaviyo-agency', title: 'Klaviyo Agency for Ecommerce Email' },
  { re: /\bShopify (growth )?agency\b/i, href: '/shopify-agency', title: 'DTC Shopify Agency' },
  { re: /\bKlaviyo( email| flows)?\b|\bemail and SMS( marketing| flows)?\b/i, href: '/klaviyo-agency', title: 'Klaviyo Agency' },
  { re: /\bretention marketing\b/i, href: '/retention-marketing-agency', title: 'Retention Marketing Agency' },
  { re: /\binfluencer marketing\b/i, href: '/influencer-marketing-agency', title: 'Influencer Marketing Agency' },
  { re: /\bcreative strateg(y|ist)\b/i, href: '/creative-strategy-agency', title: 'Creative Strategy Agency' },
  { re: /\b(United Kingdom|UK) page\b/, href: '/locations/united-kingdom', title: 'Ecommerce Marketing Agency UK' },
  { re: /\b(Manchester) page\b/, href: '/locations/manchester', title: 'Ecommerce Marketing Agency Manchester' },
  { re: /\b(Australia) page\b/, href: '/locations/australia', title: 'Ecommerce Marketing Agency Australia' },
  { re: /\b(Melbourne) page\b/, href: '/locations/melbourne', title: 'Ecommerce Marketing Agency Melbourne' },
  { re: /\b(Sydney) page\b/, href: '/locations/sydney', title: 'Ecommerce Marketing Agency Sydney' },
  { re: /\b(Canada) page\b/, href: '/locations/canada', title: 'Ecommerce Marketing Agency Canada' },
  { re: /\b(Vancouver) page\b/, href: '/locations/vancouver', title: 'Ecommerce Marketing Agency Vancouver' },
  { re: /\b(Toronto) page\b/, href: '/locations/toronto', title: 'Ecommerce Marketing Agency Toronto' },
  { re: /\b(Germany) page\b/, href: '/locations/germany', title: 'Ecommerce Marketing Agency Germany' },
  { re: /\b(Berlin) page\b/, href: '/locations/berlin', title: 'Ecommerce Marketing Agency Berlin' },
  { re: /\b(UAE|United Arab Emirates) page\b/, href: '/locations/united-arab-emirates', title: 'Ecommerce Marketing Agency UAE' },
  { re: /\b(Dubai) page\b/, href: '/locations/dubai', title: 'Ecommerce Marketing Agency Dubai' },
  { re: /\b(California) page\b/, href: '/locations/california', title: 'Ecommerce Marketing Agency California' },
  { re: /\b(Texas) page\b/, href: '/locations/texas', title: 'Ecommerce Marketing Agency Texas' },
  { re: /\b(Florida) page\b/, href: '/locations/florida', title: 'Ecommerce Marketing Agency Florida' },
  { re: /\b(New York State) page\b/, href: '/locations/new-york-state', title: 'Ecommerce Marketing Agency New York State' },
  { re: /\b(Illinois) page\b/, href: '/locations/illinois', title: 'Ecommerce Marketing Agency Illinois' },
  { re: /\b(San Francisco) page\b/, href: '/locations/san-francisco', title: 'Ecommerce Marketing Agency San Francisco' },
  { re: /\b(Chicago) page\b/, href: '/locations/chicago', title: 'Ecommerce Marketing Agency Chicago' },
  { re: /\b(San Diego) page\b/, href: '/locations/san-diego', title: 'Ecommerce Marketing Agency San Diego' },
  { re: /\b(Seattle) page\b/, href: '/locations/seattle', title: 'Ecommerce Marketing Agency Seattle' },
  { re: /\b(Boston) page\b/, href: '/locations/boston', title: 'Ecommerce Marketing Agency Boston' },
  { re: /\b(Atlanta) page\b/, href: '/locations/atlanta', title: 'Ecommerce Marketing Agency Atlanta' },
  { re: /\b(Birmingham) page\b/, href: '/locations/birmingham', title: 'Ecommerce Marketing Agency Birmingham' },
  { re: /\b(Leeds) page\b/, href: '/locations/leeds', title: 'Ecommerce Marketing Agency Leeds' },
  { re: /\b(Brisbane) page\b/, href: '/locations/brisbane', title: 'Ecommerce Marketing Agency Brisbane' },
  { re: /\b(Perth) page\b/, href: '/locations/perth', title: 'Ecommerce Marketing Agency Perth' },
  { re: /\b(Montreal) page\b/, href: '/locations/montreal', title: 'Ecommerce Marketing Agency Montreal' },
  { re: /\b(Calgary) page\b/, href: '/locations/calgary', title: 'Ecommerce Marketing Agency Calgary' },
  { re: /\b(Munich) page\b/, href: '/locations/munich', title: 'Ecommerce Marketing Agency Munich' },
  { re: /\b(Hamburg) page\b/, href: '/locations/hamburg', title: 'Ecommerce Marketing Agency Hamburg' },
  { re: /\b(Abu Dhabi) page\b/, href: '/locations/abu-dhabi', title: 'Ecommerce Marketing Agency Abu Dhabi' },
  { re: /\bNew York City page\b/, href: '/locations/new-york', title: 'Shopify Agency in New York (NYC)' },
  { re: /\bLondon page\b/i, href: '/locations/london', title: 'Ecommerce Marketing Agency London' },
  { re: /\bin-house media buyer\b/i, href: '/compare/agency-vs-in-house-media-buyer', title: 'Agency vs In-House Media Buyer' },
  { re: /\b(ecommerce )?growth engine\b/i, href: '/growth', title: 'Ecommerce Growth Engine' },
  { re: /\becommerce marketing agency\b/i, href: '/services', title: 'Ecommerce Marketing Agency Services' },
  { re: /\bDTC marketing agency\b/i, href: '/dtc-marketing-agency', title: 'DTC Marketing Agency for Ecommerce Brands' },
  { re: /\becommerce growth agency\b/i, href: '/', title: 'Performance Marketing Agency for DTC Ecommerce Brands' },
  { re: /\b(scale|scaling) UGC( production)?\b|\bUGC production\b|\bcreator brief\b/i, href: '/blog/scale-ugc-production', title: 'How to Scale UGC Production' },
  { re: /\bUGC( video)?( ads)?\b|\bdirect[ -]response creative\b/i, href: '/viral-creatives', title: 'Direct-Response Creatives & UGC' },
  { re: /\bMER\b|\bmarketing efficiency ratio\b/, href: '/glossary/ecommerce-kpis', title: 'MER (Marketing Efficiency Ratio)' },
  { re: /\bcustomer acquisition cost\b/i, href: '/glossary/ecommerce-kpis', title: 'CAC (Customer Acquisition Cost)' },
  { re: /\b(customer )?lifetime value\b/i, href: '/glossary/ecommerce-kpis', title: 'LTV (Customer Lifetime Value)' },
  { re: /\baverage order value\b/i, href: '/glossary/ecommerce-kpis', title: 'AOV (Average Order Value)' },
  { re: /\bcontribution margin\b/i, href: '/glossary/ecommerce-kpis', title: 'Contribution Margin' },
  { re: /\bAdvantage\+( Shopping)?( campaigns?)?\b/, href: '/glossary/meta-ads-metrics', title: 'Advantage+' },
  { re: /\bConversions API\b/i, href: '/glossary/attribution', title: 'Conversions API' },
  { re: /\battribution window\b/i, href: '/glossary/attribution', title: 'Attribution Window' },
  { re: /\bcreative fatigue\b/i, href: '/glossary/meta-ads-metrics', title: 'Creative Fatigue' },
  { re: /\bclick-through rate\b/i, href: '/glossary/meta-ads-metrics', title: 'CTR (Click-Through Rate)' },
  { re: /\bcost per (thousand|mille)( impressions)?\b/i, href: '/glossary/meta-ads-metrics', title: 'CPM' },
  { re: /\baudience overlap\b/i, href: '/cases/most-people-running-facebook-ads-have-no-idea-their-biggest', title: 'Facebook Ads Audience Overlap: How to Fix It' },
  { re: /\bmanual bid(s|ding)?\b|\bbid caps?\b/i, href: '/blog/how-to-scale-facebook-ads', title: 'How to Scale Facebook Ads' },
  { re: /\bskincare (brand|client|case studies)\b/i, href: '/case-studies/skincare-beauty', title: 'Skincare & Beauty Case Studies' },
  { re: /\b(fashion|apparel|jewelry)( and jewelry)? (brand|case studies)\b/i, href: '/case-studies/apparel-fashion', title: 'Fashion & Jewelry Case Studies' },
  { re: /\bfitness brand\b/i, href: '/case-studies/fitness-health', title: 'Fitness & Health Case Studies' },
  { re: /\bsupplement (marketing|ads|advertising|companies|stores?)\b|\bsupplements? and nutrition brands\b/i, href: '/for/supplements', title: 'Supplement Marketing Agency' },
  { re: /\bsupplement brand\b/i, href: '/case-studies/supplements-nutrition', title: 'Supplement Case Studies' },
  { re: /\bdropshipping (store|brand|client)\b/i, href: '/case-studies/dropshipping-dtc', title: 'Dropshipping & DTC Store Case Studies' },
  { re: /\b(case studies|case study library)\b/i, href: '/case-studies', title: '150+ Verified Case Studies' },
  // Sister sites (external): the UGC studio and the funnel builder

];

/** App page id for an internal href (the SPA navigates by page id). */
export function pageIdFromHref(href) {
  if (href === '/') return 'home';
  if (href.startsWith('/blog/')) return `blog-${href.slice(6)}`;
  if (href.startsWith('/case-studies/')) return `case-niche-${href.slice(14)}`;
  if (href.startsWith('/cases/')) return `case-${href.slice(7)}`;
  return href.slice(1);
}

/**
 * Splits text into segments, turning the first mention of each rule's phrase into a link.
 * `state` is shared across one page: { used: Set<href>, count: number, max: number, self: path }.
 * Returns [{ text }] / [{ text, href }].
 */
export function linkifySegments(text, state) {
  const out = [];
  let rest = String(text || '');
  while (rest && state.count < state.max) {
    let best = null;
    for (const rule of LINK_RULES) {
      if (state.used.has(rule.href) || rule.href === state.self) continue;
      const m = rest.match(rule.re);
      if (m && (best === null || m.index < best.index)) best = { index: m.index, len: m[0].length, href: rule.href };
    }
    if (!best) break;
    if (best.index > 0) out.push({ text: rest.slice(0, best.index) });
    out.push({ text: rest.slice(best.index, best.index + best.len), href: best.href });
    state.used.add(best.href);
    state.count += 1;
    rest = rest.slice(best.index + best.len);
  }
  if (rest) out.push({ text: rest });
  return out;
}

export const newLinkState = (selfPath, max = 12) => ({ used: new Set(), count: 0, max, self: selfPath });

/** Guides relevant to a body of text, for "Related guides" blocks (blog and service targets only). */
// Topic hints used only for "Related guides" blocks (too broad for in-text links)
const GUIDE_HINTS = [
  { re: /\bcreatives?\b|\bhooks?\b|\bUGC\b|\bangles?\b/i, href: '/blog/scale-ugc-production', title: 'How to Scale UGC Production' },
  { re: /\baffiliat|\binfluencer|\bcreators?\b/i, href: '/blog/dtc-affiliate-program', title: 'How to Scale a DTC Affiliate Program' },
  { re: /\bQ4\b|\bBFCM\b|\bBlack Friday\b|\bCyber\b|\bNovember\b/i, href: '/blog/bfcm-meta-ads-playbook', title: 'BFCM 2026 Meta Ads Playbook' },
  { re: /\bROAS\b|\bmargin\b|\bprofit\b/i, href: '/blog/what-is-roas', title: 'What Is ROAS? Formula and Benchmarks' }
];

export function relatedGuidesFor(text, selfPath, count = 3) {
  const t = String(text || '');
  return [...LINK_RULES, ...GUIDE_HINTS]
    .filter((r) => (r.href.startsWith('/blog/') || ['/meta-ads-agency', '/tiktok-ads-agency', '/shopify-agency', '/roas-calculator'].includes(r.href)) && r.href !== selfPath)
    .map((r) => ({ ...r, hits: (t.match(new RegExp(r.re.source, 'gi')) || []).length }))
    .filter((r) => r.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .filter((r, i, arr) => arr.findIndex((o) => o.href === r.href) === i)
    .slice(0, count)
    .map(({ href, title }) => ({ href, title }))
    .concat(DEFAULT_GUIDES)
    .filter((g, i, arr) => g.href !== selfPath && arr.findIndex((o) => o.href === g.href) === i)
    .slice(0, count);
}

// Fallback guides when a page's text matches fewer than `count` rules
const DEFAULT_GUIDES = [
  { href: '/blog/meta-ads-library', title: 'Meta Ads Library: $376K Case Study' },
  { href: '/blog/facebook-ads-for-shopify', title: 'Facebook Ads for Shopify: The 2026 Setup' },
  { href: '/meta-ads-agency', title: 'Meta Ads Agency for Ecommerce' }
];

/** Hand-picked guides shown under each service page. */
export const SERVICE_GUIDES = {
  'meta-ads-agency': ['/blog/questions-to-ask-meta-ads-agency', '/blog/meta-ads-learning-phase', '/blog/how-to-scale-facebook-ads', '/blog/meta-ad-account-restricted', '/blog/meta-advantage-plus-guide', '/blog/meta-ads-library'],
  'tiktok-ads-agency': ['/blog/tiktok-shop-strategy', '/blog/tiktok-shop-vs-shopify', '/blog/tiktok-gmv-max'],
  'shopify-agency': ['/blog/shopify-conversion-rate-optimization', '/blog/facebook-ads-for-shopify', '/blog/tiktok-shop-vs-shopify'],
  growth: ['/blog/q4-ecommerce-ads-strategy', '/blog/ecommerce-email-flows', '/blog/performance-marketing-agency'],
  'viral-creatives': ['/blog/ugc-ads-for-dtc', '/blog/meta-ads-creative-testing', '/blog/scale-ugc-production'],
  'roas-calculator': ['/blog/good-roas-for-ecommerce', '/blog/what-is-roas', '/blog/how-to-lower-cac'],
  services: ['/blog/how-much-does-a-dtc-agency-cost', '/blog/performance-marketing-agency', '/blog/questions-to-ask-meta-ads-agency'],
  about: ['/blog/meta-ads-library', '/blog/performance-marketing-agency', '/blog/facebook-ads-for-shopify'],
  'case-studies': ['/blog/meta-ads-library', '/blog/facebook-ads-for-shopify', '/blog/what-is-roas']
};

export const SERVICE_PATHS = {
  'meta-ads-agency': '/meta-ads-agency', 'tiktok-ads-agency': '/tiktok-ads-agency', 'shopify-agency': '/shopify-agency',
  growth: '/growth', 'viral-creatives': '/viral-creatives', 'roas-calculator': '/roas-calculator', services: '/services',
  about: '/about', 'case-studies': '/case-studies'
};
