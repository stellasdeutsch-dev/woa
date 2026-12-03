// Text helpers shared by the browser search (src/search), the build script (scripts/build-search.mjs) and the tests.
// Plain ESM without types, so Node can import it as it is.

/** Lower case, accents off (é → e, ñ → n, ç → c, ü → u), ligatures spelled out, curly apostrophes straight:
 *  «Santé» → «sante», «Subvención» → «subvencion», «Œuvre» → «oeuvre». */
export const fold = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/ß/g, 'ss').replace(/[’‘ʼ`]/g, "'")

/** The words of a text, folded: letters, digits, inner apostrophes and dots («olympian.org») stay. */
export const wordsOf = (s) => fold(s).split(/[^\p{L}\d'.]+/u).map((w) => w.replace(/^['.]+|['.]+$/g, '')).filter(Boolean)

/** A word without its ending, the same for English, French and Spanish, kept conservative: plural s, es and x, a final
 *  French e, -nne(s) and -ies. «grants» = «grant», «olympiques» = «olympique», «olympiennes» = «olympien»,
 *  «subvenciones» = «subvención», «universities» = «university», «jeux» = «jeu». Short words (4 letters or fewer) stay. */
export const stem = (w) => {
  let s = fold(w)
  if (s.length <= 4) return s
  s = s.replace(/'s$/, '')
  s = s.replace(/ies$/, 'i').replace(/y$/, 'i').replace(/nnes?$/, 'n')
  if (s.length > 4) s = s.replace(/(?<!s)(es|s|x)$/, '')
  if (s.length > 4) s = s.replace(/e$/, '')
  return s
}

/** The text of an HTML fragment: tags as spaces, the common entities decoded, spaces collapsed. */
export const htmlText = (h) => String(h ?? '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;|&#160;/g, ' ').replace(/&quot;|&#34;/g, '"').replace(/&#39;|&rsquo;|&#8217;/g, '’').replace(/&lsquo;|&#8216;/g, '‘')
  .replace(/&ndash;|&#8211;/g, '–').replace(/&mdash;|&#8212;/g, '—').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/\s+/g, ' ').trim()

/** HTML-escaped text. */
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

/** A regular expression that matches the text literally. */
export const reEsc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
