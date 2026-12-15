import fs from 'fs'; import path from 'path';
const R=new URL('..',import.meta.url).pathname;
const { CONTENT_PAGES } = await import(R+'src/data/pageRegistry.js');
const { blogPosts } = await import(R+'src/data/blogPosts.js');
const v=JSON.parse(fs.readFileSync(R+'vercel.json','utf8'));
const redir=new Set(v.redirects.map(r=>r.source).filter(s=>!s.includes(':')));
// 1 duplicate keywords
const kw=new Map();
for(const p of CONTENT_PAGES) if(p.primaryKeyword){const k=p.primaryKeyword.toLowerCase(); kw.set(k,[...(kw.get(k)||[]),p.path]);}
for(const p of blogPosts) if(p.primaryKeyword){const k=p.primaryKeyword.toLowerCase(); kw.set(k,[...(kw.get(k)||[]),'/blog/'+p.slug]);}
console.log('DUP KW'); for(const [k,a] of kw) if(a.length>1) console.log(' ',k,a.join(' '));
// 2 crawl dist
const pages=new Map();
const walk=d=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name); if(f.isDirectory()) walk(p); else if(f.name==='index.html'){const u='/'+path.relative(R+'dist',d); pages.set(u==='/'?'/':u.replace(/\/$/,''),fs.readFileSync(p,'utf8'));}}};
walk(R+'dist');
const sm=fs.readdirSync(R+'dist').filter(f=>/^sitemap.*\.xml$/.test(f)).flatMap(f=>[...fs.readFileSync(R+'dist/'+f,'utf8').matchAll(/<loc>https:\/\/www\.brandscalinghacks\.com([^<]*)<\/loc>/g)].map(m=>m[1]||'/')).filter(u=>!u.endsWith('.xml'));
console.log('sitemap urls',new Set(sm).size);
for(const u of new Set(sm)){const k=u===''?'/':u; if(!pages.has(k)) console.log(' SITEMAP 404',u); else if(/noindex/.test((pages.get(k).match(/<meta name="robots"[^>]*>/)||[''])[0])) console.log(' SITEMAP noindex',u); if(redir.has(u)) console.log(' SITEMAP redirect',u);}
const bad=new Map(), red=new Map(); const ctx=new Map();
for(const [u,h] of pages){
  const main=(h.match(/<div id="root">([\s\S]*)/)||['',h])[1];
  for(const m of h.matchAll(/href="(\/[^"#?]*)/g)){let t=m[1].replace(/\/$/,'')||'/'; if(/\.(png|jpg|webp|xml|txt|ico|svg|css|js|json|md|pdf|webmanifest)$/.test(t)||t.startsWith('/assets')||t.startsWith('/og')) continue; if(redir.has(t)) red.set(t,[...(red.get(t)||[]),u]); else if(!pages.has(t)) bad.set(t,[...(bad.get(t)||[]),u]);}
  // contextual links: inside <p> or <li> in body, excluding nav/footer blocks
  const body=main.replace(/<nav[\s\S]*?<\/nav>|<footer[\s\S]*?<\/footer>/g,'');
  for(const m of body.matchAll(/<(p|li|td)[^>]*>([\s\S]*?)<\/\1>/g)) for(const a of m[2].matchAll(/href="(\/[^"#?]*)"/g)){const t=a[1].replace(/\/$/,'')||'/'; if(t!==u){ if(!ctx.has(t)) ctx.set(t,new Set()); ctx.get(t).add(u);}}
}
console.log('BROKEN'); for(const [t,a] of bad) console.log(' ',t,a.length,a.slice(0,3).join(' '));
console.log('LINKS TO REDIRECTS'); for(const [t,a] of red) console.log(' ',t,a.length,a.slice(0,3).join(' '));
console.log('MONEY PAGE CONTEXT LINKS');
for(const p of CONTENT_PAGES.filter(p=>p.kind==='service')) console.log(' ',p.path,(ctx.get(p.path)||new Set()).size);
for(const p of ['/','/services','/meta-ads-agency','/tiktok-ads-agency','/shopify-agency','/growth','/viral-creatives']) console.log(' ',p,(ctx.get(p)||new Set()).size);
// titles: dup titles, long desc
const titles=new Map(); for(const [u,h] of pages){const t=(h.match(/<title>([^<]*)/)||[])[1]; titles.set(t,[...(titles.get(t)||[]),u]);}
console.log('DUP TITLES'); for(const [t,a] of titles) if(a.length>1) console.log(' ',t,a.join(' '));
