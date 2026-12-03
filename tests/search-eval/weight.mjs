// What the search costs: bytes every page loads for it, then bytes transferred on the first open of the window and the first
// query, then on the first visit of the results page. Headless, muted.   node tests/search-eval/weight.mjs <base url>
import { chromium } from 'playwright';
const BASE = process.argv[2] || 'http://localhost:4340/woa';
const browser = await chromium.launch({ args: ['--mute-audio'] });
const kb = (n) => (n / 1024).toFixed(1) + ' KB';
async function measure(label, run) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  // every request of the page and its workers (Pagefind loads its WebAssembly and index chunks in a worker), compressed size
  const got = new Map(); let n = 0;
  ctx.on('requestfinished', async (r) => { const k = n++; try { const z = await r.sizes(); const resp = await r.response(); const enc = resp ? Number((await resp.allHeaders())['content-length'] || 0) : 0; got.set(k, { url: r.url(), bytes: z.responseBodySize + z.responseHeadersSize || enc }); } catch {} });
  await run(p, () => got.clear());
  await p.waitForTimeout(800);
  const rows = [...got.values()].filter((r) => /pagefind|\.json|_astro\/(window|render|preload)|search/.test(r.url));
  const sum = rows.reduce((a, r) => a + r.bytes, 0);
  console.log(`\n${label}: ${kb(sum)} in ${rows.length} requests`);
  const groups = {};
  for (const r of rows) { const k = /wasm/.test(r.url) ? 'Pagefind WebAssembly' : /pf_meta|pagefind-entry/.test(r.url) ? 'Pagefind index metadata' : /pf_index/.test(r.url) ? 'Pagefind index chunks' : /pf_fragment/.test(r.url) ? 'Pagefind result fragments' : /pf_filter/.test(r.url) ? 'Pagefind filters' : /pagefind\.js|pagefind-worker/.test(r.url) ? 'pagefind.js' : /\.json/.test(r.url) ? r.url.split('/').pop() : /_astro/.test(r.url) ? 'search scripts (window, engine)' : 'other'; groups[k] = (groups[k] || 0) + r.bytes; }
  for (const [k, v] of Object.entries(groups).sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${kb(v)}`);
  await ctx.close();
}
// every page: the boot script is part of the page's own script
{
  const ctx = await browser.newContext(); const p = await ctx.newPage();
  const sizes = [];
  p.on('response', async (r) => { if (/_astro\/.*\.js$/.test(r.url())) { try { sizes.push([r.url().split('/').pop(), (await r.body()).length]); } catch {} } });
  await p.goto(`${BASE}/`, { waitUntil: 'load' });
  console.log('scripts every page loads (uncompressed): ' + sizes.map(([u, n]) => `${u} ${kb(n)}`).join(', '));
  await ctx.close();
}
await measure('first open of the window + first query «grants»', async (p, reset) => {
  await p.goto(`${BASE}/`, { waitUntil: 'load' }); reset();
  await p.keyboard.press('/');
  await p.waitForSelector('#search[open]');
  await p.fill('#sd-q', 'grants');
  await p.waitForFunction(() => document.querySelector('#sd-body')?.dataset.q === 'grants', null, { timeout: 20000 });
});
await measure('a mistyped query afterwards («olimpian email»: words.json is loaded only now)', async (p, reset) => {
  await p.goto(`${BASE}/`, { waitUntil: 'load' });
  await p.keyboard.press('/'); await p.fill('#sd-q', 'grants');
  await p.waitForFunction(() => document.querySelector('#sd-body')?.dataset.q === 'grants', null, { timeout: 20000 });
  reset();
  await p.fill('#sd-q', 'olimpian email');
  await p.waitForFunction(() => document.querySelector('#sd-body')?.dataset.q === 'olimpian email', null, { timeout: 20000 });
});
await measure('results page /search/?q=grants (first visit)', async (p, reset) => {
  reset();
  await p.goto(`${BASE}/search/?q=grants`, { waitUntil: 'load' });
  await p.waitForFunction(() => document.querySelector('#sr-res .sr-item') && !document.querySelector('#sr-res').hasAttribute('aria-busy'), null, { timeout: 20000 });
});
await browser.close();
