// Words people type that the site's pages call otherwise (src/data/search-lexicon.json): synonyms of a whole query, of single
// words, whole questions that lead to the page answering them, and connector words. Keys are compared without accents.
import LEX from '../data/search-lexicon.json' with { type: 'json' }
import { fold } from './text.js'

const folded = (m) => Object.fromEntries(Object.entries(m || {}).map(([lang, map]) => [lang, new Map(Object.entries(map).map(([k, v]) => [fold(k), v]))]))
/** A whole query → the page name it leads to. */
export const SYN = folded(LEX.syn)
/** One word → the site's word, inside a longer query («olympian funding» → «olympian grants»). */
export const WORD = folded(LEX.word)
/** A whole question → the page name that answers it. */
export const ASK = Object.fromEntries(Object.entries(LEX.ask).map(([l, xs]) => [l, xs.map(([re, to]) => [new RegExp(re), to])]))
/** Connector words: a suggestion does not end on one, and one is not the word being typed. */
export const STOPW = new Set(LEX.stop)

/** The query with each word the site calls otherwise replaced, or '' when no word is. */
export const wordSyn = (q, lang) => { const ws = fold(q).split(/\s+/); const out = ws.map((w) => WORD[lang]?.get(w) || w).join(' '); return out !== ws.join(' ') ? out : '' }
/** Only the replaced words («olympian funding» → «grants»). */
export const replacedOnly = (q, lang) => fold(q).split(/\s+/).map((w) => WORD[lang]?.get(w)).filter(Boolean).join(' ')
/** What to search for besides the query itself: a synonym of the whole query, the page a question leads to, or the query with
 *  its words replaced; '' when there is none. */
export const synonymFor = (q, lang) => {
  const f = fold(q).replace(/[?!.]+$/, '').replace(/\s+/g, ' ').trim()
  if (!f) return ''
  return SYN[lang]?.get(f) || (ASK[lang] || []).find(([re]) => re.test(f))?.[1] || wordSyn(f, lang)
}
