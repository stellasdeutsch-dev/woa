# World Olympians Association — audience analysis and user flows

Based on olympians.org (crawl of 14.11.2026, 904 pages, 685 news stories, 91 Best Practices, 114 NOA associations) and a comparison with the IOC, Athlete365, ANOC, EOC, USOPC, OLY Canada, Team GB, NZOC and Olympic Refuge Foundation sites ([benchmark](research/olympic-sites-benchmark.md)).

## 1. User groups and their tasks

| Group | Main tasks | Where it is on the new site |
|---|---|---|
| **Olympian** (main audience) | get OLY; set up an olympian.org address; find their NOA; SkillsBuild; learn about the health study; read news | "Register for OLY" button in the header on every page; Olympians menu; Olympians block on the home page; NOA Directory |
| **NOA staff or volunteer** | NOA Guide and templates; grants (amounts, deadlines, conditions); submit a Best Practice; WOA contacts | NOAs menu; Grants page with amounts, deadlines and criteria; documents with an icon in the sidebar; Best Practice form |
| **People who want to set up an NOA** | understand what an NOA is and how to join WOA | NOA Guide → Overview ("What is an NOA?", "How do I get involved?"), NOA start-up guide, Contact Us |
| **Media** | news, leadership, contacts | News with a year filter; Leadership with biographies; Contact Us |
| **Partners and the Olympic family** | reach figures, constitution, strategy, leadership | About: 100,000+ Olympians, 108 NOAs, Strategic Plan, WOA Constitution; Leadership |
| **Fans** | stories, OLY House | home page (lead story), Olympians for Life, OLY House |

## 2. What was wrong with the old site

- The NOA Directory looked empty in the browser: a map with no data, and the list was loaded by a script.
- The home page was only news tiles; not a word on who WOA are or what OLY gives.
- Only the first news story had a date; the rest had none.
- No search across 900 pages.
- Menu in capitals, drop-down submenus without icons; on mobile a separate hamburger menu with the same items.
- Grants: amounts, deadlines and criteria were plain text and a table.
- Health: the key figures of the study were hidden in a list.
- Leadership: biographies were switched by a script, with no photos in the list.

## 3. User flows (checked against the new site's navigation)

**An Olympian gets OLY.** Any page → "Register for OLY" button in the header → OLY page: two cards on "what OLY gives", photo, the President's message, video → "Register for OLY" form with the code of conduct in an expandable block → submission to the olympians.org form.

**An Olympian sets up an olympian.org address.** Home page → Olympians block → "Olympian.org Email" → description, help in the sidebar (Signup, Login, instructions for Android/iOS/Windows, FAQ) → sign-up form.

**An Olympian looks for their association.** NOAs menu → NOA Directory → search by country or name / letter / map → card: flag, name, number of Olympians with OLY → "Contact Details": address, email, website, phone, president.

**An NOA applies for a grant.** NOAs menu → Grants → amounts ($1,000USD / up to $5,000USD) → three types of grant → Important Dates as steps → Eligibility and criteria → "Ideas can be suggested by any Olympian but your application must be submitted through your NOA" → NOA Directory.

**An NOA gets templates.** NOAs menu → NOA Guide → tabs (Member Engagement, Branding & Marketing, …) → documents with a document icon in the sidebar → download.

**A future NOA.** NOA Directory → their country is not listed → NOA Guide → Overview → "How do I get involved?" → NOA start-up guide → Contact Us.

**A journalist.** Home page → News → year filter → article → "share" (X, Facebook, LinkedIn, link) → Leadership → Contact Us.

**A fan.** Home page → lead story → article → three related stories → OLY House.

## 4. Redesign decisions

- Section structure and names as on olympians.org (WOA, Olympians, NOAs, News, OLY House, Best Practices, SkillsBuild), in the same order. Each submenu item has its own icon.
- Texts are verbatim. No words of our own except service ones: Search, Menu, Close, Home, All, List, Map, No results, Skip to content.
- Home page: lead story → who we are (figures from About) → Olympians → NOAs → News → OLY House → Best Practices.
- Key figures, amounts and deadlines are highlighted the same way everywhere (class `.fact`).
- Site-wide search (Pagefind; the index is built at build time, nothing goes to external services). Opens with the icon in the header or the "/" key.
- YouTube videos load only on click, from youtube-nocookie.com; thumbnails are hosted on the site itself.
- Forms on this copy do not collect data: the submit button leads to the same form on olympians.org.

## 5. What to add once WOA provides the text (we did not write it ourselves)

- A "Who can get OLY" (eligibility) block and "what happens after you submit" on the OLY page. USOPC has such a block.
- A separate page for each NOA (`/noas/kenya/`), as EOC has.
- Grant status ("open / closed until …") as a banner, as OLY Canada has.
- Topic tags on news (Health, Grants, OLY, Events).
- A media page: facts, leadership, press office contact.
- French and Spanish versions: olympians.org has them. Here there is only English for now.
