# WOA Admin: editor experience (1.12.2026)

Strapi 5.62 admin in `cms/`. Admin panel only: the public site and the field names it reads did not change.

## What changed

| # | Editors struggled with | Change |
|---|---|---|
| 1 | 27 flat menu items with codes ("05 · Executive Committ…"), plus Strapi's "User" | Seven folders (Pages and news, Library, People, Menu and texts, Forms and newsletter, Lists, Change records), plain names. "User" hidden. Content Manager opens on Pages |
| 2 | A new story needed a hand-typed address `/news/2071/slug/` and a matching number | Filled on first save from the title (FR/ES get `/fr`, `/es`); empty date = today. Same for Best Practices |
| 3 | Raw field names (`label* href* icon parent children`), unlabelled components, technical fields between content | Every field has a label and a one-line "what / where on the site"; content first, `Advanced · …` fields last; system-filled fields read-only. Arranged forms for every content type and the 4 components (change records keep the default) |
| 4 | Only a Super Admin; the Editor role could not publish or see half the sections | Editor: all content, publish, media, form answers. Author: drafts + review, no publish or delete. No builder or settings for either |
| 5 | No starting point on the home page | "Quick start" widget: six everyday tasks, one click each, with the number of new form answers |
| 6 | Interface texts listed by code keys (`noResults`) | "Where it appears" column for all 31 texts |
| 7 | Form answers as raw JSON; Status always blank | "Answers" side panel with a reply-by-email button; Status works (see note) |
| 8 | Raw headers ("UPDATEDAT"), identical dates, wide tables | At most five useful columns with plain headers per list |
| 9 | Menu icon as free text | Help lists the allowed icon names; order explained |
| 10 | Preview only for pages, news, NOAs and leaders | Also menu, FAQ, events, grants, partners, forms, videos, documents, interface texts, site settings |

Note: Strapi 5 reserves the attribute name `status`, and the admin silently dropped it. Form submissions now use `reply_status`, and subscribers use `subscription`. A migration renames the columns and keeps their values. The site does not read these fields.

## Checked

- Editor role, real browser: added a news story with a picture. It was saved as `/news/2072/woa-test-story-…/`, number 2072, date today, then published. Changed a page title and a menu label, which saved as drafts while the live text was unchanged. Marked a form answer as answered. Uploaded a PDF to Documents. All test data was removed afterwards.
- Author role: the Publish button is disabled. A save stays a draft, and the live text is unchanged.
- `CMS_URL=http://localhost:1337 node scripts/cms-pull.mjs --check`: the output is byte-identical before and after. The 7 differences it shows existed before this change, because the local CMS database is older than the last site commit.
- `npm run build` (site): passes with the same 2,739 pages. `npm --prefix cms run build` (admin): passes.

Editors and Authors do not see "Deploy" (Strapi Cloud instructions) in the left bar; Super Admin does.

Not checked: Strapi Cloud deployment; the admin at phone width; French and Spanish admin interface languages.

## Screenshots

| Before | After |
|---|---|
| ![](before_home.png) | ![](after_home.png) |
| ![](before_cm.png) | ![](after_cm.png) |
| ![](before_news-create.png) | ![](after_news-create.png) |
| ![](before_menu-edit.png) | ![](after_menu-edit.png) |
| ![](before_ui-list.png) | ![](after_ui-list.png) |
| ![](before_doc-list.png) | ![](after_doc-list.png) |
| ![](before_page-edit.png) | ![](after_page-edit.png) |

After only: [Editor home](after_editor-home.png) · [form answers panel](after_editor-form-answers.png) · [news saved with its address](after_editor-news-saved.png) · [Author cannot publish](after_author-cannot-publish.png)
