// Search quality on hand-written queries (queries.json): for each query, is the expected page first (P@1) or among the first
// three results (P@3)? Runs in a headless browser (muted) against a served build.
//   node tests/search-eval/run.mjs <mode> <base url> [out.json]
//   mode: page   — the results page /search/?q= (All), in the order it shows the results
//         window — the search window, its result rows in the order shown (pages, then news, then documents)
//         before — the old search window (Pagefind's order, exact title first, then pages, best practices, news) on a build
//                  made before this search, e.g. the commit before it served from another folder
// Example: npx astro preview --port 4340 & node tests/search-eval/run.mjs page http://localhost:4340/woa
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';

const [mode = 'page', BASE = 'http://localhost:4340/woa', OUT] = process.argv.slice(2);
const Q = JSON.parse(readFileSync(new URL('./' + (process.env.QUERIES || 'queries.json'), import.meta.url), 'utf8'));
const PFX = { en: '', fr: '/fr', es: '/es' };
const basePath = new URL(BASE).pathname.replace(/\/$/, '');
// an address as a site path: no origin, no base, no #section or #page
const norm = (u) => { try { const x = new URL(u, BASE); let p = decodeURI(x.pathname); if (p.startsWith(basePath)) p = p.slice(basePath.length); return p || '/'; } catch { return u; } };

const browser = await chromium.launch({ args: ['--mute-audio'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
const rows = [];
for (const lang of ['en', 'fr', 'es']) {
  if (mode !== 'page') await page.goto(`${BASE}${PFX[lang]}/`, { waitUntil: 'domcontentloaded' });
  for (const t of Q[lang]) {
    let got = [];
    try {
      if (mode === 'page') {
        await page.goto(`${BASE}${PFX[lang]}/search/?q=${encodeURIComponent(t.q)}`, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => { const r = document.querySelector('#sr-res'); const s = document.querySelector('#sr-sum')?.textContent || ''; return r && !r.hasAttribute('aria-busy') && s && r.innerHTML.length > 0; }, null, { timeout: 20000 });
        got = await page.$$eval('#sr-res > .sr-list .sr-item .sr-title a', (as) => as.slice(0, 3).map((a) => a.href));
      } else if (mode === 'window') {
        await page.keyboard.press('Escape');
        await page.evaluate(() => { try { sessionStorage.removeItem('woa.q'); } catch {} });
        await page.keyboard.press('/');
        await page.waitForSelector('#search[open] #sd-q');
        await page.fill('#sd-q', t.q);
        await page.waitForFunction((q) => { const b = document.querySelector('#sd-body'); return b && b.dataset.q === q && !b.hasAttribute('aria-busy'); }, t.q, { timeout: 20000 });
        got = await page.$$eval('#sd-body > a.s-item:not(.s-all)', (as) => as.slice(0, 3).map((a) => a.href));
      } else {
        // the old window's own code (Base.astro before this search): Pagefind's raw results, exact title first, then by type
        got = await page.evaluate(async (q) => {
          const BASE = document.body.dataset.base || '';
          const m = await import(`${BASE}/pagefind/pagefind.js`); await m.options({ excerptLength: 22 }); await m.init();
          const res = await m.search(q);
          const data = await Promise.all(res.results.slice(0, 30).map((r) => r.data()));
          const ql = q.trim().toLowerCase(); const ORDER = { Page: 0, 'Best Practice': 2, News: 3 };
          data.sort((a, b) => { const ea = (a.meta.title || '').toLowerCase() === ql ? -10 : 0, eb = (b.meta.title || '').toLowerCase() === ql ? -10 : 0; return (ea + (ORDER[a.meta.type] ?? 1)) - (eb + (ORDER[b.meta.type] ?? 1)); });
          return data.slice(0, 3).map((d) => d.url);
        }, t.q);
      }
    } catch (e) { got = []; t.err = String(e.message).slice(0, 80); }
    const paths = got.map(norm);
    const at = paths.findIndex((p) => t.expect.includes(p));
    rows.push({ lang, q: t.q, kind: t.kind, expect: t.expect, got: paths, p1: at === 0, p3: at >= 0, err: t.err });
  }
}
await browser.close();
const pct = (xs, k) => (xs.length ? Math.round((100 * xs.filter((x) => x[k]).length) / xs.length) : 0);
console.log(`mode ${mode}, ${BASE}`);
for (const lang of ['en', 'fr', 'es']) { const xs = rows.filter((r) => r.lang === lang); console.log(`${lang}: ${xs.length} queries, P@1 ${pct(xs, 'p1')}%, P@3 ${pct(xs, 'p3')}%`); }
console.log(`all: ${rows.length} queries, P@1 ${pct(rows, 'p1')}%, P@3 ${pct(rows, 'p3')}%`);
const kinds = [...new Set(rows.map((r) => r.kind))];
console.log('by kind: ' + kinds.map((k) => { const xs = rows.filter((r) => r.kind === k); return `${k} ${pct(xs, 'p3')}%`; }).join(', ') + ' (P@3)');
const miss = rows.filter((r) => !r.p3);
if (miss.length) { console.log('not in the first three:'); for (const r of miss) console.log(`  [${r.lang}] ${r.q} → ${r.got.join(' | ') || '(nothing)'}${r.err ? ' ERR ' + r.err : ''}`); }
if (OUT) writeFileSync(OUT, JSON.stringify(rows, null, 1));
