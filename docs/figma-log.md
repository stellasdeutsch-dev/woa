# Figma: node log

File: https://www.figma.com/design/kx3ZwhUEKX24AXTrU0qMH1 (team shyngysnar's team)

## Pages
| Page | id |
|---|---|
| Screens | 0:1 |
| Visuals for text pages | 17:2 |
| User Flow | 3:2 |
| Wireframes | 3:3 |
| Design System | 3:4 |
| Current site | 3:5 |
| Archive | 3:6 |
| Case studies: 25 sites | 46:2 |
| Research: what to improve | 101:2 |

## Screens: sections and frames (1440 / 834 / 390)
| Site page | section | 1440 | 834 | 390 |
|---|---|---|---|---|
| Home | 4:819 | 83:698 | 83:353 | 83:2 |
| WOA (section) | 38:26076 | 83:1064 | 83:1433 | 83:1790 |
| Olympians (section) | 38:26077 | 83:2153 | 83:2398 | 83:2621 |
| NOAs (section) | 38:26078 | 87:1108 | 87:2 | 87:650 |
| About | 4:820 | 48:334 | 48:1539 | 48:1272 |
| History | 4:821 | 90:254 | 90:2 | 90:503 |
| Olympism | 4:822 | 83:4379 | 83:4836 | 83:5279 |
| Leadership | 4:823 | 38:4801 | 38:5186 | 38:4988 |
| Contact Us | 4:824 | 61:2 | 61:131 | 61:245 |
| OLY | 4:825 | 87:5494 | 87:5772 | 87:6039 |
| Olympian.org Email | 4:826 | 87:7149 | 87:7349 | 87:7535 |
| Health | 4:827 | 38:2638 | 38:3084 | 38:2851 |
| Olympians for Life | 4:828 | 38:18256 | 38:18616 | 38:18424 |
| WOF | 4:829 | 90:779 | 90:1401 | 90:2050 |
| NOA Guide | 4:830 | 91:668 | 91:348 | 91:2 |
| NOA Guide — Branding & Marketing | 91:7664 | 91:987 | 91:1258 | 91:1522 |
| NOA Guide — Project Delivery | 91:7665 | 91:1820 | 91:2236 | 91:2706 |
| NOA Guide — Leadership & Governance | 91:7666 | 91:3133 | 91:3630 | 91:4226 |
| NOA Guide — Finance Management | 91:7667 | 91:4773 | 91:5158 | 91:5560 |
| NOA Guide — Stakeholder Engagement | 91:7668 | 91:5956 | 91:6279 | 91:6604 |
| NOA Guide — Best Practices | 92:4399 | 92:1416 | 92:2806 | 92:2 |
| NOA Directory | 4:831 | 44:2 | 44:5438 | 44:1533 |
| Grants | 4:832 | 87:6309 | 87:6592 | 87:6860 |
| News | 4:833 | 38:17001 | 38:16756 | 38:16518 |
| News article | 4:834 | 38:15261 | 38:15743 | 38:15482 |
| OLY House | 4:835 | 38:15963 | 38:16208 | 38:16091 |
| Best Practices | 4:836 | 93:616 | 93:2 | 93:311 |
| SkillsBuild | 4:837 | 38:21314 | 38:21731 | 38:21512 |

| WOF Attendees | 14:1621 | 38:23023 | 38:23657 | 38:23341 |
| Home FR / NOAs FR | 44:14896 | 83:5779 · 87:1788 | 83:6167 · 87:2496 | 83:6529 · 87:3167 |
| Home ES / NOAs ES | 44:14911 | 83:9252 · 87:3639 | 83:8496 · 87:4348 | 83:8867 · 87:5014 |
| Search | 121:1850 | 121:1139 | 121:612 | 121:2 |
| Page not found | 14:1622 | 38:21069 | 38:21233 | 38:21158 |

Prototype: 1785 click links (menu, footer, breadcrumbs, buttons), start: Home 1440 / 834 / 390. Frames updated on the evening of 14.11.2026 for the new structure: a four-section menu, the home page as a story, section pages WOA / Olympians / NOAs.

Older frame versions are in "Archive": sections "Screens v1", "Screens v2" (29:2834), "Screens v3" (33:23888) and "Screens v4" (39:2768) "Screens v5" (44:14895) and "Screens v6" (48:14287), all from 14.11.2026. "Screens v7" (56:140) from 20.11.2026: the previous Olympian.org Email. "Screens v8" (59:1909) from 20.11.2026: the previous Home, WOA, Olympians, NOAs.

## How to update
1. `npm run build && npx astro preview`
2. `node scripts/figma/export.mjs http://localhost:4321/woa <out> "Home=/" ...` — one SVG per width.
3. `upload_assets` → POST SVG → `scripts/figma/fix-text.js` with the new frame ids → `scripts/figma/swap-screens.js` (puts the frame in place of the old one, moves prototype links by matching text, the old frame goes to "Archive").
Frames are built from SVG: layers have SCALE constraints, so resize a frame only with `resizeWithoutConstraints`.

## User Flow (3:2)
- Audiences — section 11:2
- User flows — section 11:148

## Wireframes (3:3)
Grey copies of all Screens frames in the same layout (sections with the same names). Photos replaced with grey "Image placeholder" boxes.

## Design System (3:4)
- Variable collection "WOA tokens" (VariableCollectionId:7:2): c-black, c-ink, c-gold, c-white, c-grey-50…700, c-error, c-overlay, sp-1…sp-10, gutter, container, header-h, radius, radius-lg — names and values as in `src/styles/global.css`.
- Text styles: Display, H1–H4, Lead, Body, Body / Bold, Small, Small / SemiBold, Caption, Stat number, Nav, Button (Montserrat, sizes measured at 1440).
- Effect "Card hover".
- Sections: Colors 8:2, Typography 8:56, Icons 8:100 (52 "Icon / …" components), Components 9:2.
- Components: Button 9:57 (Primary/Outline/Gold × Default/Hover), Pill / Tab 9:64, Search field 9:65, Form field 9:79, Document row 9:94, Topic card 9:111, News card 9:132, Table row 9:150 (Desktop/Phone), Stat 9:151.

## Current site (3:5)
Copy of olympians.org (7 pages × 3 widths): Home 12:5030, About 12:5031, OLY 12:5032, NOA Directory 12:5033, Grants 12:5034, News 12:5035, News article 12:5036. The Verlag font is replaced with Jost (Verlag is not available in Figma); the colour tints of the home page tiles are not carried over.

## Archive (3:6)
"Screens v1 — 14.11.2026" and "Current site v1 — 14.11.2026" — first versions, replaced by corrected ones.

## Visuals for text pages (17:2), 14.11.2026
Examples from other sites and three text pages before and after. The text is word for word; only the presentation changed.
| Section | id | Before | After 1440 | After 390 |
|---|---|---|---|---|
| Examples from other sites (IOC, Atlassian, GOV.UK, Apple, Stripe) | 20:2 | | | |
| Olympism | 20:20 | 33:17188 | 33:18167 | 33:17656 |
| NOA Guide — Member Engagement | 20:26 | ? | ? | ? |
| OLY House 2020 — A message from the President | 20:32 | ? | ? | ? |

Code: `src/pages/woa/olympism/`, `src/pages/noas/noa-guide/member-engagement/`, `src/pages/oly-house/a-message-from-president-joel-bouzou/2020/`, `.vb-*` blocks in `src/styles/global.css`.

## Icons: site style
Meaning icons: 1.75 stroke plus a gold circle (r 7.5, centre 15/15, #b6a67f, 55%) under the drawing. Utility icons (arrows, close, menu, search, contacts, social, quote) have no circle. Design System → Icons (8:100): an Accent layer added to 29 existing icons, 25 new ones added (quote, tip, design, channel, message, frequency, social, newsletter, website, target, heart, chat, gift, pen, clock, bell, equal, leaf, humanism, alliance, columns, torch, snow, letter, email).


## 14.11.2026, evening: flags, icons, scroll bar, languages
- Gold circles behind icons removed: Screens (618 layers), Design System (53 components, instances updated), "Visuals for text pages" (101).
- NOAs and NOA Directory replaced with frames that have real flags and chapter numbers on icons; the old ones are in "Archive" → "Screens v5".
- Sections "Français" (44:14896) and "Español" (44:14911): home page and NOAs at three widths.
- Design System → Components: "Scroll bar" set (45:77) — Rest / Moving / Hover.

## Case studies: 25 sites (46:2), 14.11.2026
Report 46:3: a "12 techniques" summary (what the site already has, what I suggest) and 25 cards: two screenshots (first screen and a section below, 1440), three techniques, a "For WOA" takeaway. Groups: Olympic movement (AOC, IPC, World Athletics, Team USA, Team GB, LA28, World Rugby, World Aquatics, Athlete365), member networks (Rotary, Nobel Prize, UNICEF, MSF, UNESCO, Rhodes Trust), storytelling (Apple, Nike, Patagonia, Red Bull, charity: water), clean interface (Stripe, Linear, GOV.UK, Airbnb.org, WWF). olympics.com and ifrc.org blocked the automated browser and were replaced. Cookie banners were removed from the page before the screenshot; nothing was accepted.

## 14.11.2026, evening: techniques from the site review (no new text)
27 frames replaced (Home, WOA, Olympians, NOAs, About; Home and NOAs in FR/ES): a latest-news strip on the home page first screen, action tiles, key grant dates on NOAs, benefit cards on Olympians, PDF covers on documents, a two-colour phrase on WOA. Old ones are in "Archive" → "Screens v6".

## 14.11.2026, night: swipe to close
Touch behaviour only, static frames do not change: the menu, search and Leadership cards close with a swipe (menu to the right, windows down), the overlay fades along with the movement. Windows now appear with a shift along the same axis (menu from the right, windows from below); the final look is the same.

## 15.11.2026: FR and ES translation completed
- Home FR and Home ES (1440, 834, 390): in the OLY House block the English lines are replaced with the original text in the frame's language ("Bienvenue à OLY House Milano Cortina 2026" / "la destination pour tous les Olympiens et de leurs invités pendant les Jeux"; "Bienvenido a la OLY House Milano Cortina 2026" / "el lugar para todos los Atletas Olímpicos y sus invitados durante los Juegos"). At 1440 and 834 the heading is on one line and centred, at 390 on two lines, as on the site.
- The file has no NOA directory frames in FR/ES; country names there change only on the site.

## 15.11.2026, night: Strapi CMS
- Site frames unchanged: the CMS changes where the site gets its text, not how it looks. The admin panel is described in `cms/README.md`.

## 15.11.2026: extended analytics in the CMS
- Site frames unchanged: the site only gained data collection, the pages look the same. The new analytics screens are in the CMS panel, described in `docs/REPORT.md` and `cms/README.md`.

## 20.11.2026: long text behind a "Read More" button
- Olympian.org Email (1440, 834, 390) replaced: in the grey help block, a "Read More" button after the first paragraph; the rest of the text opens on click. Prototype links moved, 72 links from other frames redirected to the new frames. Old frames are in "Archive" → "Screens v7".
- Other frames unchanged: the rule applies on pages and news items without their own frames (Privacy Policy, OLY House 2020 pages, long news items). English version only.

## 20.11.2026: new WOA Admin sections
- Site frames unchanged. The only new thing on the site is the form state after sending ("Thank you, your message has been sent." with a tick in place of the form); it appears when the site is connected to the CMS. Figma does not have this state.

## 20.11.2026: design review (web-design-reviewer)
- 12 frames replaced: Home, WOA, Olympians, NOAs (1440, 834, 390). The photo overlay under text in home page cards and in the first screen of section pages is denser (flat, no gradient), thumbnails in the home page news feed are top-aligned. Prototype links moved (483), links from other frames redirected (345), prototype start on the new Home. Old frames are in "Archive" → "Screens v8".
- Other fixes make no visible difference in static frames: hover states (logo, footer headings, email in the NOA directory, portrait placeholders), date colour in dark panels, size of toggles in forms.

## 20.11.2026: country names under flags
- NOAs (1440, 834, 390) replaced: a country name under each flag; at 390 the first 24 countries and a "NOA Directory" button are shown. Links moved (108), links from other frames redirected (110). Previous frames are in "Archive" → "Screens v8".

## 20.11.2026: tidy forms
- 9 frames replaced: Contact Us, OLY, Olympian.org Email (1440, 834, 390). Form fields in a 640 px column (in a card, full card width), small labels above fields, first and last name, email and phone in one row, 44 px fields, checkboxes in one compact group, a smaller button; at 390 everything is in one column. Checkbox squares drawn in Figma (the export does not draw them). Links moved (202), links from other frames redirected (330). Old frames are in "Archive" → "Screens v9".

## 20.11.2026: "About WOA" block as a story, 15 variants
New page "About WOA — scroll stories (15 variants)" (64:2). Each variant has 4 frames 1440×900 (scroll steps), step captions, a description and an Awwwards example. Text and photos from the site (About, Mission, Vision, Values, Goals).
1. Photo stays in place, text scrolls — Atlas by Vaonis (65:2)
2. Full-screen slides with changing photos — Stanza27 (65:46)
3. Cards slide over each other — Significant Other (66:2)
4. Numbers grow on scroll — General Cherry (66:59)
5. The mission appears word by word — Plastic Human (66:88)
6. Horizontal strip inside vertical scrolling — Estheet (66:116)
7. Photo opens up from a small window — ORVAE (67:2)
8. A line with a dot moving down — 197 Historias Ilustradas (67:26)
9. Sections on the left, content on the right — Bridgement (67:111)
10. 108 dots around the world — Route 66 Centennial (67:172)
11. One value, one screen — SEGMENT SIX (68:2)
12. Like a film: photos and subtitles — Openstate (68:28)
13. Photos come together into a collage — Serein Wealth (68:52)
14. Magazine spread, pages turn — Museum of Love (68:84)
15. A walk through the halls — Nági by Isaac (68:139)

## 20.11.2026: scroll stories removed
- Scroll stories were taken off the site at the client's decision; the site is back to its previous look. About frames restored (48:334, 48:1539, 48:1272), links from other frames point to them again (78). The story version is in "Archive" → "Screens v9". The storyboards of the 15 variants stay on their own page.
- The OLY circle on the scroll bar is smaller (34 px instead of 44). It is not in the static frames.

## 21.11.2026: news on the home page
- 9 frames replaced: Home, Home FR, Home ES (1440, 834, 390). The news block is back on the home page: a large latest story with photo, date and the start of the text, three cards below it and a "More" link to all news. The news strip on the first screen is removed so news does not repeat.
- Prototype links moved (161), links from other frames redirected (68), prototype start on the new Home. Old frames are in "Archive" → "Screens v9".

## 21.11.2026: Bolashak techniques
- 27 frames replaced: Home, WOA, Olympians, NOAs, Olympism, Home FR, NOAs FR, Home ES, NOAs ES (1440, 834, 390). Home page sections follow one rhythm: equal spacing, alternating background (white, light grey, dark). Section headings have one size and one gap below them. Card hover (gold border, shadow) and macOS-style windows are not visible in static frames.
- Prototype links moved (540). When the old frames were moved to the archive, Figma deleted links from other frames that pointed to them. Menu, breadcrumb and footer links to Home, WOA, Olympians, NOAs, Olympism (and "ANOs" / "NOAs" in the French and Spanish frames) restored by text for each width (464). The prototype has 1813 links in total, none of them leads to the archive. Prototype start is again on the new Home 1440 / 834 / 390. Old frames are in "Archive" → "Screens v10" (84:754).
- Design System moved back from the Apple look to Montserrat and the previous tokens: grey scale colours, c-ink #262626, radius 4 / radius-lg 8, header-h 84; the extra radius-xl and c-gold-ink removed, text styles back on Montserrat (headings Bold).

## 21.11.2026: charts and visuals
- 18 frames replaced: NOAs (EN, FR, ES), OLY, Grants, Olympian.org Email (1440, 834, 390).
- NOAs and OLY: a dark "Number of Olympians registered for OLY" block — 21 370 Olympians in total across 114 NOAs (NOA directory data), the ten largest NOAs as bars with flags.
- Grants: an "Olympian → NOA → WOA" diagram above the sentence about applying through an NOA. Arrowheads drawn in Figma (the export draws only lines).
- Olympian.org Email: three cards with icons in place of the first paragraph, same words. Checkbox squares in the OLY and Email forms drawn in Figma again.
- Site animations (photos flowing between pages, heading words, counter numbers, buttons following the cursor, growing bars) are not visible in static frames.
- 326 links moved from the old frames, 457 links from other frames redirected. Old frames are in "Archive" → "Screens v11" (89:785).
- `scripts/figma/swap-screens.js` fixed: links from other frames are redirected to the new frames before the old ones move to the archive (Figma used to delete them), duplicate prototype starting points are removed.

## 21.11.2026: visuals on History and WOF
- 6 frames replaced: History and WOF (1440, 834, 390).
- History: eight numbers from the timeline itself (25 founding members 1995 … 10,000 Olympians 2019) as cards with the year, a 1994–2020 year axis with a dot for each year of the timeline, a meaningful icon at each year. Axis dots drawn in Figma (on the site they are drawn with CSS, the export does not see them).
- WOF (Agenda): the programme as a schedule: switching by day, each day has an hour strip with event blocks (key ones in gold), with a list of times and places below.
- 156 links moved, 84 links from other frames redirected. Old frames are in "Archive" → "Screens v11".


## 22.11.2026: visuals on NOA Guide sections
- NOA Guide (1440, 834, 390) replaced: the six guide topics as cards with an icon and number, a card opens the section. Old frames are in "Archive" → "Screens v12" (91:7663). Links moved (75), links from other frames redirected (75).
- New sections after NOA Guide, three widths each: Branding & Marketing (Olympic symbols as tiles with icons, "do / don't" logo rules), Project Delivery (three grant types as cards: amount in large type, one coin per grant), Leadership & Governance (Executive Committee numbers as cards), Finance Management (running costs as cards, funding sources as tiles), Stakeholder Engagement (three goals as cards, two lists on relations with the NOC as stages with an arrow). Sections below shifted down.
- Links on 18 frames (496): tabs and topic cards lead to the section frames, header, footer and breadcrumbs as on NOA Guide. Member Engagement and Best Practices have no frames of their own in Screens, so their tabs have no link.
- Text word for word, numbers from the page's own text. All 18 site pages (EN, FR, ES) checked at 390 and 834, no horizontal scrolling; Figma has the English version only.

## 22.11.2026: visuals on NOA Guide → Best Practices
- New section "NOA Guide — Best Practices" (92:4399) after Stakeholder Engagement, three widths. A table of contents of six groups with an icon and the number of practices, a group heading with an icon; each practice as a card: photo or a type icon (Twitter, Facebook, newsletter, website, OLY, Olympic Day…), country with flag, text, "Launch / Followers / Circulation" rows as numbers, documents as chips, links with an arrow. At 1440 three columns instead of six narrow ones.
- Links (134): header, footer, breadcrumbs and tabs as on NOA Guide; the "Best Practices" tab on NOA Guide frames and the "Best Practices" link at the bottom of Stakeholder Engagement lead to the new frames. Sections below shifted down.
- Text word for word; site checked in EN, FR, ES at 390, 834, 1440 with no horizontal scrolling. Figma has the English version.

## 22.11.2026: visuals on /best-practices/
- Best Practices (1440, 834, 390) replaced: under the "To submit a best practice" button, bars by year (number of practices per year, a click opens the year; on the year page it is black), practice cards show the flag and name of the country the practice names (using names from the NOA directory in the page's language). Old frames are in "Archive" → "Screens v12". Links moved (60), links from other frames redirected (109).
- Site: the same on the year pages and in FR/ES; flags also on pages 2–5 of the list. Countries named only by an adjective ("Mexican", "Portuguese") get no flag.

## 23.11.2026: technical audit
- Site frames unchanged: changes only in markup and service files (canonical, sitemap.xml, page descriptions for search engines, form field labels for screen readers, redirects for broken links, smaller copies of practice photos). The pages look the same.

## 01.12.2026: "what to improve" research as a separate page
- New page "Research: what to improve" (101:2), report 103:2, in English. Blocks: six headline numbers, 55 items by priority (P0–P3 bars), a table of 16 build defects (103:77), a table of 21 improvements with no visual change (103:248), 18 design change cards (104:2) with "Now on WOA" screenshots and an example from a comparable site, 14 questions for WOA (105:2), an "off the shelf or new work" table (105:81), two blocks on strengths and the limits of the research (105:135).
- Screenshots: 33 of 34 (the Athlete365 page did not open in the automated browser, its frame is removed). The BEAA screenshot shows a cookie banner.
- Full text with 159 source links: the report `reports/what-to-improve-on-the-woa-site.md`, notes on eight topics in `research_notes/what-to-improve-on-the-woa-site/`. Site frames unchanged.

## 01.12.2026: P0 fixes from the research
- Site frames unchanged. The only visible change is one new form state: if sending fails, a line with a bell icon "Your message could not be sent…" and a link to the olympians.org form appear under the fields (same style as the "Thank you, your message has been sent." line); what was typed stays. Figma does not have this state, nor the state after sending.
- Everything else is invisible: field validation by the browser and the server, practice photos go to the CMS Media Library, noindex on github.io, photo sizes in articles, reciprocal hreflang, redirects, language of untranslated text, page descriptions.

## 01.12.2026: everything in English
- Pages renamed: "Visuals for text pages", "Current site", "Archive", "Case studies: 25 sites", "About WOA — scroll stories (15 variants)".
- All Russian texts and layer names in Figma are now in English: the 25-sites report (181 texts), the 15 scroll stories (105 texts, "Step 1–4" frames), the visuals examples (19 texts), section names ("— olympians.org as is", "Current site v1", "(draft …)") and the Design System typography section.
- Left as on the original site: the Russian title of the NOA Guide PDF and "русский" in the language switcher; their layers are named "NOA Guide title in Russian (original)" and "Language — Russian (original)".
- `scripts/figma/swap-screens.js` now looks for the "Archive" page.

## 03.12.2026: Bolashak-style search
- New section "Search" (121:1850) after "Page not found": the results page `/search/?q=grants` at 1440 / 834 / 390 (121:1139, 121:612, 121:2) as editable frames, with header and footer links copied from News (155).
- Below it, "Search window": six states as screenshots at 1440 and 390 (before typing, typing with suggestions, results grouped, typo corrected, other languages, nothing found). The window is a dialog over the page, so it is shown as screens, not editable layers.
- `scripts/figma/export.mjs`: a path may now contain "=" (`Search=/search/?q=grants`), and `EXPORT_WAIT=<ms>` waits for pages that render their content in the browser.

## 10.12.2026: Screens laid out in rows
- The Screens page sections no longer sit in one long column. They are in seven rows by site area, left to right: 1) Home, WOA, Olympians, NOAs; 2) About, History, Olympism, Leadership, Contact Us; 3) OLY, Olympian.org Email, Health, Olympians for Life, WOF, WOF Attendees, SkillsBuild; 4) NOA Directory, Grants, NOA Guide; 5) the six NOA Guide chapters; 6) News, News article, Best Practices, OLY House, Search, Page not found; 7) Français, Español.
- Only the sections moved; frames, layers and prototype links are unchanged. Page height went from about 292,000 px to 106,000 px.
