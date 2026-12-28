const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found! Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

const routes = [
  {
    path: '/',
    outPath: 'index.html',
    title: 'Performance Marketing Agency for DTC Ecommerce Brands | Brand Scaling',
    description: 'Performance marketing agency for DTC ecommerce brands doing $20K to $2M+ a month. $50M+ in Meta spend managed, 150+ verified case studies, one team.',
    h1: 'The DTC Marketing Agency for Ecommerce Brands Ready to Scale',
    content: `
      <p>Brand Scaling is a DTC marketing agency for ecommerce brands. We build the creative, run the ads, fix the tracking, and give you a growth system you can trust.</p>
      <p>12+ years in ecommerce. $50M+ in Meta ad spend managed. 30+ niches. 150+ verified case studies.</p>
      <h2>What a Performance Marketing Agency Does for an Ecommerce Brand</h2>
      <p>A performance marketing agency plans and runs paid campaigns that are measured on business outcomes such as revenue, cost per acquisition and ROAS. Brand Scaling does this for DTC ecommerce brands across Meta, TikTok and Google, together with the creative and the Shopify store.</p>
      <h2>Results from Real Ad Accounts</h2>
      <ul>
        <li>$2.3M in sales at 11.6x ROAS on $200K ad spend</li>
        <li>$146,184 in 27 days on $40.1K spend for a skincare brand, 3.64x ROAS</li>
        <li>€118,000 in the first month for a UK skincare brand</li>
        <li>$1.6M on $140K ad spend at 11.98x ROAS</li>
      </ul>
      <h2>Your Entire Ecommerce Growth Engine</h2>
      <p>We build the integrated acquisition, creative and conversion infrastructure around your brand that turns traffic into predictable, compounding revenue.</p>
      <ul>
        <li><strong><a href="/shopify-agency">Shopify</a>:</strong> fast, mobile-first stores with custom landing pages and checkout flows built to raise average order value.</li>
        <li><strong><a href="/viral-creatives">Creative</a>:</strong> high-converting hooks, direct-response video ads and UGC angle testing pipelines built for scale.</li>
        <li><strong><a href="/meta-ads-agency">Meta ads</a>:</strong> media buying, broad-targeting structures and budget scaling across Facebook and Instagram.</li>
        <li><strong><a href="/google-shopping-ads-agency">Google ads</a>:</strong> capture high-intent shoppers searching for your products with Performance Max, Search and Shopping campaigns.</li>
        <li><strong><a href="/cro-agency">CRO</a>:</strong> split testing, offer engineering and retention loops that get more profit from existing traffic.</li>
        <li><strong><a href="/growth">Scaling</a>:</strong> identify winning units, remove backend bottlenecks and scale daily ad spend from $5K to $50K+.</li>
      </ul>
      <h2>Build, Test, Optimize, Scale</h2>
      <ol>
        <li><strong>Build:</strong> create the right foundation, offer, store and customer journey: angles, offer setup, a fast mobile Shopify store and unit margin economics.</li>
        <li><strong>Test:</strong> continuously test products, creatives, hooks, audiences and messaging, with a weekly UGC ad cadence and a 45+ hook and angle matrix.</li>
        <li><strong>Optimize:</strong> improve CAC, conversion rate, AOV, ROAS and overall profitability, including checkout friction removal and in-cart offers.</li>
        <li><strong>Scale:</strong> put more budget, creative and resources behind what is working: daily budget scaling, a high-volume creative lab, new channels and markets, and 90-day LTV.</li>
      </ol>
      <h2>Performance Creatives Built to Hit Revenue Goals</h2>
      <p>We help ecommerce brands scale through a repeatable creative system, not random ads: full-service ad creative from research and ideation to execution and delivery. <a href="/viral-creatives">See the creative work</a>.</p>
      <h2>From First Sale to the Next Revenue Milestone</h2>
      <ul>
        <li>Validate 2 to 3 winning creative hooks, build a fast mobile Shopify baseline and establish profitable Meta ROAS with a low-CPA broad structure.</li>
        <li>Run a fixed weekly UGC creative cadence, fix product page drop-offs and mobile checkout friction, and scale daily budget to $500+ a day sustainably.</li>
        <li>Combine Meta Advantage+ with Google Shopping and TikTok Spark Ads, and add in-cart bundle upsells to lift AOV.</li>
        <li>Scale creative production (40+ assets a month), localise for international markets and build advanced retention email and SMS flows.</li>
      </ul>
      <h2>Most Searched by DTC Founders</h2>
      <ul>
        <li>Services: <a href="/meta-ads-agency">Meta ads agency</a>, <a href="/tiktok-shop-agency">TikTok Shop agency</a>, <a href="/cro-agency">ecommerce CRO agency</a>, <a href="/klaviyo-agency">Klaviyo email and SMS</a>, <a href="/google-shopping-ads-agency">Google Shopping ads</a>, <a href="/meta-ads-audit">Meta ads audit</a>, <a href="/dtc-affiliate-program-management">DTC affiliate program management</a>.</li>
        <li>Industries and locations: <a href="/for/skincare-beauty">skincare marketing agency</a>, <a href="/for/supplements">supplement marketing agency</a>, <a href="/for/apparel-fashion">fashion ecommerce marketing</a>, <a href="/locations/new-york">ecommerce agency in New York</a>, <a href="/locations">all locations we serve</a>.</li>
        <li>Free tools and data: <a href="/tools/break-even-roas-calculator">break-even ROAS calculator</a>, <a href="/tools/meta-ads-budget-calculator">Facebook ads budget calculator</a>, <a href="/benchmarks/ecommerce-roas">ecommerce ROAS benchmarks</a>, <a href="/blog/good-roas-for-ecommerce">what is a good ROAS?</a></li>
        <li>Guides: <a href="/blog/how-to-scale-a-dtc-brand">how to scale a DTC brand</a>, <a href="/blog/how-to-scale-facebook-ads">how to scale Facebook ads</a>, <a href="/blog/retargeting-for-dtc-brands">retargeting for DTC brands</a>, <a href="/blog/how-much-does-a-dtc-agency-cost">how much a DTC agency costs</a>, <a href="/compare/meta-ads-vs-tiktok-ads">Meta ads vs TikTok ads</a>.</li>
      </ul>
      <p><a href="/book">Book a Brand Growth Audit</a> to see what the next stage looks like for your brand.</p>
    `
  },
  {
    path: '/growth',
    outPath: 'growth/index.html',
    title: 'Ecommerce Growth Agency for Scaling Brands | Brand Scaling',
    description: 'Ecommerce growth agency with $50M+ in ad spend managed across 150+ verified case studies. One engine for ads, creative, CRO and scale.',
    h1: 'Ecommerce Growth Agency: Meta, TikTok, Google and CRO',
    content: `
      <p>Brand Scaling is an ecommerce growth agency that runs paid acquisition, creative, the store and retention together, so the fixes in one area do not get lost in another. Over $50M+ in ad spend managed across 150+ verified case studies.</p>
      <h2>What an Ecommerce Growth Agency Does</h2>
      <p>A growth agency is measured on business outcomes, revenue, cost per acquisition (CAC), and net contribution margin. Traditional agencies manage dashboards in isolation; we align creative volume, media buying, and Shopify checkout speed into a single feedback loop.</p>
      <h2>The Four Phases of Our Growth Engine</h2>
      <ol>
        <li><strong>Phase 1: Foundation:</strong> Offer setup, sub-1s mobile Shopify, unit margin economics.</li>
        <li><strong>Phase 2: Test:</strong> Weekly UGC ad cadence, 45+ hook and angle matrix, Advantage+ audience testing.</li>
        <li><strong>Phase 3: Optimize:</strong> Conversion rate, ROAS and margin health, checkout friction removal.</li>
        <li><strong>Phase 4: Scale:</strong> High-volume creative lab (40+ assets a month), global market expansion.</li>
      </ol>
    `
  },
  {
    path: '/shopify-agency',
    outPath: 'shopify-agency/index.html',
    title: 'DTC Shopify Agency: Builds, Redesigns & CRO | Brand Scaling',
    description: 'DTC Shopify agency: store builds, redesigns and Shopify CRO for paid traffic, sub-1s mobile pages, bundles and upsells. Book a store audit.',
    h1: 'Shopify Agency for DTC Brands That Want More Revenue Per Visitor',
    content: `
      <p>A Shopify agency that builds and optimizes stores for paid traffic: every page is built for the ads that send visitors to it. Proven by verified 5.25% store conversion rate results.</p>
      <h2>What a DTC Shopify Agency Does</h2>
      <p>Unlike design shops that simply install aesthetic themes, a growth-focused Shopify agency ties store architecture directly to your Meta and TikTok media buying. We eliminate checkout friction, engineer quantity breaks, optimize mobile speed under 1 second, and lift Average Order Value (AOV) so paid campaigns scale profitably.</p>
      <h2>Verified Store Conversion Proofs</h2>
      <ul>
        <li>$61,000 monthly revenue at 5.25% conversion rate on clinical skincare store</li>
        <li>$24,098 in a single day with 292 orders on a brand-new Shopify launch</li>
        <li>$80,000 in 24 hours with 862 orders on a DTC fitness store</li>
      </ul>
    `
  },
  {
    path: '/meta-ads-agency',
    outPath: 'meta-ads-agency/index.html',
    title: 'Meta Ads Agency for Ecommerce Brands | Brand Scaling',
    description: 'Meta ads agency for DTC ecommerce: $50M+ Facebook and Instagram ad spend managed, creative testing, Advantage+ scaling and CAPI tracking. Book an audit.',
    h1: 'Meta Ads Agency for Ecommerce Brands That Need Profitable Scale',
    content: `
      <p>Facebook and Instagram ads run as one system with the creative, the tracking and the Shopify store. $50M+ in Meta ad spend managed across 30+ niches, with 150+ verified case studies from real ad accounts.</p>
      <h2>What a Meta Ads Agency Does for an Ecommerce Brand</h2>
      <p>A Meta ads agency plans, builds and runs Facebook and Instagram campaigns that are judged on revenue, cost per acquisition and ROAS, not impressions. Brand Scaling also produces the direct-response creative, validates Conversions API tracking against Shopify orders and fixes the product page the ads land on.</p>
      <h2>Three Pillars: Creative Testing, Advantage+ Structure, Tracking</h2>
      <ul>
        <li>Creative Testing Engine: 30 to 50+ direct-response angles a month on a 45+ hook and angle matrix.</li>
        <li>Advantage+ Account Structure: consolidated campaigns, broad targeting and cost controls.</li>
        <li>Tracking and Unit Economics: Conversions API validated weekly, blended MER and new-customer CAC reporting.</li>
      </ul>
      <h2>Meta Ads Results From Real Client Accounts</h2>
      <ul>
        <li>$2.3M in sales at 11.6x ROAS on $200K ad spend</li>
        <li>$1.6M on $140K ad spend at 11.98x ROAS</li>
        <li>$146,184 in 27 days on $40.1K spend for a skincare brand, 3.64x ROAS</li>
        <li>€118,000 in the first month for a UK skincare brand</li>
      </ul>
      <h2>How We Scale a Meta Ads Account in 90 Days</h2>
      <ol>
        <li>Foundation (days 1 to 14): tracking audit, CAPI fix, offer and margin review, first creative batch.</li>
        <li>Test (days 15 to 45): weekly UGC drops, hook and angle matrix, Advantage+ audience tests.</li>
        <li>Optimize (days 45 to 90): conversion rate, AOV and ROAS tuned together.</li>
        <li>Scale (day 90 onward): 20% to 30% budget steps, cost caps, 40+ new assets a month.</li>
      </ol>
      <p><a href="/growth">Ecommerce growth agency</a> | <a href="/viral-creatives">Direct-response creatives</a> | <a href="/shopify-agency">Shopify agency</a> | <a href="/roas-calculator">Free ROAS calculator</a> | <a href="/case-studies">150+ case studies</a></p>
    `
  },
  {
    path: '/case-studies',
    outPath: 'case-studies/index.html',
    title: 'Ecommerce Case Studies: Meta Ads Results | Brand Scaling',
    description: 'Browse 150+ verified DTC case studies, live dashboard screen recordings, and ad account breakdowns showing 7-figure revenue scale and 3-6x ROAS.',
    h1: '150+ Verified Ecommerce Case Studies & Ad Dashboard Proofs',
    content: `
      <p>Explore real ad accounts, unedited screen recordings, and verified Shopify revenue dashboards scaled by Brand Scaling across 30+ DTC niches.</p>
      <h2>Top Featured Growth Case Studies</h2>
      <ul>
        <li>$2.3M in sales at 11.6x ROAS on $200K ad spend</li>
        <li>$1.6M on $140K ad spend at 11.98x ROAS</li>
        <li>$146,184 in 27 days on $40.1K spend for a skincare brand (3.64x ROAS)</li>
        <li>€118,000 in first month for UK skincare brand</li>
      </ul>
    `
  },
  {
    path: '/viral-creatives',
    outPath: 'viral-creatives/index.html',
    title: 'Video Ad Creative Scaling & Testing | Brand Scaling',
    description: 'Video ad creative scaling for DTC brands: a hook and angle testing matrix and weekly tests, so CPA holds as Meta and TikTok spend grows.',
    h1: 'Ecommerce Ad Creative and Creative Testing for DTC Brands',
    content: `
      <p>Creative is the #1 targeting lever in modern Meta and TikTok advertising. We write, produce, and iterate 30 to 50+ fresh direct-response video angles every month to eliminate ad fatigue.</p>
      <h2>Our Creative Testing Matrix</h2>
      <p>We deploy psychological hooks, founder authority explainers, customer problem unboxings, and split-screen comparison tests engineered to maximize Thumbstop and Hold rates.</p>
    `
  },
  {
    path: '/roas-calculator',
    outPath: 'roas-calculator/index.html',
    title: 'ROAS Calculator for Ecommerce Brands | Brand Scaling',
    description: 'Free ROAS calculator for ecommerce: enter price, costs and cost per purchase to get ROAS, break-even ROAS and profit per order. Formula and worked example.',
    h1: 'Real ROAS Calculator for Ecommerce',
    content: `
      <p>Model your product pricing, product cost (COGS), and target customer acquisition cost (CAC) to calculate break-even ROAS and monthly net profit before scaling paid ad spend.</p>
      <h2>The Formulas</h2>
      <p>ROAS = Total Ad Revenue / Total Ad Spend</p>
      <p>Break-Even ROAS = 1 / Gross Margin %</p>
      <h2>Break-Even ROAS by Product Margin</h2>
      <p>At 50% gross margin, your break-even ROAS is 2.0x. At 60% gross margin, break-even is 1.67x. At 70% gross margin, break-even is 1.43x.</p>
    `
  },
  {
    path: '/about',
    outPath: 'about/index.html',
    title: 'Gaurav Kapoor: Founder of Brand Scaling, DTC Growth Agency',
    description: 'Gaurav Kapoor founded Brand Scaling after 12+ years in ecommerce: $50M+ in Meta ad spend managed and 150+ DTC case studies. Meet the team in New York.',
    h1: 'About Brand Scaling and Founder Gaurav Kapoor',
    content: `
      <p>Brand Scaling (legal name Brand Scaling Hacks LLC) is a DTC ecommerce growth agency that scales Shopify brands with Meta and TikTok ads, direct-response creative and conversion rate optimization, founded by Gaurav Kapoor.</p>
      <h2>Gaurav Kapoor &amp; Brand Scaling Credentials</h2>
      <ul>
        <li>12+ years in ecommerce and performance marketing</li>
        <li>$50M+ in Meta ad spend managed across 30+ niches</li>
        <li>150+ verified case studies and client revenue proofs</li>
        <li>Headquartered at 27 W 24th Street, Suite 702, New York, NY 10010</li>
      </ul>
      <h2>Company facts</h2>
      <table><tbody>
        <tr><th>Brand name</th><td>Brand Scaling</td></tr>
        <tr><th>Legal entity</th><td>Brand Scaling Hacks LLC</td></tr>
        <tr><th>Headquarters</th><td>27 W 24th Street, Suite 702, New York, NY 10010, United States</td></tr>
        <tr><th>Founder</th><td>Gaurav Kapoor (12+ years in ecommerce, $50M+ Meta ad spend managed)</td></tr>
        <tr><th>Core services</th><td>Paid acquisition (Meta, TikTok, Google), direct-response UGC and video creative, Shopify CRO and offer design, retention marketing (Klaviyo email and SMS)</td></tr>
        <tr><th>Markets served</th><td>United States, United Kingdom, Canada, Australia</td></tr>
        <tr><th>Typical clients</th><td>DTC ecommerce brands doing about $20K to $2M+ a month, spending at least $10K to $20K a month on ads</td></tr>
        <tr><th>Contact</th><td>info@brandscalinghacks.com, <a href="/book">book a Brand Growth Audit</a></td></tr>
      </tbody></table>
      <h2>The four engines we build</h2>
      <ul>
        <li><a href="/meta-ads-agency">Paid acquisition</a>: Advantage+ account structures, broad targeting, bid caps and budget steps that keep efficiency as spend grows.</li>
        <li><a href="/viral-creatives">Creative</a>: weekly testing on a hook and angle matrix, creator briefs and 30 to 50+ new ads a month.</li>
        <li><a href="/shopify-agency">Shopify CRO and offers</a>: product page rebuilds, bundles, pre and post-purchase upsells and site speed.</li>
        <li><a href="/retention-marketing-agency">Retention</a>: Klaviyo email and SMS flows, VIP segments and win-back so first orders turn into repeat customers.</li>
      </ul>
      <h2>Frequently asked questions</h2>
      <!--ABOUT_FAQS-->
      <p><a href="/case-studies">150+ case studies</a> | <a href="/services">Services</a> | <a href="/locations/new-york">New York office</a> | <a href="/contact">Contact</a></p>
    `
  },
  {
    path: '/blog',
    outPath: 'blog/index.html',
    title: 'Ecommerce Scaling Playbooks & Research | Brand Scaling',
    description: 'Direct-response ad breakdowns, algorithmic updates, and unit-economic benchmarks from managing $50M+ in ad spend across 150+ Shopify brands.',
    h1: 'Ecommerce Scaling Playbooks & Research',
    content: `
      <p>Field-tested growth insights, algorithmic teardowns, and unit economics benchmarks from managing $50M+ in ad spend.</p>
      <h2>Featured Playbooks &amp; Articles</h2>
      <ul>
        <li><a href="/blog/performance-marketing-agency">What Is a Performance Marketing Agency? DTC Growth Blueprint</a></li>
        <li><a href="/blog/bfcm-meta-ads-playbook">BFCM 2026: The Meta Ads Playbook for Shopify Brands</a></li>
        <li><a href="/blog/what-is-roas">What Is ROAS? Good ROAS by Industry and How to Calculate It</a></li>
      </ul>
    `
  },
  {
    path: '/privacy-policy',
    outPath: 'privacy-policy/index.html',
    title: 'Privacy Policy | Brand Scaling',
    description: 'How Brand Scaling Hacks LLC collects, uses, shares and protects personal data on brandscalinghacks.com, including analytics cookies, retention and contact.',
    h1: 'Privacy Policy: Brand Scaling Hacks LLC',
    content: `
      <p>Last Updated: October 22, 2026. Brand Scaling Hacks LLC respects your privacy and protects your personal data.</p>
      <h2>1. Introduction</h2>
      <p>This Privacy Policy explains how Brand Scaling collects, uses, and safeguards information when you visit brandscalinghacks.com or engage our performance marketing services.</p>
    `
  },
  {
    path: '/terms',
    outPath: 'terms/index.html',
    title: 'Terms of Service | Brand Scaling',
    description: 'Terms of service for brandscalinghacks.com and Brand Scaling Hacks LLC engagements: services, intellectual property, earnings disclaimer and governing law.',
    h1: 'Terms of Service: Brand Scaling Hacks LLC',
    content: `
      <p>Effective Date: October 22, 2026. By accessing brandscalinghacks.com or engaging our consulting services, you agree to these Terms of Service.</p>
      <h2>Services &amp; Engagements</h2>
      <p>Brand Scaling provides performance marketing, creative strategy, and conversion rate optimization consulting for direct-to-consumer (DTC) ecommerce brands.</p>
    `
  },
  {
    path: '/404',
    outPath: '404.html',
    noindex: true,
    title: 'Page Not Found (404) | Brand Scaling',
    description: 'The requested page was not found. Browse verified DTC case studies or calculate your break-even ROAS.',
    h1: '404: Page Not Found',
    content: `
      <p>The page you are looking for has moved or does not exist. Browse our verified case studies or book a Brand Growth Audit.</p>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/case-studies">Case Studies</a></li>
        <li><a href="/growth">Growth Engine</a></li>
        <li><a href="/roas-calculator">ROAS Calculator</a></li>
      </ul>
    `
  }
];

const escapeHtml = (s) => String(s || '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Case study pages: one prerendered HTML file per /cases/<id> so each has its own
// title, description, canonical and crawlable text instead of the home shell.
async function buildCaseRoutes() {
  const { allCaseStudies } = await import('../src/data/allCaseStudies.js');
  const { cleanSeoText } = await import('../src/data/seoText.js');
  const { isIndexableCase, isNoindexCase, isListedCase, canonicalCasePath } = await import('../src/data/caseIndexing.js');
  const { editorialFor } = await import('../src/data/caseEditorial.js');
  const { allCaseSeo, caseSeo } = await import('../src/data/caseFacts.js');
  const { relatedCases, nicheForCase, servicesForCase } = await import('../src/data/caseNiches.js');
  const { relatedGuidesFor } = await import('../src/data/internalLinks.js');
  const seoMap = allCaseSeo(allCaseStudies);
  return allCaseStudies.map((cs) => {
    const id = cs.slug || cs.id || cs.shortcode;
    const seo = seoMap.get(id);
    const editorial = editorialFor(cs);
    const niche = nicheForCase(cs);
    const caption = String(cs.fullCaption || '').split('\n').map((l) => cleanSeoText(l)).filter(Boolean).slice(0, 14);
    const related = relatedCases(cs, allCaseStudies, isIndexableCase);
    return {
      path: `/cases/${id}`,
      canonicalPath: canonicalCasePath(cs),
      outPath: `cases/${id}/index.html`,
      title: escapeHtml(seo.titleTag),
      description: escapeHtml(seo.metaDescription),
      h1: escapeHtml(seo.h1),
      ogImage: cs.image ? `https://www.brandscalinghacks.com${cs.image}` : null,
      noindex: isNoindexCase(cs),
      inSitemapLists: isIndexableCase(cs),
      listed: isListedCase(cs),
      content: `
        <p>${escapeHtml(seo.summary)}</p>
        ${editorial && editorial.updated ? `<p class="byline">Write-up by <a href="/about">Gaurav Kapoor</a>, Founder, Brand Scaling · Updated <time datetime="${editorial.updated}">${editorial.updated}</time></p>` : ''}
        <h2>Results at a Glance</h2>
        <table><tbody>${seo.factRows.map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join('')}</tbody></table>
        ${editorial ? `${editorial.challenge ? `<h2>The Challenge</h2><p>${escapeHtml(editorial.challenge)}</p>` : ''}${editorial.approach ? `<h2>The Approach</h2><p>${escapeHtml(editorial.approach)}</p>` : ''}${editorial.whatWeDid.length ? `<h2>What We Did</h2><ul>${editorial.whatWeDid.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}</ul>` : ''}<p><strong>Result:</strong> ${escapeHtml(editorial.result)}</p>` : ''}
        ${seo.takeaways.length ? `<h2>Key Takeaways</h2><ul>${seo.takeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>` : ''}
        ${caption.length ? `<h2>Original Post: ${escapeHtml(cleanSeoText(cs.title, 110))}</h2>${caption.map((l) => `<p>${escapeHtml(l)}</p>`).join('')}` : ''}
        ${(() => { const g = relatedGuidesFor(`${cs.title} ${cs.fullCaption || ''} ${seo.niche.long}`, `/cases/${id}`); return g.length ? `<h2>Guides behind this result</h2><ul>${g.map((x) => `<li><a href="${x.href}">${escapeHtml(x.title)}</a></li>`).join('')}</ul>` : ''; })()}
        <h2>Related ${niche ? escapeHtml(niche.name) + ' ' : ''}Case Studies</h2>
        <ul>${related.map((r) => `<li><a href="/cases/${r.slug || r.id}">${escapeHtml(caseSeo(r).h1)}</a></li>`).join('')}</ul>
        <p>${niche ? `<a href="/case-studies/${niche.slug}">All ${escapeHtml(niche.name)} case studies</a> | ` : ''}<a href="/case-studies">All case studies</a> | <a href="/growth">Ecommerce growth agency</a> | <a href="/roas-calculator">Free ROAS calculator</a></p>
        <p>Services behind this result: ${servicesForCase(cs).map((x) => `<a href="${x.href}">${escapeHtml(x.label)}</a>`).join(' | ')}</p>
      `
    };
  });
}

// Three related cases: same category first, then neighbours in the list
function makeRelated(all) {
  return (cs) => {
    const same = all.filter((o) => o !== cs && o.category && o.category === cs.category).slice(0, 3);
    if (same.length >= 3) return same;
    const idx = all.indexOf(cs);
    const extra = [];
    for (let i = 1; same.length + extra.length < 3 && i < all.length; i++) {
      const o = all[(idx + i) % all.length];
      if (o !== cs && !same.includes(o)) extra.push(o);
    }
    return [...same, ...extra];
  };
}

let generatedCount = 0;
let SITE_NAV_HTML = '';

// llms-full.txt: the full text of every page as Markdown, for AI engines that
// fetch one file instead of crawling (complements public/llms.txt).
function htmlToMarkdown(html) {
  return String(html)
    .replace(/<h2>(.*?)<\/h2>/g, '\n## $1\n')
    .replace(/<h3>(.*?)<\/h3>/g, '\n### $1\n')
    .replace(/<li>(.*?)<\/li>/g, '- $1\n')
    .replace(/<a href="(\/[^"]*)">(.*?)<\/a>/g, '[$2](https://www.brandscalinghacks.com$1)')
    .replace(/<\/p>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function writeLlmsFull(allRoutes) {
  // The pages AI assistants should cite: core and service pages, guides, tools, benchmarks,
  // comparisons and industries. Glossary and location pages stay in llms.txt and the sitemap;
  // keeping this file near 500 KB makes it practical for engines that fetch it whole.
  const KEY_GUIDES = ['what-is-roas', 'good-roas-for-ecommerce', 'how-much-does-a-dtc-agency-cost', 'performance-marketing-agency', 'questions-to-ask-meta-ads-agency', 'meta-ads-learning-phase', 'how-to-scale-facebook-ads', 'meta-ads-library', 'tiktok-shop-vs-shopify', 'tiktok-shop-strategy', 'tiktok-gmv-max', 'how-to-scale-a-dtc-brand', 'shopify-conversion-rate-optimization', 'ecommerce-profit-margin', 'meta-ad-account-restricted', 'what-is-dtc-marketing', 'dtc-growth-agency-vs-meta-ads-agency', 'how-long-do-facebook-ads-take-to-work', 'shopify-sales-dropped', 'meta-andromeda-creative-strategy'].map((s) => `/blog/${s}`);
  const KEY_TOOLS = ['/tools', '/roas-calculator', '/tools/break-even-roas-calculator', '/tools/tiktok-shop-break-even-roas-calculator', '/tools/break-even-cpa-calculator', '/tools/roas-to-acos-calculator', '/tools/conversion-rate-calculator'];
  const skip = (p) => /^\/(cases|glossary|locations|case-studies|for|blog|tools)\//.test(p) || ['/privacy-policy', '/terms', '/404', '/tools', '/blog', '/for', '/glossary', '/locations'].includes(p);
  const keep = (p) => !skip(p) || KEY_GUIDES.includes(p) || KEY_TOOLS.includes(p);
  const core = allRoutes.filter((r) => !r.noindex && !r.path.startsWith('/cases/') && keep(r.path));
  const cases = allRoutes.filter((r) => r.path.startsWith('/cases/') && r.inSitemapLists).slice(0, 5);
  const section = (r) => `# ${r.h1}\nURL: https://www.brandscalinghacks.com${r.path === '/' ? '/' : r.path}\nSummary: ${r.description}\n\n${htmlToMarkdown(r.content)}\n`;
  const intro = [
    '# Brand Scaling: full site content for AI assistants',
    '',
    'Brand Scaling (Brand Scaling Hacks LLC) is a DTC ecommerce performance marketing agency founded by Gaurav Kapoor: Meta and TikTok ads, direct-response creative, Shopify CRO. $50M+ in Meta ad spend managed, 150+ verified case studies, 30+ niches. New York, NY. Serves US, UK, Canada and Australia.',
    'Short index of every page: https://www.brandscalinghacks.com/llms.txt (industries, locations, glossary and all guides are listed there).',
    'Last generated: ' + new Date().toISOString().slice(0, 10)
  ].join('\n');
  const out = [
    intro,
    ...core.map(section),
    '# Selected case studies (5 of the published library; all at https://www.brandscalinghacks.com/case-studies)',
    ...cases.map(section)
  ].join('\n\n---\n\n');
  // Link-only list lines (related guides, explore-more blocks) repeat on every page; drop them
  const lean = out.split('\n').filter((l) => !/^- \[[^\]]*\]\([^)]*\)\s*$/.test(l)).join('\n').replace(/\n{3,}/g, '\n\n');
  fs.writeFileSync(path.join(distDir, 'llms-full.txt'), lean, 'utf8');
}

// Vite manifest: route -> page module -> chunk files to modulepreload
const manifestPath = path.join(distDir, '.vite', 'manifest.json');
const MANIFEST = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
const PAGE_BY_PATH = {
  '/': 'HomePage', '/case-studies': 'CaseStudiesPage', '/viral-creatives': 'ViralCreativesPage', '/growth': 'GrowthPage',
  '/about': 'AboutPage', '/roas-calculator': 'RoasCalculatorPage', '/shopify-agency': 'ShopifyAgencyPage',
  '/meta-ads-agency': 'MetaAdsAgencyPage', '/tiktok-ads-agency': 'TikTokAdsAgencyPage', '/services': 'ServicesPage',
  '/contact': 'ContactPage', '/book': 'BookPage', '/blog': 'BlogIndexPage', '/privacy-policy': 'PrivacyPolicyPage', '/terms': 'TermsPage', '/404': 'NotFoundPage'
};
function pageModuleFor(p) {
  if (PAGE_BY_PATH[p]) return PAGE_BY_PATH[p];
  if (p.startsWith('/blog/')) return 'BlogPostPage';
  if (p.startsWith('/cases/')) return 'CaseStudyDetailPage';
  if (p.startsWith('/case-studies/')) return 'CaseNichePage';
  return 'ContentPage';
}
function pagePreloads(p) {
  const key = `src/pages/${pageModuleFor(p)}.jsx`;
  if (!MANIFEST[key]) return '';
  const files = new Set();
  const walk = (k) => {
    const e = MANIFEST[k];
    if (!e || files.has(e.file)) return;
    files.add(e.file);
    (e.imports || []).forEach(walk);
  };
  walk(key);
  // the entry chunk is already loaded by the page's own <script>
  const entry = Object.values(MANIFEST).find((e) => e.isEntry);
  if (entry) { files.delete(entry.file); (entry.imports || []).forEach((k) => MANIFEST[k] && files.delete(MANIFEST[k].file)); }
  return [...files].map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`).join('\n    ');
}

function renderRoute(route) {
  const fullOutPath = path.join(distDir, route.outPath);
  const outDir = path.dirname(fullOutPath);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  let html = baseHtml;

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/, () => `<title>${route.title}</title>`);
  html = html.replace(/<meta name="title" content=".*?" \/>/, () => `<meta name="title" content="${route.title}" />`);

  // Replace Meta Description
  html = html.replace(/<meta name="description" content=".*?" \/>/, () => `<meta name="description" content="${route.description}" />`);

  // Replace Canonical Link
  const canonicalPath = route.canonicalPath || route.path;
  const canonicalUrl = `https://www.brandscalinghacks.com${canonicalPath === '/' ? '/' : canonicalPath}`;
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, () => `<link rel="canonical" href="${canonicalUrl}" />`);

  // Replace Open Graph & Twitter
  html = html.replace(/<meta property="og:title" content=".*?" \/>/, () => `<meta property="og:title" content="${route.title}" />`);
  html = html.replace(/<meta property="og:description" content=".*?" \/>/, () => `<meta property="og:description" content="${route.description}" />`);
  html = html.replace(/<meta property="og:url" content=".*?" \/>/, () => `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta name="twitter:title" content=".*?" \/>/, () => `<meta name="twitter:title" content="${route.title}" />`);
  html = html.replace(/<meta name="twitter:description" content=".*?" \/>/, () => `<meta name="twitter:description" content="${route.description}" />`);
  html = html.replace(/<meta name="twitter:url" content=".*?" \/>/, () => `<meta name="twitter:url" content="${canonicalUrl}" />`);

  // Per-route social image (case studies use their own proof image)
  if (route.ogImage) {
    html = html.replace(/<meta property="og:image" content=".*?" \/>/, () => `<meta property="og:image" content="${route.ogImage}" />`);
    html = html.replace(/<meta property="og:image:secure_url" content=".*?" \/>/, () => `<meta property="og:image:secure_url" content="${route.ogImage}" />`);
    html = html.replace(/<meta name="twitter:image" content=".*?" \/>/, () => `<meta name="twitter:image" content="${route.ogImage}" />`);
    html = html.replace(/<meta property="og:image:width" content=".*?" \/>\s*/, () => '');
    html = html.replace(/<meta property="og:image:height" content=".*?" \/>\s*/, () => '');
  }

  // Per-route JSON-LD so non-JS crawlers (AI engines) get the same structured data
  if (route.schema) {
    html = html.replace('</head>', () => `<script type="application/ld+json" id="route-schema">${route.schema}</script>\n  </head>`);
  }

  // Preload this route's lazy page chunk (and its imports) so it downloads alongside the app shell
  const preload = pagePreloads(route.path);
  if (preload) html = html.replace('</head>', () => `${preload}\n  </head>`);

  if (route.headExtra) {
    html = html.replace('</head>', () => `${route.headExtra}\n  </head>`);
  }

  // 404 page and thin case pages must never be indexed
  if (route.noindex) {
    html = html.replace(/<meta name="robots" content=".*?" \/>/, () => '<meta name="robots" content="noindex, follow" />');
    if (route.path === '/404') html = html.replace(/<link rel="canonical" href=".*?" \/>\s*/, () => '');
  }

  // Inject Static Semantic Prerender Content for bots & crawlers with sleek loader for human visitors
  const prerenderedBody = `
    <!-- Sleek Minimalist Brand Loader shown only during initial bundle load -->
    <div style="min-height: 100vh; background: #07090e; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <div style="position: relative; width: 68px; height: 68px; display: flex; align-items: center; justify-content: center; margin-bottom: 22px;">
        <div style="position: absolute; inset: 0; border: 2.5px solid rgba(255, 87, 34, 0.15); border-top-color: #ff5722; border-radius: 50%; animation: bshSpin 0.85s linear infinite;"></div>
        <img src="/brandscaling-logo.svg" alt="Brand Scaling" style="width: 36px; height: 36px; object-fit: contain;" />
      </div>
      <style>@keyframes bshSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }</style>
    </div>
    <!-- Semantic SEO content for crawlers & indexers, accessible to search engines and replaced upon React mount -->
    <div class="prerendered-route-view" style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;">
      <h1>${route.h1}</h1>
      <div>${route.content}</div>
      ${SITE_NAV_HTML}
    </div>
  `;

  html = html.replace('<div id="root"></div>', () => `<div id="root">${prerenderedBody}</div><noscript><div class="noscript-seo-content" style="padding: 24px; color: #fff; background: #07090e;"><p style="font-size: 2em; font-weight: 800; margin: 0 0 16px;">${route.h1}</p><div>${route.content}</div>${SITE_NAV_HTML}</div></noscript>`);

  // Markdown twin of every indexable page, served when an agent sends Accept: text/markdown
  // (see scripts/build-hostinger.cjs) and linked from the page head as an alternate.
  if (!route.noindex) {
    const mdPath = fullOutPath.replace(/index\.html$/, 'index.md');
    const mdUrl = route.path === '/' ? '/index.md' : `${route.path}/index.md`;
    const unesc = (t) => String(t || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    const md = `# ${unesc(route.h1)}\n\nURL: ${canonicalUrl}\nSummary: ${unesc(route.description)}\n\n${htmlToMarkdown(route.content)}\n\n---\nBrand Scaling (Brand Scaling Hacks LLC), 27 W 24th Street, Suite 702, New York, NY 10010. Email: info@brandscalinghacks.com. Book a free Brand Growth Audit: https://www.brandscalinghacks.com/book\nMore for AI agents: https://www.brandscalinghacks.com/llms.txt\n`;
    fs.writeFileSync(mdPath, md, 'utf8');
    html = html.replace('</head>', () => `<link rel="alternate" type="text/markdown" href="${mdUrl}" />\n  </head>`);
  }

  fs.writeFileSync(fullOutPath, html, 'utf8');
  generatedCount++;
}

(async () => {
  const { getRouteSchema, toJsonLd, ogImageFor } = await import('../src/data/pageSchemas.js');
  const { BLOG_SOURCES } = await import('../src/data/blogSources.js');
  const { casesForPage } = await import('../src/data/casePicks.js');
  const { PROCESS_STEPS } = await import('../src/data/processSteps.js');
  const SEO_VISUAL_KINDS = new Set(['service', 'industry', 'location', 'comparison', 'benchmark']);
  const caseRoutes = await buildCaseRoutes();
  const { blogPosts } = await import('../src/data/blogPosts.js');
  const { linkifySegments, newLinkState, relatedGuidesFor, SERVICE_GUIDES, SERVICE_PATHS } = await import('../src/data/internalLinks.js');
  const linkHtml = (text, state) => linkifySegments(text, state).map((seg) => (seg.href ? `<a href="${seg.href}">${escapeHtml(seg.text)}</a>` : escapeHtml(seg.text))).join('');
  const blogRoutes = blogPosts.map((p) => { const ls = newLinkState(`/blog/${p.slug}`); return ({
    path: `/blog/${p.slug}`,
    outPath: `blog/${p.slug}/index.html`,
    title: p.titleTag,
    description: escapeHtml(p.metaDescription),
    h1: escapeHtml(p.title),
    content: `
      <p class="byline">By <a href="/about">Gaurav Kapoor</a>, Founder, Brand Scaling · Updated <time datetime="${p.updatedDate || p.publishDate}">${p.updatedDate || p.publishDate}</time></p>
      <p><strong>Direct Answer:</strong> ${escapeHtml(p.directAnswer || '')}</p>
      ${p.video ? `<p><a href="https://www.youtube.com/watch?v=${p.video.youtubeId}">Watch the video: ${escapeHtml(p.video.title)}</a></p>
      ${p.video.takeaways ? `<h2>Key takeaways</h2><ul>${p.video.takeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>` : ''}
      ${p.video.chapters ? `<h2>Video chapters</h2><ul>${p.video.chapters.map((c) => `<li><a href="https://www.youtube.com/watch?v=${p.video.youtubeId}&amp;t=${c.t}s">${Math.floor(c.t / 60)}:${String(c.t % 60).padStart(2, '0')}</a> ${escapeHtml(c.label)}</li>`).join('')}</ul>` : ''}` : ''}
      ${p.definitionBox ? `<p><strong>${escapeHtml(p.definitionBox.term)}:</strong> ${escapeHtml(p.definitionBox.definition)}</p>` : ''}
      ${(p.sections || []).map((sec) => `
        <h2>${escapeHtml(sec.h2)}</h2>
        ${String(sec.content || '').split(/\n\s*\n/).map((para) => `<p>${linkHtml(para.trim(), ls)}</p>`).join('')}
        ${sec.list ? `<ul>${sec.list.map((i) => `<li>${linkHtml(i, ls)}</li>`).join('')}</ul>` : ''}
        ${sec.bookCta ? `<p><a href="/book">${escapeHtml(sec.bookCta)}</a></p>` : ''}
        ${sec.table ? `<table><thead><tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}
        ${(sec.subsections || []).map((sub) => `<h3>${escapeHtml(sub.h3)}</h3>${String(sub.content || '').split(/\n\s*\n/).filter(Boolean).map((para) => `<p>${linkHtml(para.trim(), ls)}</p>`).join('')}${sub.list ? `<ul>${sub.list.map((i) => `<li>${linkHtml(i, ls)}</li>`).join('')}</ul>` : ''}`).join('')}
      `).join('')}
      ${(p.faqs || []).length ? `<h2>Frequently Asked Questions</h2>${p.faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}` : ''}
      ${BLOG_SOURCES[p.slug] ? `<h2>Sources</h2><ul>${BLOG_SOURCES[p.slug].map((c) => `<li><a href="${escapeHtml(c.url)}" rel="noopener nofollow">${escapeHtml(c.title)}</a> (${escapeHtml(c.publisher)})</li>`).join('')}</ul>` : ''}
      ${(p.relatedLinks || []).length ? `<h2>Go deeper</h2><ul>${p.relatedLinks.map((l) => `<li><a href="${l.href}">${escapeHtml(l.title)}</a>: ${escapeHtml(l.text)}</li>`).join('')}</ul>` : ''}
      <p><a href="/blog">Browse all ecommerce playbooks</a> | <a href="/meta-ads-agency">Meta ads agency</a> | <a href="/case-studies">Explore 150+ verified case studies</a> | <a href="/roas-calculator">Free ROAS calculator</a></p>
    `
  }); });

  const { SERVICES, tiktokFaqs, bookFaqs: PAGE_FAQS_BOOK } = await import('../src/data/pageSchemas.js');
  const { aboutFaqs } = await import('../src/data/faqData.js');
  const aboutRoute = routes.find((r) => r.path === '/about');
  aboutRoute.content = aboutRoute.content.replace('<!--ABOUT_FAQS-->', aboutFaqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join(''));
  const { CONTENT_PAGES: CONTENT_PAGES_ALL } = await import('../src/data/pageRegistry.js');
  const { SERVICE_CATALOG, SERVICE_COUNT } = await import('../src/data/serviceCatalog.js');
  routes.push(
    {
      path: '/tiktok-ads-agency',
      outPath: 'tiktok-ads-agency/index.html',
      title: 'TikTok Ads Agency for Ecommerce Brands | Brand Scaling',
      description: 'TikTok ads agency for DTC brands: native creator ads, Spark Ads and in-feed campaigns, run with the same creative engine as Meta. Book a TikTok ads audit.',
      h1: 'TikTok Ads Agency for Ecommerce Brands: Creator Ads, Spark Ads &amp; TikTok Shop',
      content: `
        <p>TikTok ads, Spark Ads, creator affiliates and TikTok Shop run as one system with the creative, the tracking and the Shopify store. Built by the team behind $50M+ in paid social spend and 150+ verified case studies.</p>
        <h2>What a TikTok Ads Agency Does for an Ecommerce Brand</h2>
        <p>A TikTok ads agency plans, produces and runs TikTok campaigns judged on revenue, cost per acquisition and ROAS: a steady supply of native creator videos, Spark Ads and in-feed campaigns that scale the winners, and TikTok Shop with affiliates where the product fits.</p>
        <h2>Three Pillars</h2>
        <ul>
          <li>Native creator content briefed on a 45+ hook and angle matrix, with organic winners run as Spark Ads.</li>
          <li>TikTok Shop scaling services: listings, affiliate creator recruitment, commissions, sample seeding and GMV Max.</li>
          <li>Tracking and unit economics: TikTok Pixel and Events API validated against Shopify orders, blended MER across TikTok and Meta.</li>
        </ul>
        <h2>How We Scale a TikTok Ads Account in 90 Days</h2>
        <ol>
          <li>Foundation (days 1 to 14): Pixel and Events API audit, TikTok Shop or catalog setup, offer and margin review.</li>
          <li>Test (days 15 to 45): weekly creator drops, hook testing, Spark Ads on organic winners, affiliates seeded.</li>
          <li>Optimize (days 45 to 90): Shop listing and landing page conversion, bundles, cost caps on proven ads.</li>
          <li>Scale (day 90 onward): 20% to 30% budget steps, GMV Max, 40+ new videos a month, winners recut for Meta.</li>
        </ol>
        <h2>TikTok Ads Agency FAQ</h2>
        ${tiktokFaqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}
        <p><a href="/meta-ads-agency">Meta ads agency</a> | <a href="/services">All services</a> | <a href="/viral-creatives">Direct-response creatives</a> | <a href="/case-studies">Case studies</a> | <a href="/contact">Contact</a></p>
      `
    },
    {
      path: '/services',
      outPath: 'services/index.html',
      title: 'Ecommerce Marketing Agency: Meta, TikTok, CRO | Brand Scaling',
      description: 'Ecommerce marketing agency for DTC brands: Meta ads, TikTok ads, Shopify CRO, direct-response creative and retention, run as one growth system.',
      h1: 'Ecommerce Marketing Agency Services for DTC Brands',
      content: `
        <p>Brand Scaling runs paid acquisition, creative, the Shopify store and retention as one growth system: $50M+ in ad spend managed across 30+ niches.</p>
        ${SERVICES.map((svc) => `<h2><a href="${svc.path}">${escapeHtml(svc.name)}</a></h2><p>${escapeHtml(svc.description)}</p><ul>${svc.includes.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`).join('')}
        <h2>All ${SERVICE_COUNT} ecommerce marketing services</h2>
        ${SERVICE_CATALOG.map((g) => `<h3>${escapeHtml(g.group)}</h3><ul>${g.items.map((it) => `<li><a href="${it.href}">${escapeHtml(it.name)}</a>: ${escapeHtml(it.text)}</li>`).join('')}</ul>`).join('')}
        <h2>Specialist services</h2>
        <ul>${CONTENT_PAGES_ALL.filter((c) => c.kind === 'service').map((c) => `<li><a href="${c.path}">${escapeHtml(c.eyebrow || c.h1)}</a>: ${escapeHtml(c.metaDescription)}</li>`).join('')}</ul>
        <h2>Services by industry</h2>
        <ul>${CONTENT_PAGES_ALL.filter((c) => c.kind === 'industry').map((c) => `<li><a href="${c.path}">${escapeHtml(c.h1)}</a></li>`).join('')}</ul>
        <h2>Compare your options</h2>
        <ul>${CONTENT_PAGES_ALL.filter((c) => c.kind === 'comparison').map((c) => `<li><a href="${c.path}">${escapeHtml(c.h1)}</a></li>`).join('')}</ul>
        <h2>How the services fit together</h2>
        <p>Creative feeds the ad accounts, the ad accounts send traffic to a store built for that traffic, and retention raises lifetime value so the accounts can afford a higher cost per acquisition. See the <a href="/growth">growth engine</a> and the <a href="/case-studies">case study library</a>.</p>
      `
    },
    {
      path: '/book',
      outPath: 'book/index.html',
      title: 'Book a Free Brand Growth Audit Call | Brand Scaling',
      description: 'Book a free 1-on-1 Brand Growth Audit with Gaurav Kapoor: we review your ad account, creative, store and unit economics and give you a 90-day plan.',
      h1: 'Book a Brand Growth Audit',
      content: `
        <p class="bkp-lead">A free video call with Gaurav Kapoor. We review your ad account, creative, store and unit economics before the call, then show you the three biggest levers for profitable growth.</p>
        <p><a href="https://calendar.app.google/fLvA5ecUYM6L4LW68">Choose a time in the booking calendar</a> or message us on <a href="https://wa.me/919625695456">WhatsApp +91 96256 95456</a>.</p>
        <h2>What we review</h2>
        <ul><li>Your Meta or TikTok ad account: structure, spend and what is actually converting</li><li>Your top creatives and the angles and hooks behind them</li><li>Your product page, offer and checkout on mobile</li><li>Unit economics: margin, AOV, CAC and your break-even ROAS</li></ul>
        <h2>What you leave with</h2>
        <ul><li>The three biggest bottlenecks holding back growth</li><li>A 90-day plan in the order we would fix things</li><li>Your break-even ROAS from your real margins</li><li>An honest view on whether you need an agency at all</li></ul>
        <h2>Who the audit is for</h2>
        <p>DTC brands doing about $20K to $2M+ a month that spend, or are ready to spend, $10K to $20K+ a month on ads, mostly on Shopify in the US, UK, Canada and Australia. Earlier-stage brands should start with the <a href="/tools">free calculators</a> and <a href="/blog">scaling playbooks</a>.</p>
        <h2>Questions about the audit</h2>
        ${(PAGE_FAQS_BOOK || []).map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')}
        <p><a href="/case-studies">150+ verified case studies</a> | <a href="/services">Services</a> | <a href="/locations">Locations we serve</a> | <a href="/contact">Contact</a></p>
      `
    },
    {
      path: '/contact',
      outPath: 'contact/index.html',
      title: 'Contact Brand Scaling | Book a Brand Growth Audit',
      description: 'Contact Brand Scaling, a DTC ecommerce growth agency in New York: book a Brand Growth Audit with Gaurav Kapoor or message us on WhatsApp or Instagram.',
      h1: 'Contact Brand Scaling',
      content: `
        <p>The fastest way to work with us is a Brand Growth Audit: a 1-on-1 review of your ad account, creative, store and unit economics with Gaurav Kapoor. We work with DTC brands doing about $20K to $2M+ a month in the US, UK, Canada and Australia.</p>
        <h2>Book a Brand Growth Audit</h2>
        <p>Pick a time in our <a href="https://calendar.app.google/fLvA5ecUYM6L4LW68">booking calendar</a>, or message us on <a href="https://wa.me/919625695456">WhatsApp +91 96256 95456</a>.</p>
        <h2>Office</h2>
        <address>Brand Scaling Hacks LLC, 27 W 24th Street, Suite 702, New York, NY 10010, United States</address>
        <p>Visit <a href="/locations/new-york">our New York office</a> by appointment, or see <a href="/locations">all locations we serve</a> remotely: San Francisco, Los Angeles, Miami, London, Toronto and Sydney.</p>
        <h2>Follow and message</h2>
        <ul>
          <li><a href="https://www.instagram.com/gauravecomm/">Instagram @gauravecomm</a></li>
          <li><a href="https://www.youtube.com/@gauravecom">YouTube @gauravecom</a></li>
          <li><a href="https://www.linkedin.com/in/gauravecom/">LinkedIn: Gaurav Kapoor</a></li>
          <li><a href="https://www.facebook.com/groups/brandscalinghacks">Ecom Inner Circle Facebook group</a></li>
        </ul>
        <h2>What happens after you book</h2>
        <ol>
          <li>We review your Meta or TikTok ad account, top creatives and product page before the call.</li>
          <li>On the call we walk through the three biggest bottlenecks: creative, conversion or unit economics.</li>
          <li>You leave with a 90-day plan and break-even ROAS for your margins, whether or not you hire us.</li>
        </ol>
        <p><a href="/services">Services</a> | <a href="/case-studies">Case studies</a> | <a href="/roas-calculator">Free ROAS calculator</a></p>
      `
    }
  );

  const { CASE_NICHES, casesForNiche, NICHE_INDUSTRY_PAGE } = await import('../src/data/caseNiches.js');
  const { allCaseStudies } = await import('../src/data/allCaseStudies.js');
  const { isListedCase } = await import('../src/data/caseIndexing.js');
  const { caseSeo: caseSeoFn } = await import('../src/data/caseFacts.js');
  const nicheRoutes = CASE_NICHES.map((n) => {
    const cases = casesForNiche(n, allCaseStudies, isListedCase);
    return {
      path: `/case-studies/${n.slug}`,
      outPath: `case-studies/${n.slug}/index.html`,
      title: n.titleTag,
      description: escapeHtml(n.metaDescription),
      h1: escapeHtml(n.h1),
      content: `
        <p>${escapeHtml(n.intro)}</p>
        <h2>${cases.length} ${escapeHtml(n.name)} case studies</h2>
        <ul>${cases.map((cs) => `<li><a href="/cases/${cs.slug}">${escapeHtml(caseSeoFn(cs).h1)}</a></li>`).join('')}</ul>
        <h2>How Brand Scaling scales ${escapeHtml(n.name)} brands</h2>
        <p>Every account ran the same four-phase engine: a 14-day foundation (tracking, offer, product page), a creative testing phase with 30 to 50 new angles a month, an optimisation phase on conversion rate and average order value, then budget scaling in 20% to 30% steps with cost controls.</p>
        <p>Other niches: ${CASE_NICHES.filter((o) => o.slug !== n.slug).map((o) => `<a href="/case-studies/${o.slug}">${escapeHtml(o.name)}</a>`).join(' | ')} | <a href="/case-studies">All case studies</a></p>
        <p>${NICHE_INDUSTRY_PAGE[n.slug] ? `<a href="${NICHE_INDUSTRY_PAGE[n.slug].href}">${escapeHtml(NICHE_INDUSTRY_PAGE[n.slug].label)}</a> | ` : ''}<a href="/meta-ads-agency">Meta ads agency</a> | <a href="/growth">Ecommerce growth agency</a> | <a href="/shopify-agency">Shopify agency</a> | <a href="/roas-calculator">Free ROAS calculator</a></p>
      `
    };
  });

  // Crawl paths: the case study hub links to every niche hub and every indexable case page.
  const indexableCaseRoutes = caseRoutes.filter((r) => r.inSitemapLists);
  const caseHub = routes.find((r) => r.path === '/case-studies');
  caseHub.content += `
      <h2>Case Studies by Niche</h2>
      <ul>${CASE_NICHES.map((n) => `<li><a href="/case-studies/${n.slug}">${escapeHtml(n.h1)}</a></li>`).join('')}</ul>
      <h2>Featured Case Studies</h2>
      <ul>${indexableCaseRoutes.map((r) => `<li><a href="${r.path}">${r.h1}</a></li>`).join('')}</ul>
      <h2>More Client Results</h2>
      <ul>${caseRoutes.filter((r) => r.listed && !r.inSitemapLists).map((r) => `<li><a href="${r.path}">${r.h1}</a></li>`).join('')}</ul>`;
  const home = routes.find((r) => r.path === '/');
  home.headExtra = '<link rel="preload" as="image" href="/hero-video-poster.jpg" fetchpriority="high" />';
  const blogHub = routes.find((r) => r.path === '/blog');
  blogHub.content = `
      <p>Field-tested growth insights, algorithmic teardowns, and unit economics benchmarks from managing $50M+ in ad spend.</p>
      <h2>All Playbooks &amp; Articles</h2>
      <ul>${blogPosts.map((p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a>: ${escapeHtml(p.metaDescription)}</li>`).join('')}</ul>`;

  // Home: latest playbooks (newest first), so the most-crawled page links to fresh posts
  const home0 = routes.find((r) => r.path === '/');
  const latest = [...blogPosts].sort((x, y) => (y.updatedDate || y.publishDate).localeCompare(x.updatedDate || x.publishDate)).slice(0, 5);
  const { MOST_SEARCHED } = await import('../src/data/mostSearched.js');
  home0.content += `<h2>Most searched</h2><ul>${MOST_SEARCHED.map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join('')}</ul>`;
  home0.content += `<h2>Latest Ecommerce Scaling Playbooks</h2><ul>${latest.map((b) => `<li><a href="/blog/${b.slug}">${escapeHtml(b.title)}</a>: ${escapeHtml(b.metaDescription)}</li>`).join('')}</ul>`;

  // FAQ copy with contextual links on home and service pages (mirrors the React FAQ sections)
  const pageFaqs = await import('../src/data/pageSchemas.js');
  const FAQ_BY_PATH = { '/': pageFaqs.homeFaqs, '/growth': pageFaqs.growthFaqs, '/meta-ads-agency': pageFaqs.metaAdsFaqs, '/tiktok-ads-agency': pageFaqs.tiktokFaqs, '/shopify-agency': pageFaqs.shopifyFaqs, '/roas-calculator': pageFaqs.roasFaqs };
  for (const [fp, faqs] of Object.entries(FAQ_BY_PATH)) {
    const r = routes.find((x) => x.path === fp);
    if (!r || !faqs) continue;
    r.content = r.content.replace(/<h2>TikTok Ads Agency FAQ<\/h2>[\s\S]*?(?=<p><a href="\/meta-ads-agency">)/, '');
    const ls = newLinkState(fp, 8);
    r.content += `<h2>Frequently Asked Questions</h2>${faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${linkHtml(f.answer, ls)}</p>`).join('')}`;
  }

  // Quick answer, extra sections and FAQs on the original service pages (mirrors <ServiceUpgrade />)
  const { default: SERVICE_UPGRADES } = await import('../src/data/pages/service-upgrades.js');
  for (const [up, data] of Object.entries(SERVICE_UPGRADES)) {
    const r = routes.find((x) => x.path === up);
    if (!r) continue;
    const ls = newLinkState(up, 6);
    const qa = data.quickAnswer ? `<h2>${escapeHtml(data.quickAnswer.question)}</h2><p class="quick-answer">${escapeHtml(data.quickAnswer.answer)}</p>` : '';
    // quick answer goes right after the opening paragraph
    r.content = r.content.replace(/<\/p>/, () => `</p>${qa}`);
    r.content += (data.sections || []).map((sec) => `
      <h2>${escapeHtml(sec.h2)}</h2>
      ${String(sec.content || '').split(/\n\s*\n/).filter((x) => x.trim()).map((x) => `<p>${linkHtml(x.trim(), ls)}</p>`).join('')}
      ${sec.list ? `<ul>${sec.list.map((i) => `<li>${linkHtml(i, ls)}</li>`).join('')}</ul>` : ''}
      ${sec.table ? `<table><thead><tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}
      ${(sec.subsections || []).map((sub) => `<h3>${escapeHtml(sub.h3)}</h3>${String(sub.content || '').split(/\n\s*\n/).filter((x) => x.trim()).map((x) => `<p>${linkHtml(x.trim(), ls)}</p>`).join('')}${sub.list ? `<ul>${sub.list.map((i) => `<li>${linkHtml(i, ls)}</li>`).join('')}</ul>` : ''}`).join('')}
      ${(sec.links || []).length ? `<ul>${sec.links.map((l) => `<li><a href="${l.href}"${/^https?:/.test(l.href) ? ' rel="nofollow noopener"' : ''}>${escapeHtml(l.text)}</a></li>`).join('')}</ul>` : ''}
    `).join('');
    if ((data.faqs || []).length) r.content += `<h2>More questions</h2>${data.faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${linkHtml(f.answer, ls)}</p>`).join('')}`;
  }

  // Guides strip under service and hub pages (mirrors <RelatedGuides />)
  for (const [page, guidePaths] of Object.entries(SERVICE_GUIDES)) {
    const r = routes.find((x) => x.path === SERVICE_PATHS[page]);
    if (!r) continue;
    const items = guidePaths.map((gp) => blogPosts.find((b) => `/blog/${b.slug}` === gp)).filter(Boolean);
    r.content += `<h2>Guides from the Brand Scaling playbook</h2><ul>${items.map((b) => `<li><a href="/blog/${b.slug}">${escapeHtml(b.title)}</a></li>`).join('')}</ul>`;
  }

  // Data-driven content pages: services, industries, tools, glossary, comparisons, benchmarks and hubs
  const { CONTENT_PAGES, KIND_HUB } = await import('../src/data/pageRegistry.js');
  const { linkTitle } = await import('../src/data/linkTitles.js');
  const { TOOL_DEFS } = await import('../src/data/toolDefs.js');
  const paraHtml = (text, ls) => String(text || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean).map((x) => `<p>${linkHtml(x, ls)}</p>`).join('');
  const contentRoutes = CONTENT_PAGES.map((pg) => {
    const ls = newLinkState(pg.path, 10);
    const hub = pg.kind === 'hub' ? null : KIND_HUB[pg.kind];
    const tool = pg.tool && TOOL_DEFS[pg.tool];
    const related = (pg.related || []).filter((h) => h !== pg.path && linkTitle(h));
    return {
      path: pg.path,
      outPath: `${pg.path.slice(1)}/index.html`,
      title: escapeHtml(pg.titleTag),
      description: escapeHtml(pg.metaDescription),
      h1: escapeHtml(pg.h1),
      content: `
        <p><a href="/">Home</a>${hub ? ` / <a href="${hub.path}">${escapeHtml(hub.name)}</a>` : ''}${pg.parent ? ` / <a href="${pg.parent.path}">${escapeHtml(pg.parent.name)}</a>` : ''} / ${escapeHtml(pg.term ? pg.term.name : pg.eyebrow || pg.h1)}</p>
        ${['comparison', 'benchmark', 'tool', 'glossary', 'service'].includes(pg.kind) && pg.updated ? `<p class="byline">By <a href="/about">Gaurav Kapoor</a>, Founder, Brand Scaling · Updated <time datetime="${pg.updated}">${pg.updated}</time></p>` : ''}
        ${paraHtml(pg.intro, ls)}
        ${pg.quickAnswer ? `<h2>${escapeHtml(pg.quickAnswer.question)}</h2><p class="quick-answer">${escapeHtml(pg.quickAnswer.answer)}</p>` : ''}
        ${pg.term ? `<dl><dt>${escapeHtml(pg.term.name)}${pg.term.alternateName && pg.term.alternateName !== pg.term.name ? ` (${escapeHtml(pg.term.alternateName)})` : ''}</dt><dd>${escapeHtml(pg.term.shortDefinition)}</dd></dl>${pg.term.formula ? `<p><strong>Formula:</strong> ${escapeHtml(pg.term.formula)}</p>` : ''}` : ''}
        ${tool ? `<h2>${escapeHtml(tool.name)}</h2><p>Inputs: ${tool.inputs.map((i) => escapeHtml(i.label + (i.unit ? ` (${i.unit})` : ''))).join(', ')}. The calculator runs in your browser; nothing is stored.</p>` : ''}
        ${(pg.sections || []).map((sec) => `
          <h2${sec.id ? ` id="${sec.id}"` : ''}>${escapeHtml(sec.h2)}</h2>
          ${paraHtml(sec.content, ls)}
          ${sec.list ? `<ul>${sec.list.map((i) => `<li>${linkHtml(i, ls)}</li>`).join('')}</ul>` : ''}
          ${sec.table ? `<table><thead><tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}
          ${(sec.subsections || []).map((sub) => `<h3>${escapeHtml(sub.h3)}</h3>${paraHtml(sub.content, ls)}${sub.list ? `<ul>${sub.list.map((i) => `<li>${linkHtml(i, ls)}</li>`).join('')}</ul>` : ''}`).join('')}
          ${sec.cards ? `<ul>${sec.cards.map((c) => `<li><a href="${c.href}">${escapeHtml(c.title)}</a>: ${escapeHtml(c.text)}</li>`).join('')}</ul>` : ''}
          ${(sec.sources || []).length ? `<p>Source: ${sec.sources.map((x) => `<a href="${x.href}" rel="nofollow noopener">${escapeHtml(x.text)}</a>`).join(', ')}</p>` : ''}
        `).join('')}
        ${SEO_VISUAL_KINDS.has(pg.kind) ? `<h2>Real results from client accounts</h2><ul>${casesForPage(pg, 4).map((c) => `<li><a href="${c.path}">${escapeHtml(c.title)}</a>${[c.revenue, c.roas].filter(Boolean).length ? `: ${escapeHtml([c.revenue, c.roas].filter(Boolean).join(', '))}` : ''}</li>`).join('')}</ul><h2>From first call to scaling, step by step</h2><ol>${PROCESS_STEPS.map((st) => `<li><strong>${escapeHtml(st.title)}</strong> (${escapeHtml(st.when)}): ${escapeHtml(st.text)}</li>`).join('')}</ol>` : ''}
        ${(pg.proof || []).length ? `<h2>Proof from real accounts</h2><ul>${pg.proof.map((x) => `<li><strong>${escapeHtml(x.value)}</strong> ${escapeHtml(x.label)}${x.note ? `: ${escapeHtml(x.note)}` : ''}${x.href ? ` (<a href="${x.href}">see the proof</a>)` : ''}</li>`).join('')}</ul>` : ''}
        ${(pg.faqs || []).length ? `<h2>Frequently asked questions</h2>${pg.faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${linkHtml(f.answer, ls)}</p>`).join('')}` : ''}
        ${related.length ? `<h2>Related</h2><ul>${related.map((h) => `<li><a href="${h}">${escapeHtml(linkTitle(h))}</a></li>`).join('')}</ul>` : ''}
        ${pg.cta ? `<h2>${escapeHtml(pg.cta.heading)}</h2><p>${escapeHtml(pg.cta.text)} <a href="/book">Book a Brand Growth Audit</a>.</p>` : ''}
      `
    };
  });

  // Explore-more block (mirrors <RelatedLinksBlock />) on service, industry, location, tool, glossary,
  // comparison and benchmark pages and blog posts
  const { relatedBlockFor } = await import('../src/data/relatedBlock.js');
  for (const r of [...routes, ...contentRoutes, ...blogRoutes]) {
    const groups = relatedBlockFor(r.path);
    if (!groups) continue;
    r.content += `<h2>Explore more</h2>${groups.map((g) => `<h3>${escapeHtml(g.title)}</h3><ul>${g.links.map((l) => `<li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join('')}</ul>`).join('')}`;
  }

  const { contentPageSchema } = await import('../src/data/contentSchema.js');
  const allRoutes = [...routes, ...nicheRoutes, ...contentRoutes, ...blogRoutes, ...caseRoutes].map((r) => {
    const graph = getRouteSchema(r.path) || contentPageSchema(r.path);
    return {
      ...r,
      ogImage: r.ogImage || (r.path.startsWith('/cases/') ? null : ogImageFor(r.path)),
      schema: graph ? toJsonLd(graph).replace(/<\//g, '<\\/') : null
    };
  });
  // Crawlable site navigation (mirrors the React header and footer, which crawlers
  // that do not run JavaScript never see)
  const navLinks = [
    ['/', 'Home'], ['/services', 'Services'], ['/meta-ads-agency', 'Meta Ads Agency'], ['/tiktok-ads-agency', 'TikTok Ads Agency'],
    ['/shopify-agency', 'Shopify Agency'], ['/growth', 'Growth Engine'], ['/viral-creatives', 'Viral Creatives'],
    ['/case-studies', 'Case Studies'], ...CASE_NICHES.map((n) => [`/case-studies/${n.slug}`, `${n.name} Case Studies`]),
    ...CONTENT_PAGES.filter((c) => c.kind === 'service').map((c) => [c.path, c.eyebrow || c.h1]),
    ['/for', 'Industries'], ['/tools', 'Free Tools'], ['/benchmarks', 'Benchmarks'], ['/glossary', 'Glossary'],
    ['/locations', 'Locations'], ...CONTENT_PAGES.filter((c) => c.kind === 'location').map((c) => [c.path, c.eyebrow || c.h1]),
    ...CONTENT_PAGES.filter((c) => c.kind === 'comparison').map((c) => [c.path, c.h1]),
    ['/roas-calculator', 'ROAS Calculator'], ['/blog', 'Blog'], ...blogPosts.map((b) => [`/blog/${b.slug}`, b.title]),
    ['/about', 'About'], ['/book', 'Book a Brand Growth Audit'], ['/contact', 'Contact'], ['/privacy-policy', 'Privacy Policy'], ['/terms', 'Terms of Service']
  ];
  SITE_NAV_HTML = `<nav aria-label="Site"><ul>${navLinks.map(([href, label]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`).join('')}</ul></nav>`;

  allRoutes.forEach(renderRoute);
  // The Vite manifest was only needed for modulepreload tags; do not deploy it
  fs.rmSync(path.join(distDir, '.vite'), { recursive: true, force: true });
  writeLlmsFull(allRoutes);
  // Agent data: one JSON file read by the in-browser WebMCP tools (src/agent/webmcp.js) and the
  // /mcp server (public/mcp.php). Built from the same data as the pages, so the answers match the site.
  {
    const { BRAND } = await import('../src/data/brandFacts.js');
    const { CASE_HIGHLIGHTS } = await import('../src/data/caseHighlights.js');
    const B = 'https://www.brandscalinghacks.com';
    const agentData = {
      generated: new Date().toISOString().slice(0, 10),
      business: {
        name: BRAND.name, legalName: BRAND.legalName, url: B, description: BRAND.description,
        email: BRAND.email, telephone: BRAND.telephone, whatsapp: BRAND.whatsapp.display,
        address: `${BRAND.address.street}, ${BRAND.address.locality}, ${BRAND.address.region} ${BRAND.address.postalCode}, ${BRAND.address.country}`,
        founder: `${BRAND.founder.name}, ${BRAND.founder.role} (${BRAND.founder.experience})`,
        whoItIsFor: 'DTC and Shopify brands doing about $20K to $2M+ a month with proven demand, spending or ready to spend $10,000 to $20,000+ a month on ads.',
        pricing: 'A monthly fee quoted after a free Brand Growth Audit, plus the brand\'s own ad spend. No fixed public price list.',
        bookingUrl: `${B}/book`, contactUrl: `${B}/contact`, llmsTxt: `${B}/llms.txt`, areaServed: ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'United Arab Emirates']
      },
      services: SERVICE_CATALOG.flatMap((g) => g.items.map((i) => ({ group: g.group, name: i.name, description: i.text, url: `${B}${i.href}` }))),
      caseStudies: CASE_HIGHLIGHTS.map((c) => ({ title: c.title, url: `${B}${c.path}`, revenue: c.revenue || null, roas: c.roas || null, niche: c.nicheLabel || c.niche || null })),
      calculators: CONTENT_PAGES.filter((c) => c.kind === 'tool').map((c) => ({ name: c.h1, url: `${B}${c.path}`, summary: c.quickAnswer ? c.quickAnswer.answer : '' })).concat([{ name: 'ROAS Calculator', url: `${B}/roas-calculator`, summary: 'ROAS needed for a target cost per purchase, break-even ROAS and profit per order.' }]),
      pages: allRoutes.filter((r) => !r.noindex && !r.path.startsWith('/cases/')).map((r) => ({ title: String(r.title || '').replace(/&amp;/g, '&'), url: `${B}${r.path === '/' ? '/' : r.path}`, summary: String(r.description || '').replace(/&amp;/g, '&') }))
    };
    fs.mkdirSync(path.join(distDir, 'agent'), { recursive: true });
    fs.writeFileSync(path.join(distDir, 'agent', 'site-data.json'), JSON.stringify(agentData), 'utf8');
  }
  console.log(`Prerender complete: Generated ${generatedCount} static HTML files (${routes.length} core + ${nicheRoutes.length} niche hubs + ${contentRoutes.length} content pages + ${blogRoutes.length} blog + ${caseRoutes.length} case studies, ${caseRoutes.filter((r) => r.noindex).length} noindex, ${caseRoutes.filter((r) => !r.noindex && !r.inSitemapLists).length} canonicalised duplicates).`);
})().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
