// Live check after a deploy: node scripts/live-check.cjs "<path>::<text that must be on the page>" ...
// Opens each page on the live site at 390px and 1366px. Checks status 200, title, self canonical, JSON-LD
// parses, required text present, no horizontal overflow, one H1, no first-party console or page errors.
// Waits 20s between pages so the host does not answer 429.
const { chromium } = require('playwright');
const SITE = 'https://www.brandscalinghacks.com';
(async () => {
  const items = process.argv.slice(2).map((a) => { const [p, t] = a.split('::'); return { p, t }; });
  const browser = await chromium.launch();
  let bad = 0;
  for (const [n, { p, t }] of items.entries()) {
    if (n) await new Promise((r) => setTimeout(r, 20000));
    const out = [];
    for (const width of [390, 1366]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errs = [];
      page.on('pageerror', (e) => errs.push(String(e.message).slice(0, 120)));
      page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|facebook|google|calendar/i.test(m.text())) errs.push(m.text().slice(0, 120)); });
      const res = await page.goto(SITE + p, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForTimeout(2500);
      const info = await page.evaluate(() => {
        const ld = [...document.querySelectorAll('script[type="application/ld+json"]')];
        let ldOk = true; const types = new Set();
        for (const s of ld) { try { const d = JSON.parse(s.textContent); for (const g of (d['@graph'] || [d])) types.add(g['@type']); } catch { ldOk = false; } }
        return { title: document.title, canon: (document.querySelector('link[rel=canonical]') || {}).href || '', h1: document.querySelectorAll('h1').length,
          overflow: document.documentElement.scrollWidth - window.innerWidth, ldOk, types: [...types].join(','), text: document.body.innerText };
      });
      const want = SITE + (p === '/' ? '/' : p);
      const problems = [];
      if (res.status() !== 200) problems.push('status ' + res.status());
      if (info.canon.replace(/\/$/, '') !== want.replace(/\/$/, '')) problems.push('canonical ' + info.canon);
      if (!info.ldOk) problems.push('schema does not parse');
      if (info.h1 !== 1) problems.push('h1 count ' + info.h1);
      if (info.overflow > 2) problems.push('overflow ' + info.overflow + 'px');
      if (t && !info.text.includes(t)) problems.push('text missing: ' + t);
      if (errs.length) problems.push('console: ' + errs[0]);
      if (problems.length) bad++;
      out.push(`${width}px ${problems.length ? 'FAIL ' + problems.join('; ') : 'ok'}`);
      if (width === 390) out.unshift(`title "${info.title}" | schema ${info.types}`);
      await page.close();
    }
    console.log(p, '|', out.join(' | '));
  }
  await browser.close();
  console.log(bad ? `LIVE CHECK FAILED (${bad})` : 'LIVE CHECK PASSED');
  process.exit(bad ? 1 : 0);
})();
