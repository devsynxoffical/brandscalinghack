# Evening plan: 26 Dec 2026

Source: indexing fixes handed over by the owner's other session (owner approved passing them on), checked here first; seo-ops/plan.md; seo-ops/log.md.

Checked before acting:
- Search Console URL inspection, 26 Dec: /meta-ads-audit, /google-shopping-ads-agency, /for/pet-brands and /blog/questions-to-ask-meta-ads-agency are "Discovered, currently not indexed"; /creative-strategy-agency, /bfcm-ads-management, /contact and /book are "URL is unknown to Google".
- Internal links in the build: those pages already have 35 to 158 text links each (/contact 5, guide 15). The homepage linked only /meta-ads-audit, /google-shopping-ads-agency and /book.
- Sitemap: 42 pages carry 1 Dec. Git history shows 39 of them were first published on 1 Dec, so that date is correct for them. 15 pages had a date older than their last logged content change.

Work:
1. Clean (sitemap dates, 15 URLs): set lastmod to each page's last logged content change. No structure change.
2. Homepage "Most searched" block: add text links to /creative-strategy-agency, /bfcm-ads-management, /for/pet-brands, /tools/cac-calculator, /tools/ltv-calculator and /blog/questions-to-ask-meta-ads-agency. Homepage last SEO change 9 Dec, so the 7-day rule allows it. No title change.
3. Striking distance: no eligible page left today (7-day rule, or prices not readable).
Checks: build, seo:audit, lint, sweep, layout on /, /tools, /compare/omnisend-vs-klaviyo and rotation K=6; live check of homepage and sitemap files.
