// Suggestions as you type (/{lang}/suggest.json, scripts/build-search.mjs): page names, headings and document names, matched
// word by word as typed, plus the word that most often follows the one being typed on the site (pairs of words, a Markov
// chain). Pure functions over the loaded data.
import { STOPW } from './lexicon.js'
import { esc, fold, stem } from './text.js'

export const sugWords = (s) => fold(s).split(/[^\p{L}\d'.]+/u).map((w) => w.replace(/^['.]+|['.]+$/g, '')).filter(Boolean)

/** One suggestion: the typed letters plain, what the suggestion adds in bold. The window uses buttons, the results page a
 *  listbox (attrs). */
export const sugRow = (t, typed, tag = 'button type="button"', attrs = '') => `<${tag} class="s-item s-sug" data-q="${esc(t)}"${attrs}><svg class="icon icon-sm" aria-hidden="true"><use href="#i-search"/></svg><span>${t.split(/(\s+)/).map((w) => { if (/^\s+$/.test(w)) return w; const f = fold(w), hit = typed.find((x) => f.startsWith(x)); return hit ? esc(w.slice(0, hit.length)) + (w.length > hit.length ? `<b>${esc(w.slice(hit.length))}</b>` : '') : `<b>${esc(w)}</b>` }).join('')}</span></${tag.split(' ')[0]}>`

/** Up to max suggestions for what is typed so far. d: { p: [phrase, weight][], c: { word: next words[] } }. */
export function suggestFrom(d, q, max = 5) {
  const typed = fold(q).replace(/\s+/g, ' ').replace(/^\s/, '')
  const toks = sugWords(typed)
  if (!toks.length || typed.trim().length < 2) return []
  // a finished word is followed by a space; the last word without one is still being typed
  const done = /\s$/.test(typed), base = toks.slice(0, -1), cur = toks[toks.length - 1]
  const found = new Map()
  // «olympian grants» and «olympians grant» are one suggestion: the key is the words without endings
  const key = (ws) => ws.map((x) => (x.length > 3 ? stem(x) : x)).join(' ')
  const put = (t, w) => { const ws = sugWords(t); if (ws.join(' ') === toks.join(' ')) return; const k = key(ws), had = found.get(k); if (!had || had[1] < w) found.set(k, [t, w]) }
  for (const [t, w] of d.p) {
    const ws = sugWords(t)
    if (!base.every((f) => ws.some((x) => x.startsWith(f)))) continue
    if (done ? !ws.includes(cur) : !ws.some((x) => x.startsWith(cur) && (x === cur || !STOPW.has(x)))) continue
    put(t, w * (fold(t).startsWith(typed.trim()) ? 3 : ws[0].startsWith(toks[0]) ? 1.5 : 1))
  }
  // the chain only offers a word that really follows the previous typed word on the site
  const prev = base[base.length - 1], follows = (v) => !prev || (d.c[prev] || []).includes(v)
  const ends = done ? [cur] : Object.keys(d.c).filter((v) => v.startsWith(cur) && !STOPW.has(v) && follows(v)).slice(0, 3)
  for (const e of ends) for (const n of (d.c[e] || []).filter((x) => !STOPW.has(x)).slice(0, 2)) put([...base, e, n].join(' '), 2.5)
  // equal weights keep the order of the list (strongest phrases first)
  return [...found.values()].sort((a, b) => b[1] - a[1]).slice(0, max).map(([t]) => t)
}
