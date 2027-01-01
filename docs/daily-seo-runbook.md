# Daily SEO runbook: www.brandscalinghacks.com

Owner request (15 Dec 2026): do SEO work on this site every day, aimed at more leads. Fix page design
issues, and improve impressions and rankings through titles, meta descriptions, tags and the rest of
on-page SEO. Note what changes each day and anything that needs the owner.

This file is the standing instruction for the scheduled daily run. Read it fully before each run.

## Standing rules (never break)

- This website only. No work on sister sites, no sitewide footer links to them.
- Real facts only. Never invent numbers, results, prices, testimonials, reviews or credentials. Figures
  come from published case studies on the site or from a source opened that day and cited.
- No em dashes or en dashes anywhere (pages, commits, reports).
- 7-day rule: do not edit the content or metadata of a page within 7 days of its last change. Check
  `docs/seo-change-log.md` and `git log -1 --format=%cd -- <file>` first. Bug fixes and design fixes are exempt.
- Do not use the Google Indexing API. IndexNow is fine (OpenSEO tool `submit_indexnow_urls`, project
  `2cc3e70f-1739-4cc3-81ea-8c261ab70030`).
- OpenSEO: free tools only (`get_search_console_performance`, `inspect_urls`, analytics tools,
  `submit_indexnow_urls`). Do not spend credits.
- No URL changes, redirects, noindex or page deletions without asking the owner first.
- Do not change the title or meta description of a page that already ranks in the top 20 for its main
  query. Two such retitles on 15 Dec 2026 were followed by sharp drops and were reverted on 20 Dec.
  Improve those pages by adding content, FAQs and internal links instead. Retitle only pages below
  position 20, and check the page's daily position 3 to 5 days after any change; revert if it fell.
- No off-site actions (directory sign-ups, outreach, profile edits). List them for the owner.
- Commits as DEVSYNX (`git -c user.name=DEVSYNX -c user.email=devsynxoffical@users.noreply.github.com`),
  with no Co-Authored-By or Claude lines. No pull requests unless asked. Never print or commit keys.
- Brand facts: Brand Scaling (Brand Scaling Hacks LLC), founder Gaurav Kapoor, only office 27 W 24th
  Street, Suite 702, New York, NY 10010, info@brandscalinghacks.com, WhatsApp +91 96256 95456.

## SEO recovery process (owner brief, 23 Dec 2026)

The owner's daily recovery brief now sets the order of work. Files live in `seo-ops/`: `plan.md` (approved and
pending actions), `log.md` (one row per page change with the before position), `pages.csv` and `keywords.csv`,
`data/` (Search Console exports and index status), `daily/YYYY-MM-DD.md` (the day's report).

Daily order: (1) clean, up to 30 URLs: links to 404, redirect or noindex URLs, sitemap, approved plan.md
actions; (2) push 3 striking distance pages (position 4 to 30, most impressions, not edited in 7 days): direct
answer, missing subtopics, table, 4 to 6 FAQs with schema, 3 or more internal links in; (3) one intent fix on a
DTC agency, Meta ads or Shopify page; (4) one new page only when 1 to 3 are done, the keyword has real volume,
low difficulty, buyer intent and no existing page, and never a new templated location or industry page;
(5) llms.txt and schema check; (6) write `seo-ops/daily/<date>.md` and add rows to `seo-ops/log.md`.
Mondays: refresh `seo-ops/data` from Search Console, rerun `python3 seo-ops/inventory.py` after the build, and
report positions for tracked keywords, clicks, impressions, CTR and indexed pages against last week.
Never link to or from the Vaishali sites. Missing facts are written as [[TODO: owner input]]. The title rule
below still applies: rewrite titles only for pages below position 20.

Added by the owner on 23 Dec 2026 (the run moves to 10:45 Asia/Karachi from 24 Dec):
- First step each day: write `seo-ops/daily/YYYY-MM-DD-prompt.md` from fresh Search Console data, plan.md and
  log.md. Per page: URL, main keyword, current position and impressions, exact changes, checks to pass. Then carry it out.
- Nothing ships unless the build and every check pass. Deploy the same day, then open every changed page and
  the homepage on the live site: status 200, right title and canonical, valid schema, no broken links, no
  console errors, phone and desktop layout fine. If something is wrong, fix it or restore the previous version
  in the same run and check again. Anything waiting for approval stays unshipped.
- Report each page as "live and checked" or say exactly what stopped it. Never call a page live without opening it.

Two runs a day from 23 Dec 2026 (owner request): morning at 10:45 and evening at 22:45 Asia/Karachi, one
schedule. The evening run plans from what the morning left open (`seo-ops/daily/YYYY-MM-DD-evening-prompt.md`).
Daily limits and the 7-day rule count for both runs together. Each run is logged separately in `seo-ops/log.md`.
If nothing useful is left that the rules allow, the run says so and stops.

## Each day

1. **Sync.** `git fetch origin main claude/brave-faraday-9xzcl3`, work on branch
   `claude/brave-faraday-9xzcl3`, merge `origin/main` if it is ahead. `npm ci` if `node_modules` is missing.
2. **Read the data.** Search Console, last 7 days against the 7 days before (dimensions `date`, `page`,
   `query`, and `query`+`page`). Look for:
   - pages at positions 8 to 25 with real impressions (closest to page 1);
   - pages with many impressions and no clicks (title or description not earning the click);
   - queries where the wrong page shows (cannibalisation);
   - new queries with no matching page.
   Also read lead events in analytics (`generate_lead` for form sends, `click_whatsapp`, `click_email`, `click_phone`, `book_click`)
   once they report, to see which pages bring leads.
3. **Pick today's work** (2 to 4 items, all allowed by the 7-day rule), in this order of preference:
   - design or rendering bug found by the layout check (always fix);
   - title and meta description rewrite for a page from step 2 (title 60 characters or fewer with the
     keyword first, description 155 or fewer, written to earn the click, matching what the page says);
   - on-page upgrade of one page: H1 and H2s matching the queries it shows for, a 40 to 60 word direct
     answer, missing FAQ (with matching FAQPage schema), a table or numbered steps, clearer call to action
     to `/book`, internal links in from related pages and out to the matching service page;
   - image alt text, heading order, schema gaps, slow or oversized images;
   - lead path: every money page has a visible booking button near the top and bottom, the form works,
     WhatsApp link opens with the right message.
   Do not publish new pages in the daily run unless Search Console shows a query group with real
   impressions and no page for it. One new page a day at most.
4. **Design check.** `npm run build`, start `npx vite preview --port 4179` in the background, then
   `node scripts/layout-check.cjs <paths>` on every page touched plus 10 rotating pages (take the next 10
   from `dist/sitemap-*.xml` after the last ones noted in the worklog). Fix overflow, broken images, JS
   errors and wrong H1 counts. Stop the preview (`pkill -f "vite preview"`) when done.
5. **Verify.** `npm run seo:audit` (0 problems), `npm run lint` (0 errors), `node scripts/seo-sweep.mjs`
   (no broken links, no links to redirects, no duplicate titles or keyword targets).
6. **Ship.** Commit, `git push -u origin claude/brave-faraday-9xzcl3`, `git push origin HEAD:main`, then
   `node scripts/build-hostinger.cjs` and publish `dist/` to the `hostinger` branch from a worktree
   (`git fetch origin hostinger && git worktree prune && git worktree add -B hostinger <scratchpad>/hostinger-wt origin/hostinger`;
   in it: `find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +`, `cp -a <repo>/dist/. .`, commit as
   DEVSYNX, `git push origin hostinger`). Wait until the live site serves the new build (poll at most once a minute, 10 tries; the host
   answers 429 when polled faster, as on 21 Dec 2026), then check the
   changed URLs return 200 with the new title.
7. **Index.** Submit the changed URLs with `submit_indexnow_urls`.
8. **Log.** Add a dated section at the top of "Daily sessions" in `docs/seo-worklog.md` (what changed, before
   and after for titles and descriptions, checks, which 10 pages were layout checked) and a row in
   `docs/seo-change-log.md`. Commit and push.
9. **Report to the owner** in short bullets, date only, no times: what changed today and why, Search
   Console this week against last week, leads by channel when available, and a section "Needs you" for
   anything only the owner can do. If nothing was eligible under the 7-day rule, say so and report the
   data only.

## WhatsApp click counter (added 21 Dec 2026)
- /wa-click.php counts every WhatsApp click by day and page. The report needs the owner's key, which is not stored in the repository; ask the owner for the numbers or the link when the daily report needs them.
- Do not remove public/wa-click.php or the beacon in index.html. The data file sits outside the deployed folder, so publishing does not reset the count.

## Open items for the owner (keep this list current)

- Google Analytics: mark `generate_lead`, `click_whatsapp`, `click_email`, `click_phone` and `book_click` as key events
  (Admin, Events). Added to the site on 14 Dec 2026.
- Backlink plan (`docs/reports/brandscalinghacks-backlink-plan-2026-12-11.pdf`): the listings and
  partner directories need the owner's accounts.
- The "$50M+" ad spend figure still appears across the site (home hero, about page, navigation, several meta descriptions, author credentials). Owner to confirm it or approve removing it everywhere. Removed from the blog closing banner on 20 Dec.
- Search Console: request indexing for new pages listed in each daily report.
