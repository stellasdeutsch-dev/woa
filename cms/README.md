# WOA Admin (Strapi 5)

The control panel for the WOA site. All site content (pages, news, Best Practices, the NOA directory, leadership, menu, interface texts) in three languages: EN, FR and ES. The site stays static on GitHub Pages: at build time it pulls published content from Strapi.

## What is inside

The sections on the left are grouped into folders (`src/content-structure/groups.json`), with no numbers in the names:

| Folder | Sections |
|---|---|
| Pages and news | Pages (70 pages), News (685 EN, 658 FR, 656 ES; translations are linked to the English story), Best Practices (91 / 84 / 84) |
| Library | Documents (110 files; a new file replaces the old one on every page), Videos (55 YouTube videos), FAQ, Events, Grants |
| People | NOAs (114 associations), Executive Committee, Honorary Members, Partners |
| Menu and texts | Menu, Interface texts (each text has a "Where it appears" column), Redirects |
| Forms and newsletter | Form submissions (entries from the site), Subscribers (opt-in subscribers), Forms (11 site forms) |
| Lists | lookup lists for drop-downs: news categories, document categories, countries, event types |
| Change records | Audit log, Review log, Content versions (written automatically) |
| Single types | Site settings: email and social media |
| Media Library | 782 files in the folders Backgrounds, News, Best Practices, Leadership, Documents |

Content Manager opens on Pages. The "User" table (visitor accounts, which the site does not have) is removed from the menu; it is still in Settings.

Home dashboard (WOA widgets):
- **Quick start**: the editor's six main tasks in one click (add a news story, change page text, menu, read submissions, upload a document, change a label) with a one-line hint; submissions show the number of new ones.
- **Site content**: how many entries are published in each language.
- **Needs attention**: pages without a picture, entries without a translation, unpublished drafts, NOAs without an email.
- **Awaiting review**: entries with review status `needs_review` or `changes_requested`.
- **Notifications**: import, backups, site rebuilds, review requests.
- **Publishing and backups**: latest site builds on GitHub, "Rebuild site" and "Back up now" buttons.
- **Visitors**: visits over 14 days.
- **Translations**: share of English entries that have FR and ES.

Analytics (the Analytics menu item), seven tabs:
- **always on top:** who is on the site right now (5 minutes), views per minute, open pages, activity feed; period (today … 12 months or custom dates) and filters. A click on a country, source, language, device, browser, OS, screen, campaign or page filters all reports;
- **Overview:** metrics compared with the previous period, a chart with the previous period as a dotted line, sections, sources, countries;
- **Pages:** table of pages with search, entries, exits, bounces, scroll depth, "on site" and "edit" links; transitions between pages;
- **Audience:** countries (by browser time zone), new and returning, heat map by day and hour, languages, devices, screens, browsers, OS;
- **Sources:** referring sites and campaigns by UTM tags (`?utm_source=…&utm_medium=…&utm_campaign=…`);
- **Engagement:** site search and queries with no results, downloads, external links, videos;
- **Site health:** addresses with a 404 error and an "Add redirect" button, load speed for real visitors (LCP, INP, CLS);
- **Settings:** collection on/off, weekly summary in notifications (Monday 7:00, `DIGEST_CRON`), retention period, excluded addresses.

CSV exports every section with the filters applied.

No cookies and no IP addresses. The country is taken from the browser time zone. A visitor with "Do Not Track" or "Global Privacy Control" turned on is not counted.

Edit history: in any entry's card, the **History** panel on the right lists earlier versions (the last 30) with a **Restore** button. The restored version becomes a draft; the current text is saved first, so a rollback can be undone.

Forms: when the site is connected to the CMS (`CMS_URL`), forms send answers to Form submissions, the visitor sees "Thank you", and a new submission appears in notifications. Without the CMS, the form leads to olympians.org as before. Spam protection: a hidden field and no more than 10 submissions per 10 minutes from one address. Emails about submissions are not sent yet: that needs a mail service (SMTP).

Also:
- "Open preview" in an entry's card shows that page on the site;
- publishing an entry rebuilds the site by itself in about 2 minutes (needs `GITHUB_TOKEN`);
- a database backup (SQLite) is saved every night; the last 14 are kept.

Code: `src/api/*` (content types), `src/plugins/woa` (server for widgets, analytics, notifications, backups and rebuilds), `src/admin` (logo, colours, widgets, analytics page), `src/index.ts` (languages, permissions, field order).

## Running locally

```bash
cd cms
npm install
npm run develop          # http://localhost:1337/admin
```

On first start an administrator is created from `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `cms/.env` (the file is not in git).

Load the site content into an empty database (Strapi must be stopped):

```bash
npm run import            # add what is missing
npm run import -- --reset # wipe site content and load it again
```

Check that the CMS and the site files match, and export content to the site:

```bash
cd ..
CMS_URL=http://localhost:1337 node scripts/cms-pull.mjs --check
CMS_URL=http://localhost:1337 node scripts/cms-pull.mjs
```

## Deploying to Strapi Cloud

1. On cloud.strapi.io click "Create project" and choose the repository `stellasdeutsch-dev/woa`, branch `main`.
2. **Base directory: `cms`.** You choose the plan: Strapi Cloud has no free plan, Starter is the cheapest.
3. In the project's Variables add:
   - `SITE_URL=https://stellasdeutsch-dev.github.io/woa/`
   - `GITHUB_REPO=stellasdeutsch-dev/woa`
   - `STRAPI_TELEMETRY_DISABLED=true`
   - optionally `GITHUB_TOKEN` (see below).
4. After the first deploy, open the project address and create an administrator.
5. Move content and files from the local database. In the cloud panel: Settings → Transfer Tokens → "Create new transfer token", type Push. Then locally:

```bash
cd cms
npx strapi transfer --to https://<project>.strapiapp.com/admin --to-token <transfer token>
```

6. Connect the site to the CMS. On GitHub, in the repository: Settings → Secrets and variables → Actions → Variables, add `CMS_URL=https://<project>.strapiapp.com`. From the next build the site takes content from the CMS and sends visits to it.
7. The "Rebuild site" button and automatic rebuilds. Create a fine-grained token on GitHub for the `woa` repository with Contents: Read and write permission and put it in `GITHUB_TOKEN` in the Strapi project's Variables.

On your own server it is all the same: `npm run build && npm run start`. For PostgreSQL set `DATABASE_CLIENT=postgres` and `DATABASE_URL`. The CMS makes SQLite backups itself; for PostgreSQL the hosting does.

## For editors

Each field has a clear name and a hint on what it is and where it shows on the site. Content comes first, then settings; technical fields are at the bottom and labelled "Advanced · …". Fields the system fills in (label key, pages where a document is used, form answers) are visible but not editable.

- **News story:** a title, date, picture and text are enough. The address `/news/<number>/<title>/` and the article number are filled in on first save (with `/fr`, `/es` for FR and ES); an empty date becomes today. The same for Best Practices: `/best-practices/<title>/`. Fields that are already filled in are not changed.
- **Submissions:** the Answers panel on the right lists the answers, with a "Reply by email" button; after a reply, Status = answered.
- **Open preview** is available for pages, news, Best Practices, NOAs, leadership, menu, FAQ, events, grants, partners, forms, videos and documents (the site page where they appear), labels and settings (home page).

- Languages are switched at the top right of an entry's card. A translation is created there too: "Create locale" / an empty form in the needed language.
- Text is stored as HTML, as on the original site. New text can be written in Markdown: on export it becomes HTML.
- A picture is changed by uploading to the Picture or Hero image field. The path field ("Original … file") does not need to be touched: it is used only when there is no picture.
- To send an entry for review, set Review status = `needs_review`. The entry appears in the "Awaiting review" widget and in notifications.

## Roles

Written at start-up once per version (`ROLES_VERSION` in `src/index.ts`); changes in Settings → Roles are kept until the next version.

| Role | What it can do |
|---|---|
| Super Admin | everything |
| Editor | all site content: create, edit, publish, delete; Media Library; read submissions and change their status; read change logs. No Content-Type Builder, settings or Deploy item |
| Author | drafts of main content and sending for review; cannot publish or delete; menu, labels and lookup lists are read-only |

To test roles locally you can set `SEED_EDITOR_EMAIL` / `SEED_EDITOR_PASSWORD` and `SEED_AUTHOR_EMAIL` / `SEED_AUTHOR_PASSWORD` in `cms/.env`: these accounts are created at start-up if they do not exist yet.

The `status` fields of submissions and subscribers are renamed to `reply_status` and `subscription`: in Strapi 5 the name `status` is reserved, and the panel did not show it. The migration `database/migrations/2026.12.01T00.00.00.rename-reserved-status.js` moves the values. The site does not read these fields.
