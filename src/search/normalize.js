// Other spellings of what was typed and the edit distance between two words. Pure functions.
export { fold, stem } from './text.js'

// French keyboards (AZERTY) swap a/q and z/w and put m where QWERTY has «;». A query typed with the wrong layout
// active («qssociqtion» for «association», «;ission» for «mission») reads right once the keys are swapped back.
const AZ = { a: 'q', q: 'a', z: 'w', w: 'z', ';': 'm', ',': 'm' }
/** The query with the AZERTY / QWERTY keys swapped back, or '' when no swapped key is in it. */
export const swapAzerty = (q) => {
  const l = String(q).toLowerCase()
  if (!/[aqzw;,]/.test(l) || /[^\x00-\x7f]/.test(l)) return ''
  const out = [...l].map((c) => AZ[c] ?? c).join('')
  return out !== l ? out : ''
}

/** Edit distance (insert, delete, replace one letter), for «olimpian» → «olympian», «grnats» → «grants». */
export const lev = (a, b) => {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0]; d[0] = i
    for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t }
  }
  return d[b.length]
}

/** Edit distance where two neighbouring letters swapped («grnats» → «grants», «helath» → «health») count as one edit. */
export const dist = (a, b) => {
  const m = a.length, n = b.length
  const d = Array.from({ length: m + 1 }, (_, i) => { const r = new Array(n + 1).fill(0); r[0] = i; return r })
  for (let j = 0; j <= n; j++) d[0][j] = j
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    const c = a[i - 1] === b[j - 1] ? 0 : 1
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c)
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
  }
  return d[m][n]
}
