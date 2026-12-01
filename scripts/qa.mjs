// Post-build QA: node scripts/qa.mjs  (run after `npm run build`)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://clayovenmurfreesboro.com';
const ORDER = 'https://clay-oven.com/menu';
const errors = []; const warns = [];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk(DIST).filter((f) => f.endsWith('.html'));
const titles = new Map(); const descs = new Map();
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');

for (const file of pages) {
  const rel = '/' + file.slice(DIST.length).replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  const is404 = rel.startsWith('/404');
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  if (!title) errors.push(`${rel}: missing <title>`);
  if (title.length > 60) errors.push(`${rel}: title ${title.length} chars: ${title}`);
  if (!desc) errors.push(`${rel}: missing description`);
  if (desc.length > 155) errors.push(`${rel}: description ${desc.length} chars`);
  if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`); titles.set(title, rel);
  if (descs.has(desc)) errors.push(`${rel}: duplicate description with ${descs.get(desc)}`); descs.set(desc, rel);
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) errors.push(`${rel}: ${h1s} <h1> elements`);
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!is404) {
    if (canon !== SITE + rel) errors.push(`${rel}: canonical ${canon} != ${SITE + rel}`);
  }
  if (!/<html lang="en-US"/.test(html)) errors.push(`${rel}: lang missing`);
  if (!/property="og:image"/.test(html)) errors.push(`${rel}: og:image missing`);
  const og = html.match(/property="og:image" content="([^"]*)"/)?.[1];
  if (og && !existsSync(join(DIST, og.replace(SITE, '')))) errors.push(`${rel}: OG image file missing ${og}`);

  // images
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\balt(="|[\s>/])/.test(img)) errors.push(`${rel}: img without alt ${img.slice(0, 80)}`);
    if (!/\bwidth="\d+"/.test(img) || !/\bheight="\d+"/.test(img)) errors.push(`${rel}: img without width/height`);
  }
  // links
  for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
    const h = decode(href);
    if (h.startsWith('/') && !h.startsWith('//')) {
      const [p] = h.split('#');
      if (!p) continue;
      if (!p.endsWith('/') && !/\.[a-z]+$/.test(p)) errors.push(`${rel}: internal link without trailing slash ${h}`);
      const target = p.endsWith('/') ? join(DIST, p, 'index.html') : join(DIST, p);
      if (!existsSync(target)) errors.push(`${rel}: broken internal link ${h}`);
    }
    if (h.startsWith(ORDER)) {
      const u = new URL(h);
      for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'])
        if (!u.searchParams.get(k)) errors.push(`${rel}: order link missing ${k}: ${h}`);
      if (u.searchParams.get('utm_source') !== 'clayovenmurfreesboro') errors.push(`${rel}: wrong utm_source ${h}`);
    }
  }
  for (const a of html.match(/<a\b[^>]*data-order=[^>]*>/g) ?? []) {
    if (!a.includes(`href="${ORDER}?`)) errors.push(`${rel}: data-order link not pointing at ordering URL`);
    if (!/rel="noopener"/.test(a)) errors.push(`${rel}: order link missing rel=noopener`);
  }
  // JSON-LD
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) errors.push(`${rel}: no JSON-LD`);
  const visible = text(html);
  for (const [, json] of blocks) {
    let data; try { data = JSON.parse(json); } catch (e) { errors.push(`${rel}: invalid JSON-LD ${e.message}`); continue; }
    const nodes = data['@graph'] ?? [data];
    const types = nodes.map((n) => n['@type']);
    if (!is404 && rel !== '/' && !types.includes('BreadcrumbList')) errors.push(`${rel}: no BreadcrumbList`);
    for (const n of nodes) {
      if (n['@type'] === 'FAQPage') {
        for (const q of n.mainEntity) {
          if (!visible.includes(q.name)) errors.push(`${rel}: FAQ question not visible: ${q.name}`);
          const ans = text(q.acceptedAnswer.text).trim().slice(0, 60);
          if (!visible.includes(ans)) errors.push(`${rel}: FAQ answer not visible: ${ans}`);
        }
        if (rel !== '/faq/' && n.mainEntity.length > 6) warns.push(`${rel}: ${n.mainEntity.length} FAQs (>6)`);
      }
      if (n['@type'] === 'Restaurant') {
        for (const k of ['name', 'address', 'telephone', 'geo', 'openingHoursSpecification', 'servesCuisine', 'priceRange', 'hasMenu'])
          if (!n[k]) errors.push(`${rel}: Restaurant missing ${k}`);
      }
    }
  }
  // answer block length
  const ans = html.match(/data-answer[^>]*>([\s\S]*?)<\/p>/)?.[1];
  if (ans) {
    const words = text(ans).trim().split(' ').length;
    if (words < 38 || words > 65) warns.push(`${rel}: answer block ${words} words`);
  } else if (!is404 && !['/privacy/', '/blog/', '/about/'].includes(rel)) warns.push(`${rel}: no answer block`);
  // NAP consistency
  if (!is404 && !visible.includes('710 Memorial Blvd, Suite 220')) errors.push(`${rel}: NAP address missing`);
  if (!visible.includes('(615) 962-7161')) errors.push(`${rel}: phone missing`);
  if (/TODO/.test(visible)) errors.push(`${rel}: visible TODO text`);
}

console.log(`Checked ${pages.length} pages`);
warns.forEach((w) => console.log('WARN ', w));
errors.forEach((e) => console.log('ERROR', e));
console.log(errors.length ? `${errors.length} errors` : 'All checks passed');
process.exit(errors.length ? 1 : 0);
