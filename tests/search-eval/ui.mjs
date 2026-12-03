// End-to-end check of the search window and the results page in a headless, muted browser, at 390, 834 and 1440 px:
// opening (/ and Ctrl+K), quick links, suggestions, results with their paths, a corrected typo, results in another language,
// nothing found, the keyboard, one Escape, the last query on reopening, the live region, the results page with its modes,
// "show more", the suggestions listbox, no sideways scrolling, no console errors, motion off when asked.
//   node tests/search-eval/ui.mjs <base url> [screenshot folder]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const [BASE = 'http://localhost:4340/woa', SHOTS] = process.argv.slice(2);
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const browser = await chromium.launch({ args: ['--mute-audio'] });
const fails = [], notes = [];
const ok = (cond, what) => { if (!cond) fails.push(what); else notes.push('ok ' + what); };
const shot = async (p, name) => { if (SHOTS) await p.screenshot({ path: `${SHOTS}/${name}.png` }); };
const settled = (p, q) => p.waitForFunction((q) => { const b = document.querySelector('#sd-body'); return b && b.dataset.q === q && !b.hasAttribute('aria-busy'); }, q, { timeout: 20000 });
const noSideScroll = (p) => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

for (const w of [1440, 834, 390]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 } });
  const p = await ctx.newPage();
  const errors = [];
  p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  p.on('pageerror', (e) => errors.push(String(e)));
  await p.goto(`${BASE}/woa/about/`, { waitUntil: 'load' });
  await p.goto(`${BASE}/`, { waitUntil: 'load' });
  // open with the header button (phones) or "/" (keyboard)
  if (w === 390) await p.click('.header-actions [data-open-search]'); else await p.keyboard.press('/');
  await p.waitForSelector('#search[open]');
  ok(await p.evaluate(() => document.activeElement?.id === 'sd-q'), `${w}: focus in the field on open`);
  await p.waitForFunction(() => document.querySelector('#sd-body .s-head'));
  await p.waitForTimeout(300);
  const empty = await p.$$eval('#sd-body .s-head', (h) => h.map((x) => x.textContent));
  ok(empty.length >= 2, `${w}: empty window shows quick links and recently visited (${empty.join(', ')})`);
  ok(await noSideScroll(p), `${w}: no sideways scroll, window open`);
  await shot(p, `window-empty-${w}`);

  // typing: suggestions first
  await p.type('#sd-q', 'noa d', { delay: 40 });
  await p.waitForFunction(() => !document.querySelector('#sd-sug')?.hidden && document.querySelectorAll('#sd-sug .s-sug').length > 0, null, { timeout: 10000 });
  ok(true, `${w}: suggestions while typing`);
  await settled(p, 'noa d');
  await shot(p, `window-typing-${w}`);

  // results with paths
  await p.fill('#sd-q', 'grants');
  await settled(p, 'grants');
  const r = await p.evaluate(() => ({ heads: [...document.querySelectorAll('#sd-body .s-head')].map((h) => h.textContent), first: document.querySelector('#sd-body > a.s-item .s-title')?.textContent, where: document.querySelector('#sd-body > a.s-item .s-where')?.textContent, all: !!document.querySelector('#sd-body .s-all'), status: document.querySelector('#sd-status')?.textContent, answer: !!document.querySelector('#sd-body .s-answer') }));
  ok(r.first === 'Grants', `${w}: "grants" → Grants first (${r.first})`);
  ok(!!r.where, `${w}: result shows where it is (${r.where})`);
  ok(r.all, `${w}: link to all results`);
  ok(r.answer, `${w}: ready answer (grant dates) shown`);
  await p.waitForTimeout(200);
  ok(/\d/.test(await p.$eval('#sd-status', (e) => e.textContent)), `${w}: live region announces the count`);
  ok(await noSideScroll(p), `${w}: no sideways scroll with results`);
  await shot(p, `window-results-${w}`);

  // documents group and format tag
  await p.fill('#sd-q', 'olympic charter');
  await settled(p, 'olympic charter');
  const tag = await p.$eval('#sd-body', (b) => b.querySelector('.s-tag')?.textContent || '');
  ok(tag === 'PDF', `${w}: document with its format tag (${tag})`);

  // a typo, corrected
  await p.fill('#sd-q', 'olimpian email');
  await settled(p, 'olimpian email');
  const spelled = await p.$eval('#sd-body', (b) => b.querySelector('.s-spelled')?.textContent || '');
  ok(/olympian/i.test(spelled), `${w}: typo corrected (${spelled})`);
  await shot(p, `window-typo-${w}`);

  // nothing found
  await p.fill('#sd-q', 'qzxvbnmpl');
  await settled(p, 'qzxvbnmpl');
  const none = await p.evaluate(() => ({ title: document.querySelector('.s-none-h')?.textContent, mail: document.querySelector('.s-write a')?.getAttribute('href'), quick: document.querySelectorAll('#sd-body .s-grid .s-item').length }));
  ok(!!none.title && none.mail === 'mailto:info@thewoa.org' && none.quick >= 4, `${w}: nothing found → hint, quick links, contact email`);
  await shot(p, `window-zero-${w}`);

  // keyboard: arrow down chooses the first row, Enter opens it
  await p.fill('#sd-q', 'leadership');
  await settled(p, 'leadership');
  await p.keyboard.press('ArrowDown');
  const selSug = await p.evaluate(() => document.querySelector('.is-sel')?.textContent?.trim() || '');
  ok(!!selSug, `${w}: arrow key marks a row (${selSug.slice(0, 40)})`);
  // one Escape closes the window even with text in the field
  await p.keyboard.press('Escape');
  ok(await p.evaluate(() => !document.querySelector('#search').open), `${w}: one Escape closes the window`);
  // reopening brings the last query back
  await p.keyboard.press('Control+k');
  await p.waitForSelector('#search[open]');
  ok(await p.$eval('#sd-q', (i) => i.value) === 'leadership', `${w}: Ctrl+K reopens with the last query`);
  await settled(p, 'leadership');
  // Enter on a chosen row opens it
  const n = await p.$$eval('#sd-sug .s-item', (x) => x.length);
  for (let i = 0; i <= n; i++) await p.keyboard.press('ArrowDown');
  const target = await p.$eval('.is-sel', (a) => a.getAttribute('href'));
  await Promise.all([p.waitForURL((u) => u.pathname === target?.split('#')[0], { timeout: 15000 }).catch(() => {}), p.keyboard.press('Enter')]);
  ok(new URL(p.url()).pathname === target?.split('#')[0], `${w}: Enter opens the chosen result (${target})`);

  // other languages: a word the French pages do not use, searched on the French site
  await p.goto(`${BASE}/fr/`, { waitUntil: 'load' });
  await p.keyboard.press('/');
  await p.fill('#sd-q', 'medallist');
  await settled(p, 'medallist');
  const other = await p.evaluate(() => ({ heads: [...document.querySelectorAll('#sd-body .s-head')].map((h) => h.textContent), tag: document.querySelector('#sd-body > a.s-item .s-tag')?.textContent }));
  ok(other.tag === 'EN' || other.heads.some((h) => /autres langues/.test(h)), `${w}: other-language results (${other.heads.join(', ')}; ${other.tag})`);
  await shot(p, `window-otherlang-${w}`);
  await p.keyboard.press('Escape');

  // the results page
  await p.goto(`${BASE}/search/?q=${encodeURIComponent('grants')}`, { waitUntil: 'load' });
  await p.waitForFunction(() => document.querySelector('#sr-res .sr-item') && !document.querySelector('#sr-res').hasAttribute('aria-busy'));
  await p.waitForTimeout(400);
  const page = await p.evaluate(() => ({ items: document.querySelectorAll('#sr-res > .sr-list > .sr-item:not([hidden])').length, more: !!document.querySelector('.sr-more'), path: !!document.querySelector('.sr-path a'), mark: !!document.querySelector('.sr-ex mark, .sr-title mark'), sum: document.querySelector('#sr-sum')?.textContent }));
  ok(page.items === 20 && page.more, `${w}: results page shows 20 and "show more" (${page.sum})`);
  ok(page.path && page.mark, `${w}: results page: path links and highlighted words`);
  ok(await noSideScroll(p), `${w}: results page: no sideways scroll`);
  for (const l of ['', '/fr', '/es']) {
    if (l) await p.goto(`${BASE}${l}/search/`, { waitUntil: 'load' });
    ok(await p.evaluate(() => { const f = document.querySelector('.sr-form').getBoundingClientRect(), b = document.querySelector('.sr-form .btn').getBoundingClientRect(); return f.right <= innerWidth && b.right <= f.right; }), `${w}: results page${l}: the search field and its button fit the screen`);
  }
  await p.goto(`${BASE}/search/?q=${encodeURIComponent('grants')}`, { waitUntil: 'load' });
  await p.waitForFunction(() => document.querySelector('#sr-res .sr-item') && !document.querySelector('#sr-res').hasAttribute('aria-busy'));
  await shot(p, `page-results-${w}`);
  await p.click('.sr-more');
  ok(await p.$$eval('#sr-res > .sr-list > .sr-item:not([hidden])', (x) => x.length) > 20, `${w}: "show more" adds results`);
  ok(await p.evaluate(() => document.activeElement?.closest('.sr-item') !== null), `${w}: focus moves to the first new result`);
  for (const [m, re] of [['news', /\/news\//], ['docs', /\.pdf|\.docx?|\.zip/], ['pages', /^(?!.*\/news\/)/]]) {
    await p.click(`[data-mode="${m}"]`);
    await p.waitForFunction((m) => new URLSearchParams(location.search).get('mode') === m && !document.querySelector('#sr-res').hasAttribute('aria-busy') && document.querySelector('#sr-res .sr-item'), m, { timeout: 15000 });
    const hrefs = await p.$$eval('#sr-res .sr-list .sr-item .sr-title a', (as) => as.slice(0, 5).map((a) => a.getAttribute('href')));
    ok(hrefs.length > 0 && hrefs.every((h) => re.test(h)), `${w}: mode ${m} lists only ${m} (${hrefs.length})`);
    ok((await p.getAttribute(`[data-mode="${m}"]`, 'aria-pressed')) === 'true', `${w}: mode ${m} button pressed`);
  }
  // Back goes to the previous mode
  await p.goBack();
  await p.waitForFunction(() => new URLSearchParams(location.search).get('mode') === 'docs');
  ok(true, `${w}: Back restores the previous mode`);
  // the suggestions listbox
  await p.goto(`${BASE}/es/search/`, { waitUntil: 'load' });
  await p.click('#sr-q');
  await p.type('#sr-q', 'direc', { delay: 40 });
  await p.waitForFunction(() => !document.querySelector('#sr-sug').hidden, null, { timeout: 10000 });
  await p.keyboard.press('ArrowDown');
  const lb = await p.evaluate(() => ({ exp: document.querySelector('#sr-q').getAttribute('aria-expanded'), ad: document.querySelector('#sr-q').getAttribute('aria-activedescendant'), sel: document.querySelector('#sr-sug [aria-selected="true"]')?.id }));
  ok(lb.exp === 'true' && lb.ad && lb.ad === lb.sel, `${w}: combobox: aria-expanded and aria-activedescendant follow the arrow keys`);
  await shot(p, `page-suggest-${w}`);
  await p.keyboard.press('Enter');
  await p.waitForFunction(() => document.querySelector('#sr-res .sr-item') && !document.querySelector('#sr-res').hasAttribute('aria-busy'));
  ok(/q=/.test(p.url()), `${w}: Enter on a suggestion searches it (${decodeURIComponent(new URL(p.url()).search)})`);
  // zero results on the page
  await p.goto(`${BASE}/search/?q=qzxvbnmpl`, { waitUntil: 'load' });
  await p.waitForFunction(() => document.querySelector('.sr-write'), null, { timeout: 15000 });
  ok(await p.evaluate(() => document.querySelectorAll('.sr-qlink').length >= 4), `${w}: results page, nothing found → quick links and email`);
  await shot(p, `page-zero-${w}`);
  // «Transition was aborted»: Chrome's page cross-fade cut short by the test's quick navigations; the build before this search
  // logs it too, on plain link clicks
  const real = errors.filter((e) => !/favicon|ERR_BLOCKED|Transition was aborted/.test(e));
  ok(!real.length, `${w}: no console errors ${real.slice(0, 2).join(' | ')}`);
  await ctx.close();
}
// motion off when the visitor asks for it
{
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(`${BASE}/`, { waitUntil: 'load' });
  await p.keyboard.press('/');
  await p.waitForSelector('#search[open]');
  ok((await p.$eval('#search', (d) => getComputedStyle(d).animationName)) === 'none', 'reduced motion: the window does not animate');
  await ctx.close();
}
await browser.close();
for (const n of notes) console.log(n);
console.log(fails.length ? `\n${fails.length} FAILED:\n` + fails.map((f) => '  ✗ ' + f).join('\n') : `\nall ${notes.length} checks passed`);
process.exit(fails.length ? 1 : 0);
