// Homepage "Most searched" block: the pages with the most search demand, one click from the
// most-linked page on the site. Used by the React section and the prerendered home HTML.
export const MOST_SEARCHED_GROUPS = [
  {
    id: 'services',
    title: 'Services',
    links: [
      { href: '/dtc-marketing-agency', label: 'DTC marketing agency' },
      { href: '/meta-ads-agency', label: 'Meta ads agency' },
      { href: '/tiktok-shop-agency', label: 'TikTok Shop agency' },
      { href: '/cro-agency', label: 'Ecommerce CRO agency' },
      { href: '/klaviyo-agency', label: 'Klaviyo agency' },
      { href: '/shopify-marketing-agency', label: 'Shopify marketing agency' },
      { href: '/ecommerce-ppc-agency', label: 'Ecommerce PPC agency' },
      { href: '/google-shopping-ads-agency', label: 'Google Shopping ads' },
      { href: '/meta-ads-audit', label: 'Meta ads audit' },
      { href: '/dtc-affiliate-program-management', label: 'DTC affiliate program management' },
      { href: '/creative-strategy-agency', label: 'Creative strategy agency' },
      { href: '/bfcm-ads-management', label: 'BFCM ads management' }
    ]
  },
  {
    id: 'industries',
    title: 'Industries & locations',
    links: [
      { href: '/for/skincare-beauty', label: 'Skincare marketing agency' },
      { href: '/for/supplements', label: 'Supplement marketing agency' },
      { href: '/for/apparel-fashion', label: 'Fashion ecommerce marketing' },
      { href: '/for/pet-brands', label: 'Pet brand marketing agency' },
      { href: '/locations/new-york', label: 'Ecommerce agency in New York' },
      { href: '/locations', label: 'All locations we serve' }
    ]
  },
  {
    id: 'tools',
    title: 'Free tools & data',
    links: [
      { href: '/tools/break-even-roas-calculator', label: 'Break-even ROAS calculator' },
      { href: '/tools/meta-ads-budget-calculator', label: 'Facebook ads budget calculator' },
      { href: '/tools/cac-calculator', label: 'CAC calculator' },
      { href: '/tools/ltv-calculator', label: 'LTV calculator' },
      { href: '/benchmarks/ecommerce-roas', label: 'Ecommerce ROAS benchmarks' },
      { href: '/blog/good-roas-for-ecommerce', label: 'What is a good ROAS?' }
    ]
  },
  {
    id: 'guides',
    title: 'Guides',
    links: [
      { href: '/blog/how-to-scale-a-dtc-brand', label: 'How to scale a DTC brand' },
      { href: '/blog/how-to-scale-facebook-ads', label: 'How to scale Facebook ads' },
      { href: '/blog/retargeting-for-dtc-brands', label: 'Retargeting for DTC brands' },
      { href: '/blog/how-much-does-a-dtc-agency-cost', label: 'How much does a DTC agency cost?' },
      { href: '/blog/choose-google-ads-agency-dtc', label: 'Choosing a Google Ads agency' },
      { href: '/blog/questions-to-ask-meta-ads-agency', label: 'Questions to ask a Meta ads agency' },
      { href: '/compare/meta-ads-vs-tiktok-ads', label: 'Meta ads vs TikTok ads' }
    ]
  }
];

export const MOST_SEARCHED = MOST_SEARCHED_GROUPS.flatMap((g) => g.links);
