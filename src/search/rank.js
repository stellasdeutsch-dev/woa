// How search results are ordered once Pagefind has found them. Pure functions: every number that decides the order is in RANK.
import { fold, stem, reEsc } from './text.js'
import { STOPW } from './lexicon.js'

export const RANK = {
  /** the last word of a query is matched as the start of a word; one of this many letters or fewer is matched whole
   *  («oly» would otherwise pull in «Olimpico», «noa» «Noah») */
  wholeUpTo: 3,
  /** results read and re-ranked per query: enough to re-rank by kind and name, not a hundred fragments per keystroke */
  candidates: 40,
  /** the best pages searched on their own and added to the candidates (short news outrank long pages in the raw order) */
  extraPages: 10,
  /** what people look for is a page (or a National Olympians Association, or a document), then news */
  weight: { page: 1.6, noa: 1.5, document: 1.3, news: 0.75, practice: 0.7 },
  /** a directory entry whose country is not among the typed words: «olympians» alone must not list 114 associations */
  noaOther: 0.3,
  /** a result where no highlighted word (nor a word of its name) is a form of a typed word */
  notWhole: 0.25,
  /** the query is the result's name */
  exactName: 3,
  /** the result's name contains the query; a news headline that merely contains the words gets a smaller lift */
  nameHas: 1.6,
  newsNameHas: 1.15,
  /** when news would come first, the best page goes ahead of it if it is at least this strong */
  pageOverNews: 0.25,
  /** page names that begin with the query and come first after the exact one */
  namePrefix: 2,
  /** a one-word query found in at most this many page names brings those pages forward */
  nameWordMax: 2,
  /** the results checked for whether they contain what was typed */
  fitsTop: 3,
}

/** The query as Pagefind is asked: a short last word in quotes, so it is matched whole. */
export const exactLast = (q) => q.trim().replace(new RegExp(`(^|\\s)([^\\s"]{1,${RANK.wholeUpTo}})$`, 'u'), '$1"$2"')

/** The query without its connector words («olympiens du Japon» → «olympiens Japon»): Pagefind wants every word in a result,
 *  and an entry or a page rarely has «du», «how» or «para». A query of connector words only stays as it is. */
export const coreWords = (q) => { const ws = q.trim().split(/\s+/); if (ws.length < 2) return q.trim(); const k = ws.filter((w) => !STOPW.has(fold(w).replace(/[?!.,¿¡]+/g, ''))); return k.length ? k.join(' ') : q.trim() }

/** The page's breadcrumbs from the index (meta «crumbs», src/components/SearchMeta.astro): «NOAs|/noas/;NOA Guide|/noas/noa-guide/». */
export const crumbsOf = (m) => String(m || '').split(';').map((x) => x.split('|')).filter((x) => x[0] && x[1])

/** The section of a page with most of the words, like a search engine's passage: the one holding the most different words of
 *  the query, then the one where they weigh most. Pagefind lists a page's sections (headings with an id). */
export const sectionOf = (d, q = '') => {
  const want = fold(q).split(/[^\p{L}\d]+/u).filter((w) => w.length >= 2).map((w) => (w.length > 4 ? stem(w) : w))
  const words = want.length > 1 ? String(d.content || '').split(/\s+/) : []
  let best, top = -1
  for (const s of d.sub_results || []) {
    // a single letter (the A–Z groups of the NOA directory) is not a section worth naming
    if (!String(s.url || '').includes('#') || !s.title || s.title.trim().length < 3) continue
    const w = (s.weighted_locations || []).reduce((a, l) => a + (l.balanced_score || l.weight || 1), 0)
    const got = new Set()
    if (words.length) for (const l of s.locations || []) { const x = fold(words[l] || '').replace(/[^\p{L}\d]+/gu, ''); for (const t of want) if (x.startsWith(t)) got.add(t) }
    const v = got.size * 1e6 + w
    if (v > top) { top = v; best = s }
  }
  const plain = (x) => fold(x).replace(/[^\p{L}\d]+/gu, ' ').trim()
  const page = plain(d.meta?.title || '')
  return best && !page.includes(plain(best.title)) ? { t: best.title.trim(), u: best.url, excerpt: best.excerpt } : undefined
}

/** The same file is listed on several pages: one result per file. In place. */
export const dedupeDocs = (hits) => { for (let i = 0, seen = new Set(); i < hits.length; i++) { if (hits[i].kind !== 'document') continue; const k = hits[i].url.split('#')[0]; if (seen.has(k)) { hits.splice(i, 1); i-- } else seen.add(k) } return hits }

/** Does a result hold a form of a typed word? Pagefind matches the start of a word, so «austria» also finds «Australia», and
 *  for a word it does not know at all it falls back to a short start of it («qzxv…» finds «Q and A»): a result where no
 *  highlighted word (nor a word of its name) is a form of a typed word does not. A word still being typed is the start of the
 *  right ones, so it keeps them; a document (matched by its name) and a result without highlights count as holding it. */
export const holds = (h, q) => {
  const typed = fold(q).split(/[^\p{L}\d]+/u).filter((w) => w.length >= 3 && !STOPW.has(w))
  if (!typed.length || h.kind === 'document') return true
  const marks = [...String(h.excerpt || '').matchAll(/<mark>([^<]+)<\/mark>/g)].map((m) => fold(m[1]))
  if (!marks.length) return true
  const words = marks.concat(fold(h.title).split(/[^\p{L}\d]+/u))
  return typed.some((w) => words.some((x) => x.startsWith(w) || (x.length >= 3 && stem(x) === stem(w))))
}

/** Orders the results by kind, by whether they really hold a typed word and by their name. In place. */
export function rankHits(hits, q) {
  const low = fold(q).trim()
  const typed = low.split(/[^\p{L}\d]+/u).filter((w) => w.length >= 3)
  const whole = (h) => holds(h, q)
  const name = (h) => fold(h.title).trim()
  // a country typed («Monaco olympians», «olympiens du Japon») names its association in the directory
  const country = (h) => h.kind === 'noa' && new RegExp(`(^|[^\\p{L}])${reEsc(name(h))}($|[^\\p{L}])`, 'u').test(low)
  const weight = (h) => (h.kind === 'noa' ? (country(h) ? RANK.weight.noa * RANK.exactName : RANK.noaOther) : RANK.weight[h.kind] ?? 1)
  const score = (h) => { const t = name(h); return (h.score || 0) * weight(h) * (whole(h) ? 1 : RANK.notWhole) * (t === low ? RANK.exactName : low.length >= 3 && t.includes(low) ? (h.kind === 'news' ? RANK.newsNameHas : RANK.nameHas) : 1) }
  const s = new Map(hits.map((h) => [h, score(h)]))
  hits.sort((a, b) => s.get(b) - s.get(a))
  // a news headline with the words typed outscores a page that answers the question: when news would come first, the best
  // page goes ahead of it if it is strong enough
  const at = hits[0]?.kind === 'news' ? hits.findIndex((h) => h.kind === 'page' || h.kind === 'noa') : -1
  if (at > 0 && (hits[at].score || 0) >= (hits[0].score || 0) * RANK.pageOverNews) hits.unshift(hits.splice(at, 1)[0])
  return hits
}

/** The page names (labels.json) that go first for this query: the exact name, a near form of it, names beginning with it,
 *  and the one or two names that contain it as a word. In the order they are put in front of the results. */
export function namesFirst(q, names) {
  const low = fold(q).trim().replace(/^(the list of|list of|liste des|liste de la|liste|lista de|lista)\s+/, '').replace(/[?!.]+$/, '')
  if (low.length < 2) return []
  const all = names.map((n) => ({ ...n, f: fold(n.l) }))
  const one = !low.includes(' ')
  const near = (n) => one && !n.f.includes(' ') && n.f !== low && ((low.length >= 4 && n.f.length >= 3 && stem(n.f) === stem(low)) || (low.length <= 5 && n.f.startsWith(low) && n.f.length <= low.length + 3))
  const word = new RegExp(`(^|[^\\p{L}])${reEsc(low)}($|[^\\p{L}])`, 'u')
  const inName = one && low.length >= 5 ? all.filter((n) => n.f !== low && !n.f.startsWith(low + ' ') && word.test(n.f)) : []
  const out = all.filter((n) => n.f === low || near(n)).concat(all.filter((n) => n.f !== low && n.f.startsWith(low + ' ')).slice(0, RANK.namePrefix), inName.length <= RANK.nameWordMax ? inName : [])
  const seen = new Set()
  return out.filter((n) => !seen.has(n.p) && seen.add(n.p))
}

/** Puts the pages from namesFirst in front, the first one first; a page not among the results is added. In place. */
export function promoteNames(hits, q, names, types, urlOf, make) {
  if (types.length && !types.includes('page')) return hits
  for (const n of namesFirst(q, names).reverse()) {
    const url = urlOf(n.p), at = hits.findIndex((h) => h.url === url)
    hits.unshift(at >= 0 ? hits.splice(at, 1)[0] : make(n, url))
  }
  return hits
}

/** Do the results contain what was typed? Every word of three letters or more, in the name or snippet of one of the first
 *  three results; Latin words lose only a plural «s», so «olimpian» does not pass as «olimpia». */
export const fits = (hits, q) => {
  const words = fold(q).split(/[^\p{L}\d]+/u).filter((w) => w.length >= 3 && !STOPW.has(w)).map((w) => w.replace(/(?<=\p{L}{4})(es|s)$/u, ''))
  if (!words.length) return hits.length > 0
  return hits.slice(0, RANK.fitsTop).some((h) => { const t = fold(`${h.title} ${(h.excerpt || '').replace(/<[^>]+>/g, '')}`); return words.every((w) => t.includes(w)) })
}
