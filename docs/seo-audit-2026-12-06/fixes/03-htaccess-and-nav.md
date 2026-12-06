# Fix: /index.html redirect and smaller sitewide nav

## .htaccess (scripts/build-hostinger.cjs), before the SPA fallback
RewriteRule ^index\.html$ / [R=301,L]

## scripts/prerender.cjs: replace the full navLinks list with hubs only
const navLinks = [
  ['/', 'Home'], ['/services', 'Services'], ['/meta-ads-agency', 'Meta Ads Agency'],
  ['/tiktok-ads-agency', 'TikTok Ads Agency'], ['/tiktok-shop-agency', 'TikTok Shop Agency'],
  ['/shopify-agency', 'Shopify Agency'], ['/cro-agency', 'Ecommerce CRO Agency'], ['/growth', 'Growth Engine'],
  ['/case-studies', 'Case Studies'], ['/for', 'Industries'], ['/tools', 'Free Tools'], ['/dropshipping', 'Dropshipping'],
  ['/glossary', 'Glossary'], ['/blog', 'Blog'], ['/locations', 'Locations'], ['/about', 'About'],
  ['/book', 'Book a Brand Growth Audit'], ['/contact', 'Contact'], ['/privacy-policy', 'Privacy Policy'], ['/terms', 'Terms of Service']
];
// and print SITE_NAV_HTML once (not again inside <noscript>)
