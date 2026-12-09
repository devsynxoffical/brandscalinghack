// Glossary guides (9 Dec 2026 fix plan): the 23 single-term glossary pages are merged into
// 4 guides so authority is not spread across thin URLs. Each old URL 301s to its guide
// section (vercel.json). The term copy still lives in the original data files; this module
// groups it. No email-term pages existed, so there is no email guide to merge into.
const GUIDES = [
  {
    slug: 'ecommerce-kpis',
    terms: ['mer', 'cac', 'ltv', 'aov', 'contribution-margin', 'conversion-rate'],
    primaryKeyword: 'ecommerce kpis',
    titleTag: 'Ecommerce KPIs: MER, CAC, LTV, AOV Explained | Brand Scaling',
    metaDescription: 'Ecommerce KPIs for DTC brands: MER, CAC, LTV, AOV, contribution margin and conversion rate, each with a plain definition, formula and example.',
    h1: 'Ecommerce KPIs: The Metrics That Decide Whether a DTC Brand Makes Money',
    eyebrow: 'Ecommerce KPIs',
    question: 'Which ecommerce KPIs matter most for a DTC brand?',
    answer: 'Six ecommerce KPIs decide whether a DTC brand makes money: MER, customer acquisition cost, lifetime value, average order value, contribution margin and conversion rate. MER and CAC show what growth costs, AOV and conversion rate show what each visit earns, and contribution margin and LTV show whether the growth is profitable.',
    intro: `These are the ecommerce KPIs we check every week on client accounts. Each section below gives a one-line definition, the formula, a worked example and the decision the number should drive.\n\nRead them together. A strong number on one metric can hide a weak one on another, which is why we judge an account on contribution margin and MER and not on platform ROAS alone.`
  },
  {
    slug: 'meta-ads-metrics',
    terms: ['cpm', 'cpc', 'ctr', 'advantage-plus', 'creative-fatigue', 'ugc'],
    primaryKeyword: 'meta ads metrics',
    titleTag: 'Meta Ads Metrics: CPM, CPC, CTR and More | Brand Scaling',
    metaDescription: 'Meta ads metrics and terms for ecommerce brands: CPM, CPC, CTR, Advantage+ Shopping, creative fatigue and UGC, with formulas and how to act on each.',
    h1: 'Meta Ads Metrics and Terms for Ecommerce Brands',
    eyebrow: 'Meta ads metrics',
    question: 'Which Meta ads metrics should an ecommerce brand track?',
    answer: 'Track CPM, CPC and CTR to see how ads are delivered and whether the creative earns the click, then read them next to purchases and profit. Advantage+ Shopping, creative fatigue and UGC explain most of the movement in those numbers, because on Meta the creative now does the targeting.',
    intro: `This guide explains the Meta ads metrics and terms that come up in every account review: the delivery numbers, the campaign type most ecommerce brands now run, and the two creative ideas that explain why results rise and fall.\n\nNone of these numbers is a goal by itself. Each one is a clue about where the problem sits: the auction, the creative, or the store the ad sends people to.`
  },
  {
    slug: 'attribution',
    terms: ['blended-roas', 'attribution-window', 'conversions-api'],
    primaryKeyword: 'ecommerce attribution',
    titleTag: 'Ecommerce Attribution Explained for DTC | Brand Scaling',
    metaDescription: 'Ecommerce attribution explained for DTC brands: blended ROAS, attribution windows and the Conversions API, and why Meta and Shopify numbers differ.',
    h1: 'Ecommerce Attribution: Blended ROAS, Attribution Windows and the Conversions API',
    eyebrow: 'Attribution',
    question: 'How does attribution work for an ecommerce brand?',
    answer: 'Each ad platform credits itself for sales inside its own attribution window, so platform totals overlap and rarely match Shopify. Blended ROAS fixes the view by dividing total store revenue by total ad spend. The Conversions API improves the data each platform receives, so its reporting and delivery are closer to real orders.',
    intro: `Attribution is the question of which marketing gets credit for a sale. This guide covers the three ideas a DTC founder needs: the blended number that ignores platform claims, the window each platform uses to count a sale, and the server-side connection that keeps the data flowing.\n\nWe use platform numbers to manage campaigns and blended numbers to judge the month.`
  },
  {
    slug: 'shopify-terms',
    terms: ['shop-pay', 'shopify-payments', 'shopify-flow', 'shopify-collective', 'shopify-capital', 'bundle-pricing', '3pl', 'cpg'],
    primaryKeyword: 'shopify terms',
    titleTag: 'Shopify Terms: Shop Pay, Payments, Flow | Brand Scaling',
    metaDescription: 'Shopify terms for store owners: Shop Pay, Shopify Payments, Flow, Collective, Capital, bundle pricing, 3PL and CPG, explained in plain language.',
    h1: 'Shopify and Ecommerce Store Terms Explained',
    eyebrow: 'Shopify terms',
    question: 'Which Shopify terms should a store owner know?',
    answer: 'Start with the checkout and money terms: Shop Pay is the accelerated checkout, Shopify Payments is the built-in payment processor and Shopify Capital is merchant funding. Flow automates store tasks and Collective lets stores sell each other\'s products. Bundle pricing, 3PL and CPG cover offers, fulfilment and product type.',
    intro: `This guide explains the Shopify and store-operations terms that affect conversion rate and margin. Each section says what the feature or term is, how it works and when it matters for a store running paid ads.\n\nShopify changes its features and fees often, so check the Shopify help pages linked in each section before you make a decision.`
  }
];

const slugOf = (p) => p.path.split('/').pop();

// Old term URL -> guide URL with the section anchor (used for the 301s) and without (internal links)
export const GLOSSARY_GUIDE_OF = Object.fromEntries(GUIDES.flatMap((g) => g.terms.map((t) => [`/glossary/${t}`, `/glossary/${g.slug}`])));
export const GLOSSARY_REDIRECTS = Object.fromEntries(GUIDES.flatMap((g) => g.terms.map((t) => [`/glossary/${t}`, `/glossary/${g.slug}#${t}`])));
export const mapGlossaryHref = (href) => GLOSSARY_GUIDE_OF[href] || href;

export function buildGlossaryGuides(termPages) {
  const bySlug = Object.fromEntries(termPages.map((p) => [slugOf(p), p]));
  return GUIDES.map((g) => {
    const pages = g.terms.map((t) => bySlug[t]).filter(Boolean);
    const sections = pages.flatMap((p) => {
      const slug = slugOf(p);
      const t = p.term;
      const head = {
        id: slug,
        h2: p.h1,
        content: [t.shortDefinition, t.formula ? `Formula: ${t.formula}` : '', p.quickAnswer.answer !== t.shortDefinition ? p.quickAnswer.answer : '', p.intro].filter(Boolean).join('\n\n')
      };
      const rest = (p.sections || []).filter((s) => !/^related/i.test(s.h2)).map((s) => ({
        ...s,
        id: `${slug}-${s.id}`,
        h2: new RegExp(t.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(s.h2) ? s.h2 : `${t.name}: ${s.h2.charAt(0).toLowerCase()}${s.h2.slice(1)}`
      }));
      return [head, ...rest];
    });
    const self = `/glossary/${g.slug}`;
    const related = [...new Set(pages.flatMap((p) => p.related || []).map(mapGlossaryHref))].filter((h) => h !== self).slice(0, 8);
    return {
      path: self,
      kind: 'glossary',
      published: '2026-12-09',
      updated: '2026-12-09',
      primaryKeyword: g.primaryKeyword,
      titleTag: g.titleTag,
      metaDescription: g.metaDescription,
      h1: g.h1,
      eyebrow: g.eyebrow,
      quickAnswer: { question: g.question, answer: g.answer },
      intro: g.intro,
      sections,
      proof: pages.find((p) => (p.proof || []).length)?.proof || [],
      faqs: pages.flatMap((p) => (p.faqs || []).slice(0, 2)),
      related,
      cta: pages[0].cta,
      terms: pages.map((p) => ({ slug: slugOf(p), ...p.term }))
    };
  });
}
