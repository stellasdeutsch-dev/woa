// The search window (Ctrl/Cmd+K, «/», the search buttons in the header): quick links and recently visited pages while empty;
// as you type, suggestions, results grouped into pages, news and documents with where each one lives, related page names,
// corrections, results in the other languages, ready answers, and the arrow keys to choose. Loaded on first open (boot.ts).
import { answers, BASE, cancelReport, closest, engine, labels, LANG, otherLanguages, PFX, reportSettled, searchDocs, smartSearch, suggestions, type Hit } from './engine';
import { answerCard, icon, ICON, listedOn, snippet, target, whereText } from './render';
import { sugRow, sugWords } from './suggest.js';
import { esc, fold } from './text.js';
import { readRecent } from './recent';

export function initWindow(dlg: HTMLDialogElement) {
  const qi = dlg.querySelector<HTMLInputElement>('#sd-q')!, body = dlg.querySelector<HTMLElement>('#sd-body')!, sugBox = dlg.querySelector<HTMLElement>('#sd-sug')!, status = dlg.querySelector<HTMLElement>('#sd-status')!;
  const T = JSON.parse(dlg.dataset.i18n!), quick = JSON.parse(dlg.dataset.quick!) as { t: string; u: string; i: string }[];
  const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
  const searchUrl = (q: string, mode = '') => `${BASE}${PFX}/search/?q=${encodeURIComponent(q)}${mode ? `&mode=${mode}` : ''}`;
  let sel = -1, timer: number | undefined, token = 0, sugToken = 0;
  // from typing until the new results are drawn, the results on screen belong to the previous query: the arrows and Enter
  // reach only the suggestions then, so Enter never opens an old result
  let stale = false;
  const items = () => [...sugBox.querySelectorAll<HTMLElement>('.s-item'), ...(stale ? [] : body.querySelectorAll<HTMLElement>('.s-item'))];
  const say = (t: string) => { status.textContent = ''; window.setTimeout(() => { status.textContent = t; }, 60); };
  // the chosen row is marked and read out (the focus stays in the field, so typing goes on)
  const mark = () => items().forEach((a, i) => { const on = i === sel; a.classList.toggle('is-sel', on); if (on) { a.scrollIntoView({ block: 'nearest' }); say((a.textContent || '').replace(/\s+/g, ' ').trim()); } });
  const unmark = () => { items().forEach((a) => a.classList.remove('is-sel')); sel = -1; };
  const row = (t: string, u: string, o: { sub?: string; where?: string; tag?: string; ic?: string } = {}) => `<a class="s-item" href="${esc(u)}"${target(u)}>${icon(o.ic || 'website')}<span class="s-text"><span class="s-title">${esc(t)}</span>${o.where ? `<span class="s-where">${esc(o.where)}</span>` : ''}${o.sub ? `<span class="s-ex">${o.sub}</span>` : ''}</span>${o.tag ? `<span class="s-tag">${esc(o.tag)}</span>` : ''}</a>`;
  const head = (t: string) => `<h2 class="s-head">${esc(t)}</h2>`;
  const quickBlock = () => `${head(T.quick)}<div class="s-grid">${quick.map((x) => row(x.t, x.u, { ic: x.i })).join('')}</div>`;
  const home = () => {
    const rec = readRecent().filter((x) => x.u !== location.pathname).slice(0, 5);
    body.innerHTML = quickBlock() + (rec.length ? head(T.recent) + rec.map((x) => row(x.t, x.u, { ic: 'history' })).join('') : '');
    sel = -1; stale = false;
  };
  // the suggestions row: what people are likely to type next, from the site's own page names, headings and documents
  const showSug = async (raw: string) => {
    // three on a phone, so the results still start on the first screen
    const my = ++sugToken, list = raw.trim() ? await suggestions(raw, matchMedia('(max-width: 639px)').matches ? 3 : 5) : [];
    if (my !== sugToken) return;
    const shown = list.filter((t) => fold(t) !== fold(raw.trim()));
    sugBox.innerHTML = shown.map((t) => sugRow(t, sugWords(raw))).join('');
    sugBox.hidden = !shown.length;
  };
  // the last query comes back when the window is opened again (selected, so typing replaces it); the results page's own too
  const lastQ = { get: () => { try { return sessionStorage.getItem('woa.q') || ''; } catch { return ''; } }, set: (q: string) => { try { sessionStorage.setItem('woa.q', q); } catch { /* private mode */ } } };
  if (/\/search\/?$/.test(location.pathname)) { const q = new URLSearchParams(location.search).get('q')?.trim(); if (q) lastQ.set(q); }

  const close = () => { if (dlg.open) dlg.close(); };
  dlg.querySelector('[data-close-search]')?.addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => { cancelReportIfEmpty(); unmark(); });
  const cancelReportIfEmpty = () => { if (!qi.value.trim()) cancelReport(); };
  dlg.addEventListener('keydown', (e) => {
    // one Escape closes the window: in a filled search field the browser would first only clear the text
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { const n = items().length; if (!n) return; e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + n + (sel < 0 && e.key === 'ArrowUp' ? 1 : 0)) % n; mark(); return; }
    if (e.key === 'Enter' && e.target === qi) {
      e.preventDefault();
      const it = sel >= 0 ? items()[sel] : null;
      if (it) it.click(); else if (qi.value.trim()) { close(); location.href = searchUrl(qi.value.trim()); }
    }
  });
  dlg.querySelector('form')?.addEventListener('submit', (e) => e.preventDefault());
  // a result opened in this tab: the window closes first, so the page's cross-fade (a view transition) can run; with a modal
  // dialog still open the browser aborts it with an error
  dlg.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (a && !a.target && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) close();
  });
  // a suggestion or a related page name is a ready-made query
  const useQuery = (q: string, space = false) => { qi.value = q + (space ? ' ' : ''); qi.dispatchEvent(new Event('input')); qi.focus(); };
  sugBox.addEventListener('click', (e) => { const c = (e.target as Element).closest<HTMLElement>('[data-q]'); if (c) useQuery(c.dataset.q!, true); });
  body.addEventListener('click', (e) => { const c = (e.target as Element).closest<HTMLElement>('button[data-q]'); if (c) useQuery(c.dataset.q!); });

  // page names that contain what is typed, as ready-made queries (the names are the site's own words)
  const related = async (q: string, shown: Set<string>) => {
    try {
      const low = fold(q).trim(); if (low.length < 3) return '';
      const seen = new Set<string>();
      const names = (await labels()).filter((n) => { const f = fold(n.l); return f !== low && n.l.length < 60 && (f.startsWith(low) || f.includes(' ' + low)) && !shown.has(`${BASE}${n.p}`) && !seen.has(f) && seen.add(f); }).slice(0, 6);
      return names.length ? head(T.related) + `<div class="s-related">${names.map((n) => `<button type="button" class="pill s-item" data-q="${esc(n.l)}">${esc(n.l)}</button>`).join('')}</div>` : '';
    } catch { return ''; }
  };
  const hitRow = (h: Hit) => row(h.title, h.sec?.u || h.url, { ic: ICON[h.kind], where: whereText(h), sub: snippet(h.excerpt) });
  const docRow = (h: Hit) => row(h.title, h.url, { ic: 'doc', tag: (h.ext || '').toUpperCase(), where: h.from ? `${T.listedOn}: ${h.from}` : '' });
  const allLink = (q: string) => `<a class="s-item s-all" href="${esc(searchUrl(q))}">${icon('search')}<span class="s-text"><span class="s-title">${esc(fill(T.allFor, { q }))}</span></span>${icon('arrow')}</a>`;
  const writeTo = `<p class="s-write">${esc(T.write)} <a href="mailto:${esc(T.email)}">${esc(T.email)}</a></p>`;

  qi.addEventListener('input', () => {
    clearTimeout(timer);
    showSug(qi.value);
    const q = qi.value.trim();
    lastQ.set(q);
    delete body.dataset.q;
    cancelReport();
    unmark();
    if (!q) { token++; stale = false; home(); return; }
    stale = true;
    timer = window.setTimeout(async () => {
      const my = ++token;
      if (!body.querySelector('.s-item')) body.innerHTML = `<p class="s-empty">${esc(T.searching)}</p>`;
      body.setAttribute('aria-busy', 'true');
      try {
        const [{ hits, used }, ans] = await Promise.all([smartSearch(q, [], 16), answers(q)]);
        if (my !== token) return;
        const cards = ans.map(answerCard).join('');
        const spelled = used ? `<p class="s-spelled">${esc(fill(T.showingFor, { q: used }))}</p>` : '';
        if (!hits.length) {
          const [other, docs] = await Promise.all([otherLanguages(q), searchDocs(q, 3).catch(() => ({ hits: [] as any[], used: '' }))]);
          const near = other.length || docs.hits.length || cards ? '' : await closest(q);
          if (my !== token) return;
          unmark(); stale = false; body.removeAttribute('aria-busy'); body.dataset.q = q;
          const n = other.length + docs.hits.length;
          reportSettled(q, n);
          say(n ? fill(n === 1 ? T.found1 : T.found, { n }) : fill(T.nothing, { q }));
          // nothing found here: a likely spelling, the other languages, the document texts, the quick links and the contact
          // address, so the search never ends in a dead end
          body.innerHTML = cards
            + (other.length ? head(T.otherLangs) + other.map((h) => row(h.title, h.url, { ic: ICON[h.kind], where: whereText(h), sub: snippet(h.excerpt), tag: (h.lang || '').toUpperCase() })).join('') : '')
            + (docs.hits.length ? head(T.inDocs) + docs.hits.map((d) => row(d.title, d.url, { ic: 'doc', tag: d.ext.toUpperCase(), where: [d.page ? fill(T.pageN, { n: d.page }) : '', d.from ? `${T.listedOn}: ${d.from}` : ''].filter(Boolean).join(' · '), sub: snippet(d.excerpt) })).join('') : '')
            + (n || cards ? '' : `<div class="s-none"><p class="s-none-h">${esc(fill(T.nothing, { q }))}</p><p>${esc(T.hint)}</p>${near ? `<p class="s-spelled">${esc(T.didYouMean)} <button type="button" class="pill s-item" data-q="${esc(near)}">${esc(near)}</button>?</p>` : ''}</div>${quickBlock()}`)
            + writeTo;
          return;
        }
        const docs = hits.filter((h) => h.kind === 'document'), pages = hits.filter((h) => h.kind === 'page' || h.kind === 'noa'), news = hits.filter((h) => h.kind === 'news' || h.kind === 'practice');
        const shown = new Set(hits.map((h) => h.url));
        const rel = await related(used || q, shown);
        if (my !== token) return;
        unmark(); stale = false; body.removeAttribute('aria-busy'); body.dataset.q = q;
        const P = pages.slice(0, 6), N = news.slice(0, pages.length ? 4 : 7), D = docs.slice(0, 4);
        const total = P.length + N.length + D.length;
        reportSettled(q, hits.length);
        say(fill(total === 1 ? T.found1 : T.found, { n: total }) + (used ? '. ' + fill(T.showingFor, { q: used }) : ''));
        // the groups follow their best result: a document named as typed puts Documents first, a page puts Pages first
        const first = (xs: Hit[]) => (xs.length ? hits.indexOf(xs[0]) : Infinity);
        const groups = [
          { at: first(P), html: P.length ? head(T.pages) + P.map(hitRow).join('') : '' },
          { at: first(N), html: N.length ? head(T.news) + N.map(hitRow).join('') : '' },
          { at: first(D), html: D.length ? head(T.documents) + D.map(docRow).join('') : '' },
        ].sort((a, b) => a.at - b.at);
        body.innerHTML = cards + spelled + groups.map((g) => g.html).join('')
          + rel + allLink(used || q);
      } catch {
        if (my !== token) return;
        stale = false; body.removeAttribute('aria-busy'); body.dataset.q = q;
        body.innerHTML = `<div class="s-none"><p class="s-none-h">${esc(fill(T.nothing, { q }))}</p></div>${quickBlock()}${writeTo}`; say(fill(T.nothing, { q }));
      }
    }, 140);
  });

  return {
    onOpen() {
      engine().catch(() => {});
      // what was typed while the window was still loading stays; otherwise the last query comes back, selected
      const typed = qi.value.trim(), prev = typed ? '' : lastQ.get();
      if (!typed) qi.value = prev;
      qi.focus();
      if (typed || prev) { qi.dispatchEvent(new Event('input')); if (!typed) qi.select(); } else { home(); showSug(''); }
    },
  };
}
void LANG;
