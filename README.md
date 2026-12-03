# World Olympians Association — redesign

Static redesign of [olympians.org](https://olympians.org) built with Astro and published on GitHub Pages.

- `scripts/crawl.mjs` — crawls the English site into `data/raw/` (not committed).
- `scripts/fetch-assets.mjs` — downloads images and documents into `public/`.
- `scripts/extract.mjs` — turns pages into clean JSON in `src/data/` (text kept verbatim).
- `scripts/check.mjs` — completeness check: every paragraph of the original must be on the new site.
- `scripts/shoot.mjs` — screenshots at 1440 / 834 / 390.
- `docs/` — research, audience analysis, user flows, Figma log.

```bash
npm ci
npm run build    # astro build + search index (scripts/build-search.mjs, last step)
npm run preview
```

## Site search

Ported from the Bolashak site search and adapted to English, French and Spanish.

- The window (`src/components/SearchDialog.astro`, `src/search/window.ts`) opens with the header button, Ctrl/Cmd+K and `/`; it loads on first open (`src/search/boot.ts`). The results page is `/search/?q=` (`src/pages/[...lang]/search/`, `src/search/page.ts`).
- `src/search/` — the engine (`engine.ts`) and its pure parts: accent folding and stemming (`text.js`), the French keyboard layout and edit distance (`normalize.js`), corrections (`correct.js`), ranking (`rank.js`), suggestions (`suggest.js`), synonyms and questions (`lexicon.js` + `src/data/search-lexicon.json`).
- `scripts/build-search.mjs` builds the Pagefind index from `dist/` (pages with their type and breadcrumbs, one record per document, one per NOA of the directory), the separate index of document text (`dist/pagefind-docs`) and, per language, `labels.json`, `words.json`, `suggest.json` and `answers.json`.
- Document text comes from `data/doc-text/` (kept in git). After adding or replacing PDFs in `public/library/`, run `npm run doc-text` and commit the result; the build only indexes it.
- Checks: `npm test` (unit tests); with `npx astro preview --port 4340` running, `node tests/search-eval/run.mjs page http://localhost:4340/woa` (P@1 and P@3 on `tests/search-eval/queries.json`) and `node tests/search-eval/ui.mjs http://localhost:4340/woa` (the window and the results page in a headless browser at 1440, 834 and 390).
- New interface texts are keys `search…` in `src/data/site.json`; when the CMS is connected, run its `import-site` once so they reach 09 · Interface texts.
