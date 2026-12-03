// The search itself: the Pagefind index (built last, scripts/build-search.mjs), the data the ranking and the corrections read
// (labels.json, words.json, suggest.json), and the steps that try synonyms and other spellings until the results really hold
// what was typed. Shared by the search window and the results page.
import { closestIn, correctWith, dictFrom, sameButAccents, variantsFrom, vocabFrom } from './correct.js';
import { replacedOnly, synonymFor } from './lexicon.js';
import { coreWords, crumbsOf, dedupeDocs, exactLast, fits, holds, promoteNames, rankHits, RANK, sectionOf } from './rank.js';
import { suggestFrom } from './suggest.js';
import { fold } from './text.js';

export const BASE = document.body.dataset.base || '';
export const LANG = (document.documentElement.lang || 'en').slice(0, 2);
export const PFX = LANG === 'en' ? '' : `/${LANG}`;
/** The language of a site address: «/woa/fr/…» → fr, «/woa/es/…» → es, the rest English. */
export const langOfUrl = (u: string) => ((u.startsWith(BASE) ? u.slice(BASE.length) : u).match(/^\/(fr|es)(\/|$)/) || [])[1] || 'en';

export type Kind = 'page' | 'news' | 'practice' | 'noa' | 'document';
export interface Hit { title: string; url: string; excerpt: string; kind: Kind; ext?: string; crumbs?: string[][]; date?: string; from?: string; fromPath?: string; sec?: { t: string; u: string }; score?: number; lang?: string }
export interface DocHit { title: string; file: string; url: string; page: string; more: string[]; ext: string; excerpt: string; from: string; fromPath: string }

// the index loads once: two loads at the same time (the window, the page, the document index) can crash its WebAssembly,
// so every caller waits for the same load
let pfReady: Promise<any> | null = null;
export async function engine() {
  pfReady ||= (async () => { const m = await import(/* @vite-ignore */ `${BASE}/pagefind/pagefind.js`); await m.options({ excerptLength: 24, baseUrl: `${BASE}/` }); await m.init(); return m; })();
  try { return await pfReady; } catch (e) { pfReady = null; throw e; }
}
// one more try after a crash of the index: a fresh instance usually answers
async function retry<T>(f: () => Promise<T>, reset: () => void = () => {}): Promise<T> { try { return await f(); } catch { reset(); await new Promise((r) => setTimeout(r, 150)); return f(); } }
// a result's snippet is made for one query (its highlighted words), so it is kept per query and result
const fragments = new Map<string, Promise<any>>();
const fragment = (x: any, q: string): Promise<any> => { const k = q + '\u0000' + x.id; const f = fragments.get(k) || x.data(); if (fragments.size > 600) fragments.clear(); fragments.set(k, f); return f; };

const json = <T>(name: string): Promise<T> => fetch(`${BASE}${PFX}/${name}`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
export type Label = { l: string; p: string; c?: string };
// the site's page names (/{lang}/labels.json), loaded once for the ranking, the corrections and the related chips
let labelIndex: Promise<Label[]> | null = null;
export const labels = (): Promise<Label[]> => (labelIndex ||= json<Label[]>('labels.json').catch((e) => { labelIndex = null; throw e; }));
let dictWords: string[] | null = null;
const dict = async () => { if (!dictWords) try { dictWords = dictFrom(await labels()); } catch { dictWords = []; } return dictWords; };
// every word of the site, most frequent first (/{lang}/words.json), loaded only when a query looks mistyped
let vocab: ReturnType<typeof vocabFrom> | null = null;
const loadVocab = async () => { if (!vocab) try { vocab = vocabFrom(await json<string[]>('words.json')); } catch { vocab = vocabFrom([]); } return vocab; };
export const closest = async (q: string) => closestIn(q, await dict());
const correct = async (q: string, sureOnly = false) => correctWith(q, await loadVocab(), LANG, sureOnly);

const kindOf = (d: any): Kind => d.meta?.kind || (d.meta?.type === 'News' ? 'news' : d.meta?.type === 'Best Practice' ? 'practice' : 'page');
const toHit = (d: any, score: number, q: string): Hit & { sx?: string } => {
  const kind = kindOf(d);
  if (kind === 'document') return { title: d.meta?.title || d.url, url: `${BASE}${d.meta.fileUrl}`, excerpt: d.excerpt, kind, ext: d.meta?.ext, from: d.meta?.from || '', fromPath: d.meta?.fromPath || '', score };
  const sec = kind === 'noa' ? undefined : sectionOf(d, q);
  return { title: d.meta?.title || d.url, url: d.url, excerpt: d.excerpt, sx: sec?.excerpt || '', kind, crumbs: crumbsOf(d.meta?.crumbs), date: d.meta?.date || '', score, sec: sec && { t: sec.t, u: sec.u } };
};

/** One search: Pagefind's results re-ranked by kind and name, the page named exactly as the query first. */
export async function runSearch(q: string, types: string[] = [], limit = 14): Promise<Hit[]> {
  const e = await engine();
  const exact = exactLast(coreWords(q));
  const filters = types.length ? { filters: { type: { any: types } } } : {};
  const r: any = await retry(() => e.search(exact, filters));
  const top = r.results.slice(0, Math.max(RANK.candidates, limit + 10));
  // short news items outrank long pages in the raw order, so a page could miss the candidates: the best pages are added
  if (!types.length) {
    const pages: any = await retry(() => e.search(exact, { filters: { type: { any: ['page'] } } }));
    const have = new Set(top.map((x: any) => x.id));
    for (const x of pages.results.slice(0, RANK.extraPages)) if (!have.has(x.id)) top.push(x);
  }
  const data = await Promise.all(top.map((x: any) => fragment(x, exact)));
  const hits = data.map((d: any, i: number) => toHit(d, top[i].score as number, q));
  dedupeDocs(hits);
  rankHits(hits, q);
  try {
    promoteNames(hits, q, await labels(), types, (p: string) => `${BASE}${p}`, (n: Label, url: string) => ({ title: n.l, url, excerpt: '', kind: 'page' as Kind, crumbs: crumbsOf(n.c), score: 0, sx: '' }));
  } catch { /* the plain ranking still works */ }
  // ranked on the page's snippet; shown with the snippet of the section the result links to
  return hits.slice(0, limit).map((h: any) => { const { sx, ...rest } = h; return sx ? { ...rest, excerpt: sx } : rest; });
}

/** The search with its second tries: a synonym or question from the lexicon, the other keyboard layout, the site's spelling of
 *  a mistyped word, the closest page name, and the first words of a long query. used: what was searched instead, if anything. */
export async function smartSearch(q: string, types: string[] = [], limit = 14) {
  let hits = await runSearch(q, types, limit), used = '';
  const syn = synonymFor(q, LANG);
  let core = '';
  if (syn && fold(syn) !== fold(q)) {
    let extra = await runSearch(syn, types, limit);
    // the replaced words alone give the page when the rewritten query finds only news
    const only = replacedOnly(q, LANG);
    if (only && only !== fold(syn) && !extra.slice(0, 3).some((h) => h.kind === 'page')) { const c = await runSearch(only, types, limit); if (c.some((h) => h.kind === 'page')) { core = only; const top = c.filter((h) => h.kind === 'page').slice(0, 3), seen = new Set(top.map((h) => h.url)); extra = [...top, ...extra.filter((h) => !seen.has(h.url))]; } }
    const urls = new Set(extra.map((h) => h.url)); hits = [...extra.slice(0, 3), ...hits.filter((h) => !urls.has(h.url)), ...extra.slice(3)].slice(0, limit);
  }
  // Pagefind also matches the start of a word, so a typo almost always finds something; whether the query really matched is
  // read from the results: the typed words must be in the name or snippet of one of the first three
  let weak = !fits(hits, q) && !(syn && fits(hits, syn)) && !(core && fits(hits, core));
  if (weak || hits.length < 3) for (const v of variantsFrom(q, LANG, await dict())) { const h = await runSearch(v, types, limit); if (fits(h, v) && (weak || h.length > hits.length)) { hits = h; used = v; weak = false; } if (!weak && hits.length >= 3) break; }
  // a typo in any word: each word the site never uses is replaced by the site's word closest to it
  if ((weak || hits.length < 3) && !used) { const fixed = await correct(q); if (fixed && !sameButAccents(fixed, q)) { const h = await runSearch(fixed, types, limit); if (fits(h, fixed) && (weak || h.length > hits.length)) { hits = h; used = fixed; weak = false; } } }
  // a typo of a page-name word (for words too short for the list above)
  if ((weak || hits.length < 3) && !used) { const near = await closest(q); if (near && near !== fold(q).trim()) { const h = await runSearch(near, types, limit); if (fits(h, near) && (weak || h.length > hits.length)) { hits = h; used = near; weak = false; } } }
  // a long query (a whole document name) finds nothing when one of its words is missing: its first words are tried
  if (!hits.length && !used) { const ws = q.trim().split(/\s+/); for (const n of [5, 3]) { if (ws.length <= n) continue; const part = ws.slice(0, n).join(' '); const h = await runSearch(part, types, limit); if (h.length) { hits = h; used = part; break; } } }
  // still nothing that holds what was typed: Pagefind's fallback matches («qzxv…» → «Q and A») are not results
  if (weak && !used) hits = hits.filter((h) => (h.kind === 'document' ? fits([h], q) : holds(h, q)));
  return { hits, used };
}

let sugData: any = null;
export async function suggestions(q: string, max = 5): Promise<string[]> {
  try { sugData ||= await json('suggest.json'); } catch { return []; }
  return suggestFrom(sugData, q, max);
}

// the same index in the other two languages, for a query the current language has nothing for
// (Pagefind skips a merge whose address starts like the main one's, so the same folder is named with «./»)
let alt: any, altReady: Promise<void> | null = null;
export async function otherLanguages(q: string): Promise<Hit[]> {
  try {
    const e = await engine();
    altReady ||= (async () => { alt = await e.createInstance({ basePath: `${BASE}/pagefind/`, baseUrl: `${BASE}/`, excerptLength: 20 }); for (const l of ['en', 'fr', 'es'].filter((x) => x !== LANG)) await alt.mergeIndex(`${BASE}/pagefind/./`, { language: l }); })();
    await altReady;
    const r: any = await retry<any>(() => alt.search(exactLast(coreWords(q))));
    const data = await Promise.all(r.results.slice(0, 24).map((x: any) => x.data()));
    return data.map((d: any) => ({ ...toHit(d, 0, q), lang: d.meta?.fileUrl ? '' : langOfUrl(d.url) }))
      .filter((h: Hit) => h.lang && h.lang !== LANG && h.kind !== 'document').slice(0, 6);
  } catch { return []; }
}

// one report per query: the visit counter listens for woa:search (Base.astro); empty searches count too
export const report = (q: string, n: number, mode = 'site') => { document.dispatchEvent(new CustomEvent('woa:search', { detail: { q, n, mode } })); };
// in the window a query counts once typing has stopped for a moment, so «g», «gr», «gra» are not reported
let reportTimer: number | undefined;
export const reportSettled = (q: string, n: number, mode = 'site') => { clearTimeout(reportTimer); reportTimer = window.setTimeout(() => report(q, n, mode), 1200); };
export const cancelReport = () => clearTimeout(reportTimer);

// the separate index of what the documents say (scripts/build-search.mjs, from data/doc-text); one result per file
let dx: any, dxReady: Promise<any> | null = null;
export async function searchDocs(q: string, limit = 20): Promise<{ hits: DocHit[]; used: string }> {
  return retry(() => searchDocsOnce(q, limit), () => { dx = null; dxReady = null; });
}
async function searchDocsOnce(q: string, limit: number) {
  const e = await engine();
  dxReady ||= (async () => { dx = await e.createInstance({ basePath: `${BASE}/pagefind-docs/`, baseUrl: `${BASE}/`, excerptLength: 30 }); })();
  await dxReady;
  // documents written in the reader's language first, then the others
  const find = async (x: string) => {
    const [mine, all] = await Promise.all([dx.search(x, { filters: { lang: LANG } }), dx.search(x)]);
    const have = new Set(mine.results.map((y: any) => y.id));
    return mine.results.concat(all.results.filter((y: any) => !have.has(y.id)));
  };
  let r = await find(exactLast(coreWords(q))), used = '';
  if (r.length < 2) { const fixed = await correct(q); if (fixed && !sameButAccents(fixed, q)) { const r2 = await find(fixed); if (r2.length > r.length) { r = r2; used = fixed; } } }
  const data = await Promise.all(r.slice(0, 80).map((x: any) => x.data()));
  const byFile = new Map<string, DocHit>();
  for (const d of data) {
    const k = d.meta.fileUrl, file = `${BASE}${k}`;
    if (!byFile.has(k)) byFile.set(k, { title: d.meta.title, file, url: file + (d.meta.page ? `#page=${d.meta.page}` : ''), page: d.meta.page || '', more: [], ext: d.meta.ext || '', excerpt: d.excerpt, from: d.meta.from || '', fromPath: d.meta.fromPath || '' });
    else if (d.meta.page) byFile.get(k)!.more.push(d.meta.page);
  }
  return { hits: [...byFile.values()].slice(0, limit), used };
}

// ready answers (contacts, grant dates), built from the site's own text into /{lang}/answers.json
let answerData: Promise<any> | null = null;
export async function answers(q: string): Promise<any[]> {
  try {
    const d = await (answerData ||= json('answers.json'));
    const f = fold(q).trim();
    return f.length < 3 ? [] : (d.answers as any[]).filter((a) => new RegExp(a.re).test(f));
  } catch { answerData = null; return []; }
}
