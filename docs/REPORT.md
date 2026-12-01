# olympians.org redesign — overnight report, 14.11.2026

**Site:** https://stellasdeutsch-dev.github.io/woa/
**Figma:** https://www.figma.com/design/kx3ZwhUEKX24AXTrU0qMH1
**Code:** https://github.com/stellasdeutsch-dev/woa

## What was done

| Stage | Where |
|---|---|
| Audience analysis (6 groups, tasks) | `docs/01-audience-and-flows.md`, Figma → User Flow → Audiences |
| Comparison with 9 Olympic organisation sites | `docs/research/olympic-sites-benchmark.md` |
| User flows (8 scenarios based on the real navigation) | `docs/01-audience-and-flows.md`, Figma → User Flow → User flows |
| Prototype | Figma → Screens: 1470 click transitions, starting from Home 1440 / 834 / 390 (Present) |
| Wireframes | Figma → Wireframes: grey copies of all frames |
| Design system | Figma → Design System: variables named as in CSS, 14 text styles, 52 icon components, 9 component sets with variants |
| Screens 1440 / 834 / 390 | Figma → Screens: 21 pages × 3 widths, all editable (text, vectors, photos as fills) |
| Working site | Astro, 932 pages, Pagefind search, GitHub Pages (deployed through Actions on every push) |
| Copy of the old site | Figma → "Current site": 7 pages × 3 widths |

### Content
- The whole English site was collected: 70 pages, 685 news stories, 91 Best Practices, 114 NOA associations with contacts and the number of Olympians with OLY, 10 Executive Committee members with biographies, 170 photos of WOF participants.
- Texts are verbatim. Our own words appear only in interface elements (Search, Menu, Close, Home, All, List, Map, No results, Skip to content).
- Old addresses still work: duplicate pages and addresses with `?tab=`, `?year=` lead to the new addresses.

### New compared with the old site
- Home page as a landing page: lead story → figures from About → Olympians → NOAs → News → OLY House → Best Practices.
- NOA Directory: on the old site it is empty in the browser (the data was loaded by a script). Now all 114 associations are visible: search, letters, map/list, cards with contacts.
- Grants: amounts, four steps with dates, criteria. Health: study figures as an infographic. About: mission, vision, goals, values with icons. History: timeline. Leadership: photos and biographies in a window.
- Search across all 932 pages (icon in the header or the "/" key). The index lives on the site itself; queries go nowhere else.
- Every news story has a date. News and Best Practices can be filtered by year.
- Tables turn into cards on phones. Videos load only on click, from youtube-nocookie.com.

## Checks (all green)
- Completeness: of the 14 798 text blocks on the old site, all but one were found on the new one. The missing one is the "e-WOF" tab label, which a tag splits on the original; the tab itself is there. Script: `node scripts/check.mjs`.
- Internal links: 78 822 links checked. 11 are broken, and all of them lead to pages that do not exist on the original either (it also shows "Page not found"). On the new site they open its own 404 page. Script: `node scripts/links.mjs`.
- Smoke test: 100 pages × 390 / 834 / 1440, locally and on the published site. Zero problems: no horizontal scroll, console errors or broken images, one h1 on every page. Script: `node scripts/smoke.mjs <url>`.
- By hand in the browser: search, mobile menu, directory filters, map, Olympians for Life tabs.

## Not done, needs a decision
1. **French and Spanish versions.** olympians.org has them; here there is only English. Following the rule "ask first which languages are needed", I did not build them. The architecture is ready; your decision is needed.
2. **Forms** (Register for OLY, Olympian.org Email, Contact Us, Best Practice) do not collect data on this copy. The submit button leads to the same form on olympians.org.
3. **Font.** The official Verlag (Hoefler&Co) is licensed only for the organisation's domain, so the site and Figma use Montserrat. The copy of the old site in Figma uses Jost: it is closer to Verlag in width.
4. **Language switcher on the OLY page** (OLY text in 10 languages) was removed: those versions of the page are not here.
5. **5 files are broken on olympians.org itself** (the server returns an error page instead): the photo of Rosa Rakotozafy, two images from old news stories (832, 841), "NOA start-up guide" (PDF) and the 2015 WOA constitution (PDF). On the new site a neat placeholder replaces the photo. The source files are needed from WOA.
6. **What to add once WOA provides the text** (I did not write it in my own words): a "who can get OLY" block on the OLY page, a separate page for each NOA, the status of grant applications, topic tags on news stories, a media page. Details in `docs/01-audience-and-flows.md`, section 5.

## How to update
- Content: `node scripts/crawl.mjs && node scripts/crawl-missing.mjs && node scripts/fetch-assets.mjs && node scripts/extract.mjs`.
- Build: `npm run build`. Publish: `git push` (Actions builds and deploys it).
- Figma: `scripts/figma/export.mjs` → `upload_assets` → `scripts/figma/fix-text.js`. Node ids in `docs/figma-log.md`.

## Addendum 14.11.2026, day: visuals instead of plain text
- Examples from other sites (IOC, Atlassian, GOV.UK, Apple, Stripe) and "before / after" samples — Figma → "Visuals for text pages".
- Olympism, NOA Guide → Member Engagement and the President's message were made into separate landing pages.
- All other text pages are rebuilt automatically (`src/lib/visual.ts`): numbered sections → steps on a line, subsections → panels with an icon that fits the meaning, document lists → cards with the file type, lists → rows with a check mark, quotes and interviews → cards, FAQ questions → expandable blocks, amounts → highlighted, all-caps headings → normal case. Documents sit as cards above the text, text runs full width. At the bottom there is a link to the next tab of the section.
- Icons got their own style: a line plus a gold disc (interface icons without the disc). The Design System in Figma was updated, 25 icons added.
- Texts were not changed: the completeness check found only the "1." numbers moved into the step circles and colons removed from card headings.

## Addendum 14.11.2026, day: fixes from the audit
- Contrast: grey text #808285 → #6b6d70 (5.3:1). Focus ring is black, gold on dark backgrounds.
- Touch targets on phones are 44 px (footer, breadcrumbs, tabs, filters). Headings go in order h1 → h2 (the old look is kept with a class).
- Larger typography: headings up to 80 / 64 / 56 px, section spacing up to 160 px, article text 19 px. Text styles in Figma updated, "Body / Article" added.
- Images: the build makes 480 and 960 px copies (WebP) and `srcset`; the news page went from 2.15 MB → 0.77 MB, home page 0.61 MB. Logo 144 px instead of 622×724. One variable Montserrat file with preloading.
- Home page: two figures on their own screen, large and with a counter; 3 news stories instead of 6.
- NOA Directory: compact rows by letter, contacts expand; on phones the page is almost half as long.
- NOA Guide chapter panels run in two columns without empty grey areas, each with its own icon that fits the meaning. OLY House tiles also get icons that fit the meaning.
- Motion: blocks fade in on scroll, figures count up, the hero photo slowly settles, the steps line draws itself, expandable blocks and windows open smoothly, pages change with a soft transition (the header with the logo stays still). Everything is off with "reduce motion", and hover shifts are off too. Section tabs stick under the header on wide screens.
- No voice-over (client's decision).
- Discrepancy to check with WOA: "108 NOAs" in the texts and 114 associations in the directory.

## Addendum 14.11.2026, evening: new structure
- Menu with four sections: **WOA · Olympians · NOAs · News** (there were seven items). OLY House and SkillsBuild moved to Olympians, Best Practices to NOAs. Item labels as on olympians.org.
- Hovering a section opens a wide panel: the section photo, one sentence from the site and all its pages with icons.
- New section pages `/woa/`, `/olympians/`, `/noas/`: a full-height first screen with the section name in large type, then "photo + text" scenes, figures, leadership portraits, flags of all NOAs, NOA Guide chapters, grant amounts. Every sentence is verbatim from the site's pages.
- The home page is built as a story: one sentence filling the screen, two figures, the mission (words appear on scroll), three large doors into the sections, an OLY scene, the lead story in large type plus three more, OLY House.
- First screens of all pages are taller, headings larger (up to 88 px). Photos reveal and drift slightly on scroll. All motion is off with "reduce motion".
- The map in the NOA Directory was removed.
- French and Spanish versions are on hold. Text collection is ready: `scripts/crawl-lang.mjs`, `scripts/crawl-lang-news.mjs`, `LANG_SITE=fr node scripts/extract.mjs`. On the original almost all pages are translated; news and Best Practices there are separate articles with their own addresses.


## Addendum 14.11.2026, late evening
- Flags in the NOA directory and on the NOAs page are real, in their own proportions (Switzerland square, Nepal a pennant, the United Kingdom 2:1), without rounding or cropping. Source: flagcdn.com (public domain). Chinese Taipei uses the flag it competes under in the Olympic movement.
- The gold disc behind icons was removed across the site and in Figma.
- NOA Guide chapters: the number sits as a small badge on the icon.
- Scroll thumb (wide screen, mouse): a gold "OLY" disc on a thin line, draggable with the mouse; on fast scrolling it stretches into a capsule and springs back, a ring shows the part already read, dots on the line mark the page sections, a percentage shows on hover. On phones the system one is used. Off with "reduce motion".
- Slow internet: while a photo loads, its main colour fills its place, then it fades in smoothly; with data saver or a 2G/3G connection, 480 px photo copies and no animations; lower page blocks render as you scroll.
- French (`/fr/`) and Spanish (`/es/`) versions: texts from olympians.org in each language (almost all pages, 658 and 656 news stories, 84 Best Practices each), menu labels as on the original, a language switcher in the header and in the phone menu. For articles without a translation the switcher leads to the news list; English-only pages (Milano Cortina 2026) lead to the home page of that language.


## Addendum 14.11.2026: techniques from the review of 25 sites
Design only, not a single new word: every label was already on the site.
- Home page: on the first screen a strip of the three latest news stories (photo, date, headline), as on World Athletics; the large news block further down was removed so as not to overload the home page. Action tiles, as on Patagonia: Register for OLY, NOA Directory, Grants, "To submit a best practice, click here".
- NOAs: key dates from the "Important Dates" table on the grants page as large cards (LA28).
- Olympians: Olympian.org Email, Olympians for Life and SkillsBuild as benefit cards with a photo and the first sentence of the page (Athlete365).
- Documents: PDF cards show a cover of the first page (Australian Olympic Committee); the strategic plan and constitution on About are cards too.
- WOA: in the large sentence the second part is grey (Stripe, Linear).
- Not done because new text is needed: Olympian quotes, a filter by continent, "Most opened", an "Add to calendar" button.

## Addendum 14.11.2026, night: swipe to close windows
- The mobile menu closes with a swipe to the right, search and leadership cards with a swipe down (touch only; the close button and Esc work as before). Code: `src/lib/swipe.ts`.
- The window follows the finger 1:1, closes at 40% of the way or with a fast swipe (the velocity carries over), otherwise returns; a closing window can be caught and brought back. The backdrop fades with distance.
- If the window content is scrolled down, pulling down scrolls instead of closing.
- Windows appear along the same axis they leave by. With "reduce motion" windows open and close without animation; dragging with a finger still works.
- Tested with touch (Playwright, CDP touch) at 390 and 834: short drag, long drag, fast swipe, catching mid-flight, reopening, scrolled window; smoke EN/FR — 0 problems.

## Addendum 15.11.2026: finishing the FR and ES translation
I compared the texts of the French and Spanish pages with the English ones and with the original olympians.org in the same language. What was in English and was fixed:
- NOA directory and the flag tile on the NOAs page: country names (77 in French, 74 in Spanish) are now as on the original ("Algérie", "États-Unis d'Amérique", "Argelia", "Estados Unidos de América"). Sorted by the language's alphabet, "États-Unis" sits under the letter E, search finds a country without accents too ("etats").
- Home page, OLY House block: the heading and the line under it are taken from the first tile of the OLY House page in each language ("Bienvenue à OLY House Milano Cortina 2026", "Bienvenido a la OLY House…"). The original's meta description has this sentence in English in every language, which is why it was shown before.
- Links to the NOA directory from the Grants and Contact Us pages and the cards on the "A message from the President" page (OLY House 2020) led to English pages; now they lead to the page in the same language; link labels as in the original's menu ("Annuaire des ANO", "Directorio ANAO").
- Interface labels for screen readers: the video button ("Lire la vidéo", "Reproducir el vídeo") and the letter group in the directory ("Lettres", "Letras").
- In the large line on dark blocks words no longer break ("Cortin-a").
Left in English because it is so on the original: the OLY House Milano Cortina 2026 page (English only), the GDPR form, the labels "Number of Olympians registered for OLY" and "President" in the directory, "Leave your Mark", "OLY Houses from past Olympic games".

## Addendum 15.11.2026: Strapi CMS
The whole site was moved into Strapi 5 (folder `cms/`, instructions in `cms/README.md`), modelled on ISTC Admin, with extensions.
- **Content:** 10 numbered types, as in ISTC: pages, news, Best Practices, NOAs, leadership, honorary members, redirects, menu, interface texts, site settings.
  - EN, FR, ES are linked as language versions of one document: 69 pages, 651/639 news stories and 81 Best Practices have a translation; translations that are not linked on the original stay separate entries.
  - Photos and documents (782 files) are in the media library, by folder.
- **The site takes its content from the CMS.** The script `scripts/cms-pull.mjs` exports published content into the same `src/data/*.json`.
  - Checked: the export matches the current site files, 20 files, zero differences.
  - An image uploaded to the CMS is downloaded into `public/cms-media/`. Markdown text is turned into HTML.
  - Menu, interface words, email and social links were moved out of the code into `src/data/site.json`; they are now edited in the CMS too.
- **Dashboard, 7 widgets:** content by language, what needs attention, review queue, notifications, site builds and backups, visitors, translation coverage.
- **Analytics:**
  - metrics compared with the previous period, chart, pages, sources, languages, devices, downloads, CSV, settings;
  - the counter on the site is turned on by the `CMS_URL` variable in GitHub; no cookies, respects Do Not Track.
- **Workflows:**
  - entry review status with a notification;
  - a "Rebuild site" button and an automatic rebuild after publishing (GitHub Actions, `repository_dispatch`);
  - nightly database backup;
  - preview of the page on the site straight from the entry card.
- **Admin look:** WOA logo and colours in light and dark themes, clear field labels, fields in the entry card ordered by importance. Strapi telemetry is off.
- **Checked:**
  - a heading edit in the CMS shows up in the export, replacing an image gives a new path, a review request reaches the widget and notifications;
  - test visits are counted, a bot is filtered out;
  - a backup is created, protected routes answer 401 without sign-in;
  - test edits and visits were deleted.
- **Not done:**
  - the Strapi Cloud project was not created: Cloud has only paid plans; your choice of plan and payment are needed. Steps in `cms/README.md`, section "Deploying to Strapi Cloud";
  - the WYSIWYG HTML editor (CKEditor) needs a licence key; for now the built-in editor with preview is used.

## Addendum 15.11.2026: extended analytics in the CMS
Analytics in WOA Admin (the Analytics item) grew from one page to seven tabs. Still no cookies or IP addresses.
- **Right now:** how many people are on the site in the last 5 minutes, views per minute over half an hour, which pages are open, a feed of recent actions. Refreshes every 30 seconds; the number is also in the "Visitors" widget on the dashboard.
- **Period:** today, 7, 30, 90 days, 12 months or custom dates. Everything is compared with the previous period of the same length; on the chart the previous period is dashed.
- **Filters:** clicking a country, source, language, device, browser, system, screen size, campaign or page keeps only those visits in the reports. Filters show as chips above the tabs and are saved in the page address.
- **Overview:** 8 metrics (visitors, views, visits, share of new visitors, time, pages per visit, bounces, scroll depth), a daily chart, site sections, sources, countries, counters for downloads, outbound links, videos and search.
- **Pages:** a table of pages with search (views, visitors, time, scroll, entries, bounces, exits), "open on site" and "edit in CMS" buttons; entry and exit pages, transitions between pages.
- **Audience:** countries by browser time zone, new and returning visitors, a "day of week × hour" heat map in the visitor's local time, languages, devices, screen sizes, browsers, systems.
- **Sources:** referring sites and campaigns by UTM tags, with an example of a tagged link.
- **Engagement:** site search (what people search for and do not find), downloads, outbound sites and links, video views.
- **Site health:** addresses that returned 404, where visitors came from and whether there is a redirect, with an "Add redirect" button; load speed for real visitors (LCP, INP, CLS, 75th percentile) by device and the slowest pages.
- **Weekly summary** on Mondays in notifications: visitors, views, the most visited page, broken addresses. Can be turned off in settings.
- **CSV** exports all sections with filters applied.
- **On the site** the counter now also sends the time zone, screen width, local hour, UTM tags, previous page, scroll, load speed, clicks on outbound links and videos, search queries and 404s. The 404 page is marked with the `data-notfound` attribute.
- **Checked:** in the browser on the built site, a view with UTM, a search, an outbound link, a 404, time on page, scroll, LCP and CLS were recorded; all tabs were checked on 4 thousand test events; CSV export and the weekly summary work. Test events were deleted.

## Addendum 20.11.2026: long text in blocks
- **Rule:** if consecutive paragraphs run longer than 180 words, the first paragraphs (about 100 words) are visible and the rest opens with a "Read More" / "Show less" button. The text is not changed or removed.
- **Where:** site pages, text in the side column, all news stories and Best Practices. One shared step `foldLongRuns` in `src/lib/visual.ts`, the button and smooth expanding in `src/layouts/Base.astro` and `global.css`; no motion with "reduce motion".
- **Search is not affected:** hidden text uses `hidden="until-found"`, Ctrl+F in Chrome expands the block by itself, site search (Pagefind) indexes all the text.
- **Measurement:** `node scripts/text-walls.mjs dist` (pages) and `… dist articles` (articles) count visible "walls" of paragraphs. Before: 10 pages and 669 articles with a run longer than 180 words; after: 5 and 17. What remains are pages with their own layout (Joël Bouzou's letter, About) and articles whose first paragraph alone is longer than 180 words.
- **Checked:** build without errors; in the browser the button expands and collapses the text, the label changes, no horizontal scroll at 1440, 834 and 390.
- **CMS:** the label "Show Less" / "Afficher moins" / "Mostrar menos" was added to the CMS interface texts; `cms-pull --check` comparison: 21 files, 0 differences.

## Addendum 20.11.2026: new WOA Admin sections
Following ISTC, the admin now has 28 sections instead of 10, all numbered.
- **Content:**
  - 11 · Videos: 55 videos, titles from YouTube, a custom cover replaces the image on the site;
  - 12 · Documents: a library of 110 files in 5 categories, a new file replaces the old one on all pages;
  - 13 · FAQ: the World Olympians Forum FAQ page is assembled from questions;
  - 14 · Events, 15 · Grants, 16 · Partners: OLY House events, grants and partners with links to their pages.
- **Reference lists 70–73:** news categories, document categories, countries (114, linked to NOAs), event types.
- **Forms 91–93:** 11 site forms with their fields; submissions and subscribers. With the CMS connected, a form on the site sends the answer to the admin and shows "Thank you"; without it, it leads to olympians.org as before.
- **Control 97–99:** edit log, review log, entry versions. Each entry card has a History panel with a Restore button.
- **Checked:** an edit to an FAQ question reached the log and versions, rollback restored the text; a review status change reached the log; the Contact Us form on the built site sent a submission and showed "Thank you", the submission and notification appeared in the CMS; a bot and a non-existent form were filtered out; the CMS export matches the site files (21 files, 0 differences). Test entries were deleted.
- **Not done:** emails about submissions (SMTP needed); FR and ES FAQ questions are not linked to the English ones, because the original has 8 of them, not 11.

## Addendum 20.11.2026: design check with the web-design-reviewer skill
- **How it was checked:** `scripts/design-review.mjs` goes through all English pages (103, a sample of articles) at 1440, 834 and 390: horizontal scroll, elements past the screen edge, images without alt, small touch targets, all-caps headings, text contrast, console errors. `scripts/hover-check.mjs` hovers every link and button and compares styles. Plus screenshots of key pages on phone and tablet.
- **Clean:** no horizontal scroll, no elements overflowing the screen, no images without alt, no all-caps headings, no console errors.
- **Fixed:**
  - small text on photos in home page cards and on section first screens was hard to read on bright shots: the overlay is denser (0.64 and 0.62), flat, no gradient;
  - the "Updated on…" date in the dark NOA Guide panel: contrast 4.05 → 10;
  - no hover reaction on: the logo, footer column headings (an Astro style overrode it), email in the NOA directory (the underline colour now changes too), placeholder portraits in Leadership;
  - radio buttons in forms 13 px → 20/24 px, like checkboxes;
  - the "News" link in the home page strip: 44 px high for a finger; news thumbnails aligned to the top.
- **False positives, checked by eye:** white text on photos (the script cannot see the image under the text), a link card stretched over the whole card, footer links 44 px high.
- **Done later:** on the NOAs page, the country name under each flag (from the NOA directory); on phones the first 24 countries and a "NOA Directory" button to the full list, at 834 and 1440 all 114.

## Addendum 20.11.2026: tidy forms
All 11 site forms were made in the style of Apple's forms; the texts were not changed.
- Fields in a 640 px column instead of the full page width; a form in its own card (Contact Us, OLY) fills the card.
- Small labels above the fields; first and last name, email and phone sit in pairs on one row; fields 44 px high; dropdowns have their own arrow.
- Checkboxes are grouped into one compact group, the submit button is smaller; on phones everything is in one column.
- Done with one shared step `tidyForms` in `src/lib/site.ts` and shared styles, so it works on all forms: Olympian.org Email, Contact Us, OLY, Best Practices submissions, GDPR, OLY House and others.
- Checked in the browser at 1440, 834 and 390: no horizontal scroll. Figma: 9 frames replaced.
