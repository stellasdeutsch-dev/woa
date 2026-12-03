// Mistyped queries: other spellings that give real words of the site, the closest page-name word, and word-by-word
// correction against every word of the site. Pure functions over the data the engine loads (labels.json, words.json).
import { fold, stem } from './text.js'
import { swapAzerty, dist } from './normalize.js'

/** Words of the site's own page names (3 letters or more, folded). */
export const dictFrom = (names) => [...new Set(names.flatMap((n) => fold(n.l).split(/[^\p{L}\d]+/u)).filter((w) => w.length >= 3))]

/** Every word of v is a page-name word (or the start of one, from 4 letters). */
export const realWords = (v, d) => v.split(/\s+/).filter(Boolean).every((w) => w.length < 3 || d.includes(w) || (w.length >= 4 && d.some((x) => x.startsWith(w))))

/** The query typed with the other keyboard layout (French AZERTY ↔ QWERTY), as long as it gives real page-name words. */
export const variantsFrom = (q, lang, d) => {
  const low = fold(q).trim()
  const sw = lang === 'fr' ? swapAzerty(low) : ''
  return [...new Set([sw].filter((v) => v && v !== low && realWords(v, d)))]
}

/** The closest page-name word to a one-word query that found nothing (one letter off up to 5 letters, two above). */
export const closestIn = (q, d) => {
  const low = fold(q).trim(); if (low.length < 3 || /\s/.test(low)) return ''
  const max = low.length <= 5 ? 1 : 2; let best = '', score = max + 1
  for (const w of d) { if (w === low || Math.abs(w.length - low.length) > max) continue; const s = dist(low, w); if (s < score) { score = s; best = w } }
  return best
}

/** Every word of the site, most frequent first (words.json), with a lookup by the spelling without accents. */
export const vocabFrom = (list) => { const folded = new Map(), stems = new Set(); for (const w of list) { const f = fold(w); if (!folded.has(f)) folded.set(f, w); stems.add(stem(f)) } return { set: new Set(list), folded, stems, list } }

/** Each word of a query that the site never uses is replaced by the site's word it was most likely meant to be: the same word
 *  with its accents («inscripcion» → «inscripción»), typed with the other keyboard layout (French), or one or two letters off
 *  («olimpian» → «olympian», «grnats» → «grants»); among equally close words the most frequent wins. sureOnly: only the exact
 *  replacements (accents, the other layout), never a guess. '' when nothing changes. */
export function correctWith(q, v, lang, sureOnly = false) {
  if (!v.list.length) return ''
  let changed = false
  const fix = (t) => {
    const w = t.toLowerCase().replace(/[^\p{L}\d'’.-]/gu, '').replace(/’/g, "'")
    if (w.length < 4 || /\d/.test(w)) return t
    if (v.set.has(w)) return t
    const f = fold(w)
    const accented = v.folded.get(f)
    if (accented) { if (accented !== w) changed = true; return accented !== w ? accented : t }
    // another form of a word the site uses («subvencion» for «subvenciones»): Pagefind finds it by its stem, nothing to correct
    if (v.stems.has(stem(f))) return t
    const sw = lang === 'fr' ? swapAzerty(f) : ''
    if (sw && v.folded.get(sw)) { changed = true; return v.folded.get(sw) }
    if (sureOnly) return t
    const max = f.length <= 5 ? 1 : 2
    let best = '', score = 9
    for (const c of v.list) {
      if (Math.abs(c.length - f.length) > max) continue
      const s = dist(f, fold(c))
      if (s < score && s <= max) { score = s; best = c; if (s === 1) break }
    }
    if (best) { changed = true; return best }
    return t
  }
  const out = q.trim().split(/\s+/).map(fix).join(' ')
  return changed ? out : ''
}

/** Two spellings that differ only in accents or letter case («inscripcion», «Inscripción»). */
export const sameButAccents = (a, b) => fold(a).trim() === fold(b).trim()
