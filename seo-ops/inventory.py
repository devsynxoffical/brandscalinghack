#!/usr/bin/env python3
"""Page inventory and template similarity for seo-ops. Run after `npm run build`.
Usage: python3 seo-ops/inventory.py   (writes seo-ops/pages.csv and seo-ops/similarity.csv)"""
import csv, glob, os, re, sys
from bs4 import BeautifulSoup
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
SITE = 'https://www.brandscalinghacks.com'

def page_type(p):
    if p == '/': return 'home'
    seg = p.strip('/').split('/')
    m = {'blog': 'blog', 'cases': 'case-study', 'case-studies': 'case-niche', 'locations': 'location',
         'for': 'industry', 'compare': 'comparison', 'glossary': 'glossary', 'tools': 'tool', 'benchmarks': 'benchmark'}
    if seg[0] in m: return m[seg[0]] + ('-hub' if len(seg) == 1 else '')
    return 'core'

def text_of(soup):
    root = soup.find(id='root') or soup.body
    for t in root.find_all(['script', 'style', 'nav', 'footer', 'header', 'noscript', 'svg', 'form']):
        t.decompose()
    return re.sub(r'\s+', ' ', root.get_text(' ')).strip()

def shingles(text, n=5):
    w = re.findall(r"[a-z0-9']+", text.lower())
    return set(tuple(w[i:i+n]) for i in range(len(w)-n+1)), len(w)

sitemap = set()
for f in glob.glob(os.path.join(DIST, 'sitemap-*.xml')):
    sitemap.update(re.findall(r'<loc>([^<]+)</loc>', open(f).read()))
prev = {}
out = os.path.join(ROOT, 'seo-ops', 'pages.csv')
if os.path.exists(out):
    for r in csv.DictReader(open(out)): prev[r['url']] = r
rows = {}
for f in glob.glob(os.path.join(DIST, '**', 'index.html'), recursive=True):
    p = '/' + os.path.relpath(os.path.dirname(f), DIST).replace(os.sep, '/')
    if p == '/.': p = '/'
    soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
    robots = (soup.find('meta', attrs={'name': 'robots'}) or {}).get('content', '')
    canon = (soup.find('link', rel='canonical') or {}).get('href', '')
    title = soup.title.get_text().strip() if soup.title else ''
    desc = (soup.find('meta', attrs={'name': 'description'}) or {}).get('content', '')
    h1 = soup.find('h1'); h1 = h1.get_text(' ').strip() if h1 else ''
    faq = 'FAQPage' in str(soup)
    txt = text_of(soup)
    sh, wc = shingles(txt)
    url = SITE + p
    idx = 'no' if 'noindex' in robots else ('no (canonical elsewhere)' if canon and canon.rstrip('/') != url.rstrip('/') else 'yes')
    rows[url] = dict(url=url, type=page_type(p), title=title, title_len=len(title), description_len=len(desc), h1=h1,
                     word_count=wc, indexable=idx, in_sitemap='yes' if url in sitemap or url + '/' in sitemap else 'no',
                     faq_schema='yes' if faq else 'no', _sh=sh)
# similarity inside each templated group
sim = []
groups = {}
for u, r in rows.items():
    if r['indexable'] == 'yes': groups.setdefault(r['type'], []).append(u)
for g, urls in groups.items():
    for u in urls:
        a = rows[u]['_sh']; best = (0, '')
        union_other = set()
        for v in urls:
            if v == u: continue
            b = rows[v]['_sh']; union_other |= b
            s = len(a & b) / len(a) if a else 0
            if s > best[0]: best = (s, v)
        shared_group = len(a & union_other) / len(a) if a else 0
        uniq_words = round(rows[u]['word_count'] * (1 - shared_group))
        rows[u].update(closest_sibling=best[1].replace(SITE, ''), shared_with_closest=round(best[0] * 100),
                       shared_with_group=round(shared_group * 100), unique_words=uniq_words)
fields = ['url', 'type', 'main_keyword', 'word_count', 'unique_words', 'shared_with_closest', 'shared_with_group', 'closest_sibling',
          'indexable', 'in_sitemap', 'faq_schema', 'title', 'title_len', 'description_len', 'h1', 'last_seo_edit', 'status']
with open(out, 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=fields, extrasaction='ignore'); w.writeheader()
    for u in sorted(rows):
        r = rows[u]
        for k in ('main_keyword', 'last_seo_edit', 'status'): r[k] = prev.get(u, {}).get(k, '')
        for k in ('closest_sibling', 'shared_with_closest', 'shared_with_group', 'unique_words'): r.setdefault(k, '')
        w.writerow(r)
print(len(rows), 'pages;', sum(1 for r in rows.values() if r['indexable'] == 'yes'), 'indexable;', len(sitemap), 'in sitemap')
for g, urls in sorted(groups.items()):
    vals = [rows[u].get('shared_with_closest', 0) or 0 for u in urls]; un = [rows[u].get('unique_words', 0) or 0 for u in urls]
    flag = sum(1 for u in urls if (rows[u].get('shared_with_closest') or 0) > 40 or (rows[u].get('unique_words') or 0) < 600)
    print(f"{g:16} n={len(urls):3} avg shared closest={sum(vals)/len(vals):5.1f}% max={max(vals):3}% min unique words={min(un):5} flagged={flag}")
