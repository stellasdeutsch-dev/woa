// The site search, built from the finished pages in dist/ (last step of npm run build):
//  1. the Pagefind index (dist/pagefind), one per page language (html lang): every page that is its own main address, with its
//     type (data-pagefind-filter) and breadcrumbs (src/components/SearchMeta.astro); one record per downloadable document
//     (named by its link text, with the page that lists it); one record per National Olympians Association of the directory.
//     Left out: redirect stubs, 404, noindex pages, pages whose canonical address is another page (a best practice that is also
//     in News, an old /actions/events/ copy), list pages (News and Best Practices page 2+, year pages);
//  2. the separate index of what the documents say (dist/pagefind-docs), from data/doc-text (npm run doc-text);
//  3. per language, in dist/ (English), dist/fr/, dist/es/: labels.json (page names and paths), words.json (the site's words,
//     most frequent first), suggest.json (phrases for suggestions and the word-pair chain), answers.json (ready answers built
//     from the site's own text: the contact details of Contact Us, the dates of the Grants page).
import * as pagefind from 'pagefind';
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fold, htmlText, wordsOf } from '../src/search/text.js';

const BASE = '/woa';
const LANGS = ['en', 'fr', 'es'];
const PFX = { en: '', fr: '/fr', es: '/es' };
const SITE = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
const DOC_EXT = /\.(pdf|docx?|xlsx?|pptx?|zip)$/i;
const SKIP_DIRS = /^(pagefind|pagefind-docs|_astro|_img|library|images|backgrounds|covers|flags-real|flags-v2|newsimages2|bestpracticefiles|newsletter|yt|crm|cocktail-party)$/;
const t0 = Date.now();

// ---- the pages ----
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) { if (!(d === 'dist' && SKIP_DIRS.test(f))) walk(p); } else if (f === 'index.html') files.push(p); } };
walk('dist');
const pathOf = (f) => '/' + f.slice('dist/'.length, -'index.html'.length);
const LIST = /^\/((fr|es)\/)?(news|best-practices)\/(page|year)\//;
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const why = {};
const skip = (r) => { why[r] = (why[r] || 0) + 1; return null; };
const pages = []; // { path, lang, kind, title, crumbs, main, html }
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const path = pathOf(f);
  const r = (() => {
    if (/http-equiv="refresh"/i.test(html)) return skip('redirect');
    const mainTag = (html.match(/<main\b[^>]*>/) || [''])[0];
    if (!/data-pagefind-body/.test(mainTag)) return skip('not searchable (404, lists, search page)');
    // the review build marks every page noindex (data-review-build): that one is not a reason to leave a page out
    if (/<meta name="robots" content="noindex"/.test(html)) return skip('noindex');
    if (LIST.test(path)) return skip('list page');
    const can = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    if (can) { try { const cp = decodeURI(new URL(can).pathname); if (cp !== decodeURI(BASE + path)) return skip('canonical elsewhere'); } catch { /* keep */ } }
    const lang = (html.match(/<html lang="(\w+)"/) || [])[1] || 'en';
    const type = attr(mainTag, 'data-pagefind-meta')?.replace(/^type:/, '') || 'Page';
    const main = (html.match(/<main\b[\s\S]*?<\/main>/) || [''])[0];
    const title = htmlText((main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || ['', ''])[1]) || htmlText((html.match(/<title>([\s\S]*?)<\/title>/) || ['', ''])[1]).replace(/\s\|.*$/, '');
    const crumbs = htmlText((main.match(/data-pagefind-meta="crumbs">([^<]*)</) || ['', ''])[1]);
    return { path, lang, kind: type === 'News' ? 'news' : type === 'Best Practice' ? 'practice' : 'page', title, crumbs, main, html };
  })();
  if (r) pages.push(r);
}
console.log(`pages: ${files.length} files, ${pages.length} to index; left out: ${Object.entries(why).map(([k, v]) => `${k} ${v}`).join(', ')}`);

const { index } = await pagefind.createIndex({});
for (const p of pages) await index.addHTMLFile({ url: p.path, content: p.html });

// ---- documents: one record per file and language, named by its link text, with the page that lists it ----
const GENERIC = /^(here|click here|download|read more|more|pdf|link|ici|cliquez ici|télécharger|telecharger|lire la suite|aquí|aqui|haga clic aquí|descargar|leer más|\d+)$/i;
const fileName = (u) => { const b = u.split('/').pop().replace(/\.[a-z0-9]+$/i, ''); let s = b; try { s = decodeURIComponent(b); } catch { /* as is */ } return s.replace(/[_+]+/g, ' ').replace(/\s+/g, ' ').trim(); };
const docs = Object.fromEntries(LANGS.map((l) => [l, new Map()])); // lang → fileUrl → { names: [[name, score]], from, fromPath, fromKind }
for (const p of pages) {
  const D = docs[p.lang] || docs.en;
  for (const m of p.main.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const href = attr(' ' + m[1], 'href'); if (!href || !href.startsWith(BASE + '/')) continue;
    let u; try { u = decodeURI(href.slice(BASE.length).split(/[?#]/)[0]); } catch { continue; }
    if (!DOC_EXT.test(u) || !existsSync(join('dist', u))) continue;
    const name = htmlText(m[2].replace(/<span class="vb-doc-type"[^>]*>[\s\S]*?<\/span>/g, '')).replace(/\s*\((pdf|docx?|xlsx?|pptx?|zip)[^)]*\)\s*$/i, '').trim();
    const good = name && !GENERIC.test(name) && !/^https?:|\.(pdf|docx?)$/i.test(name) && name.length <= 160;
    const e = D.get(u) || { names: [], from: '', fromPath: '', fromKind: '' };
    if (good) e.names.push([name, p.kind === 'page' ? 2 : 1]);
    // listed on: a page beats a news item
    if (!e.from || (e.fromKind !== 'page' && p.kind === 'page')) { e.from = p.title; e.fromPath = p.path; e.fromKind = p.kind; }
    D.set(u, e);
  }
}
const docName = (e, u) => (e?.names.sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)[0]?.[0]) || fileName(u);
const extOf = (u) => (u.match(/\.([a-z0-9]+)$/i) || [])[1].toLowerCase();
let docRecords = 0;
for (const lang of LANGS) for (const [u, e] of docs[lang]) {
  const name = docName(e, u);
  await index.addCustomRecord({ url: `${u}#${lang}`, content: `${name}. ${fileName(u).replace(/-+/g, ' ')}. ${e.from}`, language: lang, meta: { title: name, kind: 'document', fileUrl: u, ext: extOf(u), from: e.from, fromPath: e.fromPath }, filters: { type: ['document'] } });
  docRecords++;
}

// ---- the NOA directory: one record per association, linking to its entry (#noa-xx opens it) ----
let noaRecords = 0;
const navLabel = (href, en, lang) => (lang === 'en' ? en : SITE.navLabel[lang]?.[href] ?? en);
for (const lang of LANGS) {
  const f = `src/data/noas${lang === 'en' ? '' : '.' + lang}.json`;
  if (!existsSync(f)) continue;
  const dirPage = pages.find((p) => p.path === `${PFX[lang]}/noas/noa-directory/`);
  if (!dirPage) continue;
  const crumbs = `${navLabel('/noas/', 'NOAs', lang)}|${PFX[lang]}/noas/;${dirPage.title.replace(/[|;]/g, ' ')}|${PFX[lang]}/noas/noa-directory/`;
  for (const n of JSON.parse(readFileSync(f, 'utf8'))) {
    const people = n.fields.filter((x) => /^(President|Chairperson|Président|Presidente)/i.test(x.label)).flatMap((x) => x.value).join(' ');
    // the directory's own words go along, so «Monaco olympians» or «olympiens du Japon» find the entry whatever its name
    await index.addCustomRecord({ url: `${PFX[lang]}/noas/noa-directory/#noa-${n.code.toLowerCase()}`, content: `${n.country}. ${n.name}. ${people}. ${navLabel('/olympians/', 'Olympians', lang)}. ${dirPage.title}`, language: lang, meta: { title: n.country, name: n.name, kind: 'noa', crumbs }, filters: { type: ['noa'] } });
    noaRecords++;
  }
}
await index.writeFiles({ outputPath: 'dist/pagefind' });
console.log(`index: ${pages.length} pages, ${docRecords} document records, ${noaRecords} NOA records`);

// ---- the text of the documents (data/doc-text), a separate index ----
{
  const dir = 'data/doc-text';
  const { index: di } = await pagefind.createIndex({});
  // the language a page of a document is written in, from its most common short words
  const SW = { en: /\b(the|and|of|to|for|with|is|are|this|that)\b/g, fr: /\b(le|la|les|des|et|du|pour|une|est|dans)\b/g, es: /\b(el|los|las|del|y|para|una|es|con|por)\b/g };
  const langOf = (t) => { const s = fold(t); let best = 'en', top = -1; for (const [l, re] of Object.entries(SW)) { const n = (s.match(re) || []).length; if (n > top) { top = n; best = l; } } return best; };
  let filesN = 0, pagesN = 0;
  for (const f of existsSync(dir) ? readdirSync(dir).filter((x) => x.endsWith('.json')) : []) {
    const t = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    if (!existsSync(join('dist', t.url))) continue;
    let any = false;
    for (const [i, text] of t.pages.entries()) {
      if (!text || text.length < 40) continue;
      const tl = langOf(text);
      // one copy per page language: Pagefind loads the text module of the page's language, so each language gets its own
      for (const lang of LANGS) {
        const e = docs[lang].get(t.url) || docs.en.get(t.url);
        await di.addCustomRecord({ url: `${t.url}#page=${i + 1}&l=${lang}`, content: text.slice(0, 20000), language: lang, filters: { lang: [tl] }, meta: { title: docName(e, t.url), fileUrl: t.url, ext: t.ext, page: String(i + 1), from: e?.from || '', fromPath: e?.fromPath || '' } });
      }
      pagesN++; any = true;
    }
    if (any) filesN++;
  }
  await di.writeFiles({ outputPath: 'dist/pagefind-docs' });
  console.log(`document text index: ${filesN} files, ${pagesN} pages`);
}
await pagefind.close();

// ---- data files per language ----
const ORG = new Set(LANGS.map((l) => fold(SITE.ui[l].org)));
const pagesJson = (lang) => { const f = `src/data/pages${lang === 'en' ? '' : '.' + lang}.json`; return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : []; };
for (const lang of LANGS) {
  const mine = pages.filter((p) => p.lang === lang);
  const byPath = new Map(mine.map((p) => [p.path, p]));
  // one page per name: the menu's page, else the shortest address («OLY House» is also the title of two old event pages)
  const labels = [], seenLabel = new Map();
  const addLabel = (l, p, c = '') => {
    l = l.replace(/\s+/g, ' ').trim(); const k = fold(l);
    if (!l || l.length > 90 || ORG.has(k) || p === PFX[lang] + '/') return;
    const had = seenLabel.get(k);
    if (had) { if (had.fromNav || had.p.length <= p.length) return; labels.splice(labels.indexOf(had), 1); }
    const row = c ? { l, p, c } : { l, p };
    seenLabel.set(k, row); labels.push(row);
  };
  // the menu: section names and their pages, as labelled in this language
  for (const n of SITE.nav) {
    const top = navLabel(n.href, n.label, lang), tp = PFX[lang] + n.href;
    addLabel(top, tp);
    for (const c of n.children || []) addLabel(navLabel(c.href, c.label, lang), PFX[lang] + c.href, byPath.get(PFX[lang] + c.href)?.crumbs || `${top}|${tp}`);
  }
  for (const row of labels) Object.defineProperty(row, 'fromNav', { value: true, enumerable: false });
  // every indexed page by its heading
  for (const p of mine) if (p.kind === 'page') addLabel(p.title, p.path, p.crumbs);
  // a section name of the original site («World Olympians Forum 2023») names its first page
  const secFirst = new Map();
  for (const p of pagesJson(lang)) { if (!p.section || !byPath.has(p.path)) continue; const k = fold(p.section); if (!secFirst.has(k) || p.path.length < secFirst.get(k).path.length) secFirst.set(k, p); }
  // (a one-word section name such as «NOA» or a trail such as «WOA | About» is not a page name)
  for (const [k, p] of secFirst) if (!labels.some((x) => fold(x.l) === k) && !/\|/.test(p.section) && p.section.trim().split(/\s+/).length >= 2) addLabel(p.section, p.path, byPath.get(p.path)?.crumbs);
  // document names
  const docNames = [...docs[lang]].map(([u, e]) => docName(e, u));

  // suggestions: page names, headings of pages (not news; a heading used on many pages is navigation), document names
  const phrases = new Map();
  const add = (t, w) => {
    t = t.replace(/\s*\(.*?\)\s*$/, '').replace(/[.:;,!?]+$/, '').replace(/\s+/g, ' ').trim();
    if (t.length < 3 || t.length > 70 || /^\d+$/.test(t)) return;
    const k = fold(t); const had = phrases.get(k);
    if (!had || had[1] < w) phrases.set(k, [had?.[0] || t, Math.max(w, had?.[1] || 0)]);
  };
  for (const n of labels) add(n.l, 5);
  const heads = new Map();
  for (const p of mine) if (p.kind === 'page') for (const m of p.main.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/g)) { const t = htmlText(m[1]); heads.set(t, (heads.get(t) || 0) + 1); }
  for (const [t, n] of heads) if (n <= 4) add(t, 3);
  for (const t of docNames) if (/^\p{Lu}/u.test(t) && t.split(' ').length >= 2) add(t, 2);
  for (const p of mine) if (p.kind !== 'page' && p.title.split(' ').length <= 9) add(p.title, 1);
  const list = [...phrases.values()].sort((a, b) => b[1] - a[1]);
  const next = {};
  for (const [t, w] of list) { const ws = wordsOf(t); for (let i = 0; i + 1 < ws.length; i++) { if (ws[i].length < 3 || ws[i + 1].length < 3) continue; const m = (next[ws[i]] ||= {}); m[ws[i + 1]] = (m[ws[i + 1]] || 0) + w; } }
  const chain = Object.fromEntries(Object.entries(next).map(([a, m]) => [a, Object.entries(m).sort((x, y) => y[1] - x[1]).slice(0, 4).map(([b]) => b)]));

  // the site's words, most frequent first (accents kept: «inscripción»), for correcting a mistyped word
  const freq = new Map();
  const count = (s, k = 1) => { for (const w of s.toLowerCase().split(/[^\p{L}'’-]+/u)) { const x = w.replace(/^['’-]+|['’-]+$/g, '').replace(/’/g, "'"); if (x.length >= 4 && x.length <= 24 && !/^-|--/.test(x)) freq.set(x, (freq.get(x) || 0) + k); } };
  for (const p of mine) { count(htmlText(p.main)); count(p.title, 3); }
  for (const n of labels) count(n.l, 5);
  for (const t of docNames) count(t, 2);
  const words = [...freq].filter(([w, n]) => n >= 2 || labels.some((l) => fold(l.l).includes(fold(w)))).sort((a, b) => b[1] - a[1]).map(([w]) => w);

  // ready answers, only from the site's own text
  const answers = [];
  const contact = byPath.get(`${PFX[lang]}/woa/contact-us/`);
  if (contact) {
    const items = [...contact.main.matchAll(/<a class="c-card" href="([^"]+)"[^>]*>[\s\S]*?<use href="#i-([\w-]+)"[\s\S]*?<span class="c-label"[^>]*>([\s\S]*?)<\/span><span class="c-val"[^>]*>([\s\S]*?)<\/span>/g)]
      .map((m) => { let u = m[1].replace(/&amp;/g, '&'); if (u.startsWith(BASE + '/')) u = u.slice(BASE.length); return { t: htmlText(m[4]), sub: htmlText(m[3]), u, icon: m[2] }; });
    const RE = { en: '\\b(contacts?|contact us|phone|telephone|address|reach|write to|get in touch|facebook|linkedin|twitter|social media|info@)', fr: '\\b(contacts?|contactez|nous contacter|telephone|adresse|coordonnees|joindre|ecrire|facebook|linkedin|twitter|reseaux sociaux|info@)', es: '\\b(contactos?|contactenos|contactar|telefono|direccion|escribir|facebook|linkedin|twitter|redes sociales|info@)' };
    if (items.length) answers.push({ id: 'contacts', re: RE[lang], title: contact.title, href: contact.path, items });
  }
  const grants = byPath.get(`${PFX[lang]}/noas/grants/`);
  const grantsSrc = pagesJson(lang).find((p) => p.path === `${PFX[lang]}/noas/grants/`);
  if (grants && grantsSrc) {
    // a heading followed by a table of two columns whose first column holds a year: the dates of the grants programme
    for (const m of String(grantsSrc.body).matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<table\b[^>]*>([\s\S]*?)<\/table>/g)) {
      const rows = [...m[2].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((c) => htmlText(c[1])));
      if (rows.length && rows.every((r) => r.length === 2 && /\b20\d\d\b/.test(r[0]) && r[1])) {
        const RE = { en: '\\b(grants?|funding|fund|deadlines?|important dates|apply|applications?)\\b', fr: '\\b(subventions?|financements?|date limite|dates importantes|demande|grants?)\\b', es: '\\b(subvencion|subvenciones|subsidios?|becas?|fechas?|plazos?|solicitud|grants?|financiacion)\\b' };
        answers.push({ id: 'grants', re: RE[lang], title: `${grants.title} · ${htmlText(m[1])}`, href: grants.path, items: rows.map(([d, t]) => ({ t, sub: d, icon: 'calendar' })) });
        break;
      }
    }
  }
  const out = `dist${PFX[lang]}`;
  writeFileSync(`${out}/labels.json`, JSON.stringify(labels));
  writeFileSync(`${out}/words.json`, JSON.stringify(words));
  writeFileSync(`${out}/suggest.json`, JSON.stringify({ p: list, c: chain }));
  writeFileSync(`${out}/answers.json`, JSON.stringify({ answers }));
  console.log(`${lang}: ${labels.length} page names, ${list.length} phrases, ${Object.keys(chain).length} chain words, ${words.length} words, answers: ${answers.map((a) => `${a.id} (${a.items.length})`).join(', ') || 'none'}`);
}
console.log(`search built in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
