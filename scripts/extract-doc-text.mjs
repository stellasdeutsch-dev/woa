// Pulls the text out of the PDFs in public/library/ for the separate "text of documents" search index, page by page (so a hit
// can open the right page). Pure JavaScript (pdfjs-dist), no system tools. Run it after adding or replacing documents:
//   npm run doc-text
// The result is kept in git (data/doc-text/<md5 of the path>.json), keyed by the file's content (SHA-1), so a build on any
// machine or in CI only indexes it and never extracts. Unchanged files are skipped; the text of a file that is no longer in
// public/library/ is removed, so it leaves the search too.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, sep } from 'node:path';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const SRC = 'public/library', OUT = 'data/doc-text';
mkdirSync(OUT, { recursive: true });
const walk = (d, out = []) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p, out); else if (/\.pdf$/i.test(f)) out.push(p); } return out; };
const clean = (s) => s.replace(/\u0000/g, '').replace(/[ \t ]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').replace(/(\p{L})-\n(\p{Ll})/gu, '$1$2').trim();
const keyOf = (url) => createHash('md5').update(url).digest('hex');

async function textOf(file) {
  const data = new Uint8Array(readFileSync(file));
  const task = getDocument({ data, useSystemFonts: false, disableFontFace: true, isEvalSupported: false, verbosity: 0 });
  const pdf = await task.promise;
  const pages = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const tc = await page.getTextContent();
    let s = '';
    for (const it of tc.items) { if (!('str' in it)) continue; s += it.str + (it.hasEOL ? '\n' : (it.str && !/\s$/.test(it.str) ? ' ' : '')); }
    pages.push(clean(s));
    page.cleanup();
  }
  await task.destroy();
  return pages;
}

const files = walk(SRC);
const keep = new Set();
let done = 0, cached = 0, failed = 0, removed = 0;
for (const file of files) {
  const url = '/' + relative('public', file).split(sep).join('/');
  const target = join(OUT, keyOf(url) + '.json');
  keep.add(keyOf(url) + '.json');
  const sha = createHash('sha1').update(readFileSync(file)).digest('hex');
  const old = existsSync(target) ? JSON.parse(readFileSync(target, 'utf8')) : null;
  if (old && old.sha === sha) { cached++; continue; }
  try {
    const pages = await textOf(file);
    writeFileSync(target, JSON.stringify({ url, ext: 'pdf', sha, pages }) + '\n');
    done++;
    console.log(`  ${url}: ${pages.length} pages, ${pages.reduce((a, p) => a + p.length, 0)} characters`);
  } catch (e) { failed++; console.warn(`  could not read ${url}: ${String(e?.message || e).slice(0, 120)}`); }
}
for (const f of readdirSync(OUT)) if (f.endsWith('.json') && !keep.has(f)) { rmSync(join(OUT, f)); removed++; }
console.log(`document text: extracted ${done}, unchanged ${cached}, unreadable ${failed}, removed ${removed} (of ${files.length} PDFs)`);
