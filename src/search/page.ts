// The search results page (/search/?q=…&mode=…): All, Pages, News or Documents; each result with where it lives, the words
// highlighted, more results on request; the same corrections, answers and help as the window; suggestions as a listbox.
import { answers, BASE, closest, otherLanguages, PFX, report, searchDocs, smartSearch, suggestions, type DocHit, type Hit } from './engine';
import { answerCard, icon, ICON, listedOn, pathNav, snippet, target } from './render';
import { sugRow, sugWords } from './suggest.js';
import { esc, fold, reEsc, stem } from './text.js';

const STEP = 20;
const MODES: Record<string, string[]> = { all: [], pages: ['page', 'noa'], news: ['news'], docs: ['document'] };

export function initSearchPage() {
  const sp = document.querySelector<HTMLElement>('[data-search-page]');
  if (!sp) return;
  const T = JSON.parse(sp.dataset.i18n!), quick = JSON.parse(sp.dataset.quick || '[]') as { t: string; u: string; i: string }[];
  const res = sp.querySelector<HTMLElement>('#sr-res')!, sum = sp.querySelector<HTMLElement>('#sr-sum')!;
  const input = document.querySelector<HTMLInputElement>('#sr-q')!, form = document.querySelector<HTMLFormElement>('#sr-form')!, list = document.querySelector<HTMLElement>('#sr-sug')!;
  const modeBtns = [...sp.querySelectorAll<HTMLButtonElement>('[data-mode]')];
  const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
  const here = (q: string, mode = '') => `?q=${encodeURIComponent(q)}${mode && mode !== 'all' ? `&mode=${mode}` : ''}`;
  let mode = 'all', seq = 0;
  const setMode = (m: string) => { mode = MODES[m] ? m : 'all'; modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode))); };

  // the typed words marked in a title, the way Pagefind marks them in the snippet
  const markTitle = (t: string, q: string) => {
    const stems = [...new Set(fold(q).split(/[^\p{L}\d]+/u).filter((w) => w.length >= 3).map((w) => (w.length > 4 ? stem(w) : w)))];
    const safe = esc(t);
    if (!stems.length || fold(safe).length !== safe.length) return safe;
    const re = new RegExp(`(^|[^\\p{L}\\d])(${stems.map(reEsc).join('|')})[\\p{L}\\d]*`, 'gu');
    const f = fold(safe); let out = '', at = 0;
    for (const m of f.matchAll(re)) { const s = m.index! + m[1].length, e = m.index! + m[0].length; if (safe.slice(s, e).includes('&')) continue; out += safe.slice(at, s) + '<mark>' + safe.slice(s, e) + '</mark>'; at = e; }
    return out + safe.slice(at);
  };
  const kindName = (h: Hit) => (h.kind === 'document' ? (h.ext || 'doc').toUpperCase() : '');
  const card = (h: Hit, q: string) => {
    const u = h.sec?.u || h.url;
    const doc = h.kind === 'document';
    return `<article class="sr-item">${doc ? '' : pathNav(h, T.path)}<h2 class="sr-title">${icon(ICON[h.kind] || 'website')}<a href="${esc(u)}"${target(u)}>${markTitle(h.title, q)}</a>${doc ? `<span class="s-tag">${esc(kindName(h))}</span>` : ''}</h2>${h.sec ? `<p class="sr-sec">${esc(T.section)}: ${esc(h.sec.t)}</p>` : ''}${doc ? `<p class="sr-meta">${listedOn(h.from, h.fromPath, T.listedOn)}</p>` : ''}${h.excerpt && !doc ? `<p class="sr-ex">${snippet(h.excerpt)}</p>` : ''}</article>`;
  };
  const docCard = (d: DocHit, q: string) => `<article class="sr-item"><h2 class="sr-title">${icon('doc')}<a href="${esc(d.url)}" target="_blank" rel="noopener">${markTitle(d.title, q)}</a><span class="s-tag">${esc((d.ext || 'doc').toUpperCase())}</span></h2><p class="sr-meta">${d.page ? `<span>${esc(fill(T.pageN, { n: [d.page, ...d.more].map(Number).sort((a, b) => a - b).slice(0, 6).join(', ') }))}</span>` : ''}${listedOn(d.from, d.fromPath, T.listedOn)}</p>${d.excerpt ? `<p class="sr-ex">${snippet(d.excerpt)}</p>` : ''}</article>`;
  const quickBlock = () => `<h2 class="sr-h">${esc(T.quick)}</h2><ul class="sr-quick">${quick.map((x) => `<li><a class="sr-qlink" href="${esc(x.u)}">${icon(x.i)}<span>${esc(x.t)}</span></a></li>`).join('')}</ul>`;
  const writeTo = `<p class="sr-write">${esc(T.write)} <a href="mailto:${esc(T.email)}">${esc(T.email)}</a></p>`;
  // a long list shows twenty at a time; the button brings the next twenty and moves the focus to the first of them
  const paged = (html: string[]) => {
    if (html.length <= STEP) return `<div class="sr-list">${html.join('')}</div>`;
    return `<div class="sr-list">${html.map((h, i) => (i < STEP ? h : h.replace('<article class="sr-item">', '<article class="sr-item" hidden>'))).join('')}</div><button type="button" class="btn btn-outline sr-more">${esc(T.more)}</button>`;
  };
  res.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('.sr-more');
    if (!b) return;
    const hidden = [...(b.previousElementSibling as HTMLElement).querySelectorAll<HTMLElement>('.sr-item[hidden]')];
    hidden.slice(0, STEP).forEach((a) => { a.hidden = false; });
    const first = hidden[0]?.querySelector<HTMLAnchorElement>('.sr-title a'); first?.focus();
    if (hidden.length <= STEP) b.remove();
  });

  const go = async (push = false) => {
    const my = ++seq, stale = () => my !== seq;
    const q = input.value.trim();
    const u = new URL(location.href); if (q) u.searchParams.set('q', q); else u.searchParams.delete('q'); if (mode !== 'all') u.searchParams.set('mode', mode); else u.searchParams.delete('mode');
    if (push && u.href !== location.href) history.pushState(null, '', u); else history.replaceState(null, '', u);
    try { if (q) sessionStorage.setItem('woa.q', q); } catch { /* private mode */ }
    if (!q) { res.innerHTML = ''; sum.textContent = ''; return; }
    sum.textContent = T.searching; res.setAttribute('aria-busy', 'true');
    try {
      let html = '', n = 0, used = '';
      const ans = mode === 'all' ? await answers(q) : [];
      if (mode === 'docs') {
        const [names, text] = await Promise.all([smartSearch(q, ['document'], 60), searchDocs(q, 60)]);
        if (stale()) return;
        used = names.used || text.used;
        const have = new Set(names.hits.map((h) => h.url.split('#')[0]));
        const rows = [...names.hits.map((h) => card(h, used || q)), ...text.hits.filter((d) => !have.has(d.file)).map((d) => docCard(d, used || q))];
        n = rows.length; html = rows.length ? paged(rows) : '';
      } else {
        const { hits, used: u2 } = await smartSearch(q, MODES[mode], 100);
        if (stale()) return;
        used = u2; n = hits.length;
        html = hits.length ? paged(hits.map((h) => card(h, used || q))) : '';
      }
      report(q, n, mode);
      const spelled = used ? `<p class="sr-spelled">${esc(fill(T.showingFor, { q: used }))}</p>` : '';
      if (!n) {
        const other = await otherLanguages(q), near = other.length ? '' : await closest(q);
        if (stale()) return;
        res.removeAttribute('aria-busy');
        sum.textContent = fill(T.nothing, { q });
        res.innerHTML = ans.map(answerCard).join('')
          + (other.length ? `<h2 class="sr-h">${esc(T.otherLangs)}</h2><div class="sr-list">${other.map((h) => card(h, q).replace('<h2 class="sr-title">', `<h2 class="sr-title"><span class="s-tag">${esc((h.lang || '').toUpperCase())}</span>`)).join('')}</div>` : '')
          + (other.length ? '' : `<div class="sr-none"><p>${esc(T.hint)}</p>${near ? `<p class="sr-spelled">${esc(T.didYouMean)} <a class="pill" href="${esc(here(near, mode))}">${esc(near)}</a>?</p>` : ''}</div>${quickBlock()}`) + writeTo;
        return;
      }
      res.removeAttribute('aria-busy');
      sum.textContent = fill(n === 1 ? T.resultsFor1 : T.resultsFor, { n, q: used || q });
      res.innerHTML = ans.map(answerCard).join('') + spelled + html;
      // what the documents themselves say, with the page: shown under the results of All
      if (mode === 'all') searchDocs(used || q, 3).then(({ hits: dh }) => {
        if (stale() || !dh.length) return;
        const shown = new Set([...res.querySelectorAll<HTMLAnchorElement>('.sr-title a')].map((a) => a.getAttribute('href')!.split('#')[0]));
        const rest = dh.filter((d) => !shown.has(d.file));
        if (rest.length) res.insertAdjacentHTML('beforeend', `<section class="sr-docs" aria-labelledby="sr-doctext"><h2 class="sr-h" id="sr-doctext">${esc(T.inDocs)}</h2><div class="sr-list">${rest.map((d) => docCard(d, used || q)).join('')}</div><a class="link-arrow sr-docs-all" href="${esc(here(q, 'docs'))}" data-mode-link="docs">${esc(T.docsAll)}${icon('arrow')}</a></section>`);
      }).catch(() => {});
    } catch { if (!stale()) { res.removeAttribute('aria-busy'); sum.textContent = fill(T.nothing, { q }); res.innerHTML = quickBlock() + writeTo; } }
  };
  res.addEventListener('click', (e) => { const a = (e.target as Element).closest<HTMLAnchorElement>('[data-mode-link]'); if (a) { e.preventDefault(); setMode(a.dataset.modeLink!); go(true); scrollTo({ top: 0 }); } });

  // suggestions as you type: the arrows choose one, Enter or a click searches for it, Escape closes the list (combobox + listbox)
  let active = -1, sugSeq = 0;
  const opts = () => [...list.querySelectorAll<HTMLElement>('[role=option]')];
  const hideSug = () => { sugSeq++; list.hidden = true; list.innerHTML = ''; active = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
  const markSug = () => opts().forEach((o, i) => { o.setAttribute('aria-selected', String(i === active)); o.classList.toggle('is-sel', i === active); if (i === active) { input.setAttribute('aria-activedescendant', o.id); o.scrollIntoView({ block: 'nearest' }); } });
  const pick = (q: string) => { input.value = q; hideSug(); go(true); };
  input.addEventListener('input', async () => {
    const raw = input.value, my = ++sugSeq;
    const found = raw.trim() ? await suggestions(raw, 6) : [];
    if (my !== sugSeq) return;
    const shown = found.filter((t) => fold(t) !== fold(raw.trim()));
    if (!shown.length) { hideSug(); return; }
    list.innerHTML = shown.map((t, i) => sugRow(t, sugWords(raw), 'div', ` role="option" id="sr-sug-${i}" aria-selected="false"`)).join('');
    list.hidden = false; active = -1; input.setAttribute('aria-expanded', 'true'); input.removeAttribute('aria-activedescendant');
  });
  input.addEventListener('keydown', (e) => {
    const n = opts().length;
    if (e.key === 'Escape' && !list.hidden) { e.preventDefault(); hideSug(); return; }
    if (!n || list.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); active = (active + (e.key === 'ArrowDown' ? 1 : -1) + n + (active < 0 && e.key === 'ArrowUp' ? 1 : 0)) % n; markSug(); }
    else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); pick(opts()[active].dataset.q!); }
    else if (e.key === 'Tab') hideSug();
  });
  // mousedown keeps the focus in the field, so the list is not closed by blur before the click lands
  list.addEventListener('mousedown', (e) => e.preventDefault());
  list.addEventListener('click', (e) => { const o = (e.target as Element).closest<HTMLElement>('[data-q]'); if (o) pick(o.dataset.q!); });
  input.addEventListener('blur', () => hideSug());
  form.addEventListener('submit', (e) => { e.preventDefault(); hideSug(); go(true); });
  modeBtns.forEach((b) => b.addEventListener('click', () => { setMode(b.dataset.mode!); go(true); }));
  // Back and Forward bring the earlier query, its mode and its results
  const fromUrl = () => { const pr = new URLSearchParams(location.search); input.value = pr.get('q') || ''; setMode(pr.get('mode') || 'all'); };
  window.addEventListener('popstate', () => { fromUrl(); go(); });
  fromUrl();
  go();
  void BASE; void PFX;
}
