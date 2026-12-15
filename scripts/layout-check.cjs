// Daily design check: loads built pages at phone and desktop widths and reports
// horizontal overflow, JS errors and broken images. Usage: node scripts/layout-check.cjs /path1 /path2 ...
// Needs `npx vite preview --port 4179` running.
const { chromium } = require('playwright');
(async () => {
  const paths = process.argv.slice(2);
  const b = await chromium.launch();
  let bad = 0;
  for (const w of [390, 1366]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
    for (const p of paths) {
      const page = await ctx.newPage();
      const errs = [];
      page.on('pageerror', (e) => errs.push(e.message.slice(0, 120)));
      try {
        await page.goto('http://localhost:4179' + p, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForTimeout(1500);
        const r = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const over = [...document.querySelectorAll('body *')].filter((el) => {
            const b = el.getBoundingClientRect();
            return b.width > 0 && b.right > vw + 2 && getComputedStyle(el).position !== 'fixed';
          }).slice(0, 3).map((el) => el.tagName + '.' + String(el.className).slice(0, 40));
          const imgs = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.src.startsWith(location.origin)).map((i) => i.src).slice(0, 3);
          return { scroll: document.documentElement.scrollWidth - vw, over, imgs, h1: document.querySelectorAll('h1').length };
        });
        const issues = [];
        if (r.scroll > 2) issues.push(`overflow ${r.scroll}px ${r.over.join(' | ')}`);
        if (r.imgs.length) issues.push('broken images ' + r.imgs.join(' '));
        if (r.h1 !== 1) issues.push('h1 count ' + r.h1);
        if (errs.length) issues.push('js ' + errs.join(' ; '));
        if (issues.length) { bad++; console.log(`${w}px ${p}: ${issues.join(' ;; ')}`); }
      } catch (e) { bad++; console.log(`${w}px ${p}: load failed ${e.message.slice(0, 80)}`); }
      await page.close();
    }
    await ctx.close();
  }
  await b.close();
  console.log(bad ? `${bad} page checks with issues` : `layout check clean (${paths.length} pages x 2 widths)`);
})();
