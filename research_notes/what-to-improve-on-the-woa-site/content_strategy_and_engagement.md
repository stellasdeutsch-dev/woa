# Content strategy for a news-heavy association site and evidence on member / alumni engagement (for the WOA redesign)

Research date: 1 December 2026. Review build checked: https://stellasdeutsch-dev.github.io/woa/ (EN, /fr/, /es/), read from the build output of the same commit.

How to read the source labels:
- (official guidance) = government / standards body guidance; (academic) = peer-reviewed; (research firm) = paid-research company; (vendor) = company selling a product in that field; (industry) = trade survey.
- "snippet" = the figure was seen in a search-result extract or a secondary write-up and the primary document was not opened. Verify before quoting in a client-facing report.
- Option tags at the end of each option: **[Content: existing | needs WOA]** says whether the option only re-organises texts already on the site or needs new material / decisions from WOA staff; **[Change: structure | design | technical]** says whether it changes page design, only content structure, or only invisible markup.

---

## Baseline: what the review build has today

### Takeaway
The archive is larger at the old end but not dead: 685 English stories, 67% of them from 2014–2019, yet 39 are dated 2026 (the brief assumed the newest were 2024). The site has dates, share links, hreflang and a search index, but no topics / tags, no country filter, no feed, no stand-alone newsletter signup, no events list, and several governance documents are reachable only through old news stories.

### Cited Findings
- 685 EN news stories, each with a visible date and a `<time datetime>` element. Per year: 2014: 91, 2015: 71, 2016: 103, 2017: 73, 2018: 74, 2019: 47, 2020: 43, 2021: 40, 2022: 32, 2023: 29, 2024: 28, 2025: 15, 2026: 39. 2014–2019 = 459 stories (67.0%); 2020–2026 = 226 (33.0%). Newest: 5 November 2026 — [review build, News](https://stellasdeutsch-dev.github.io/woa/news/)
- FR has 658 stories and ES 656, so about 27–29 EN stories have no FR / ES version — [review build, /fr/news/](https://stellasdeutsch-dev.github.io/woa/fr/news/)
- News list controls: year filter (All, 2026 … 2014) and numbered pagination (37 pages). No topic, country, NOA or content-type filter — [review build, News](https://stellasdeutsch-dev.github.io/woa/news/)
- Story page: breadcrumb, date, body, share links to X, Facebook and LinkedIn only (no WhatsApp, e-mail or copy-link), then a block of the latest other stories in date order (not topically related). No tags — [review build, sample story](https://stellasdeutsch-dev.github.io/woa/news/2069/cabo-verde-olympians-strengthen-communities-through-sport-and-solidarity/)
- Story metadata: `og:title`, `og:description`, `og:image`, `og:url` and hreflang en / fr / es / x-default are present. `og:type` is `website` (not `article`); there is no `twitter:card`, no JSON-LD and no `article:published_time` — [review build, sample story](https://stellasdeutsch-dev.github.io/woa/news/2069/cabo-verde-olympians-strengthen-communities-through-sport-and-solidarity/)
- No RSS / Atom feed. `sitemap.xml` exists. A Pagefind search index is in the build — [review build](https://stellasdeutsch-dev.github.io/woa/sitemap.xml)
- No stand-alone newsletter signup form anywhere. The only e-mail opt-in is a checkbox inside the OLY registration form and the Olympian.org e-mail form: "I would like to receive exclusive Olympians’ opportunities and news from the World Olympians Association, my National Olympians Association and the International Olympic Committee." — [review build, OLY](https://stellasdeutsch-dev.github.io/woa/olympians/oly/)
- No events calendar. The World Olympians Forum page shows the agenda of 15–18 September 2023 — [review build, WOF](https://stellasdeutsch-dev.github.io/woa/olympians/wof/)
- Best Practices: 91 stories with a year filter and counts (2014: 13, 2015: 13, 2016: 10, 2017: 10, 2018: 15, 2019: 18, 2020: 5, 2021: 1, 2022: 2, 2023: 2, 2024: 2); newest 5 June 2024; a "To submit a best practice, click here" link — [review build, Best Practices](https://stellasdeutsch-dev.github.io/woa/best-practices/)
- NOA Guide: overview + six chapters + best practices tab; 40 distinct downloadable documents across the guide (10 in Member Engagement alone); the start-up guide also exists as Portuguese and Russian PDFs — [review build, NOA Guide](https://stellasdeutsch-dev.github.io/woa/noas/noa-guide/)
- NOA Directory: 114 country entries, each with "Number of Olympians registered for OLY"; the per-country numbers sum to 21,370. Home and About say "108 National Olympians Associations" — [review build, NOA Directory](https://stellasdeutsch-dev.github.io/woa/noas/noa-directory/); [review build, home](https://stellasdeutsch-dev.github.io/woa/)
- Home: one repeated primary call to action ("Register for OLY"), stats "100,000+ living Olympians" and "108 NOAs", three blocks (Olympians / NOAs / WOA), then latest news — [review build, home](https://stellasdeutsch-dev.github.io/woa/)
- About links two documents: "Strategic Plan 2021-2024" and "WOA Constitution". The financial audit reports 2019–2023 (ZIP) are linked only from news story 1924, and the IOC–WOA Joint Declaration (January 2026) only from news story 1958 — [review build, About](https://stellasdeutsch-dev.github.io/woa/woa/about/); [story 1924](https://stellasdeutsch-dev.github.io/woa/news/1924/another-5-years-of-clean-financial-audits-for-woa/); [story 1958](https://stellasdeutsch-dev.github.io/woa/news/1958/ioc-and-woa-issue-joint-declaration/)
- Grants page states amounts ($1,000 USD NOA Development; up to $5,000 USD Service to Olympians / Service to Society) and that Development Grant applications open in January every year — [review build, Grants](https://stellasdeutsch-dev.github.io/woa/noas/grants/)
- The live site carries the same opt-in sentence in French on its forms ("Je souhaite recevoir des opportunités et des nouvelles exclusives pour les Olympiens") (snippet) — [olympians.org](https://olympians.org)

### Inferences
- Publishing has picked up again (39 stories in 2026 against 15 in 2025), so the problem to solve is findability of 685 undifferentiated items, not a frozen archive.
- Three facts on the site look inconsistent or expired and need a WOA answer, not a design fix: 108 vs 114 NOAs; a strategic plan whose period ended in 2024; a Forum page that shows a 2023 agenda as if current.
- The opt-in sentence already exists verbatim, so a stand-alone signup can be built without writing new organisational text.

### Gaps
- No analytics were available: which stories, guide documents and languages are actually used is unknown.
- I did not verify whether WOA currently sends a newsletter; the build has a `/newsletter/` folder containing only one image.

---

## Content strategy / governance: audits, ROT, archiving policy, dating content, handling old news

### Takeaway
The best-documented model (GOV.UK) keeps old news at its URL, marks it as no longer current and removes it from internal search and topic pages instead of deleting it; deletion is reserved for errors. The working method behind it is an inventory, a ROT pass at least yearly, an owner and review date for every evergreen page, and visible plus machine-readable dates.

### Cited Findings
- GOV.UK separates "withdraw" from "unpublish". A withdrawn page stays at the same URL with a banner explaining it is no longer current, is hidden from internal site search, document collections and topic pages, and still appears in Google. Unpublishing (removal, optionally with a redirect to current content) is not normally done and is limited to cases such as publishing in error, personal details or copyright (official guidance; page undated, read 1 Dec 2026) — [GOV.UK, Retire outdated content](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/retire-content/)
- The same guidance gives news articles and press releases over a year old as examples of content to consider withdrawing; the general test is whether leaving the content up would get in the way of a non-specialist user. Guidance pages should usually be updated rather than withdrawn (official guidance) — [GOV.UK, Retire outdated content](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/retire-content/)
- GOV.UK has standard withdrawal notices, including an age-based one for news articles older than a set number of years (official guidance; snippet) — [GOV.UK, withdraw / unpublish standard](https://guidance.publishing.service.gov.uk/publish-update-retire-content/standard-content-types/withdraw-unpublish-standard)
- "History mode" on GOV.UK is applied automatically to news stories, press releases, speeches, policy papers and similar from previous governments; such content is only edited to fix typos or broken links (official guidance; snippet; criteria updated October 2024) — [GDS blog, 2015](https://insidegovuk.blog.gov.uk/2015/03/23/what-happens-to-content-from-previous-governments-history-mode/)
- The 2015 GDS archiving policy stated the purpose: withdraw content when that prevents users from mistakenly acting on outdated guidance; withdrawn content stays viewable and labelled (official guidance; snippet) — [GDS blog, 2015](https://insidegovuk.blog.gov.uk/2015/03/12/gov-uk-now-has-an-archiving-policy/)
- GOV.UK's publishing tool offers an optional review date with an e-mail reminder; on that date the editor sets a new review date or creates a new edition (official guidance; snippet) — [GOV.UK, Content maintenance](https://www.gov.uk/guidance/content-design/content-maintenance)
- Content Design London's advice on backlogs: when content is still current, set the next review date; prioritise reviews, for example starting from the oldest publication dates (practitioner; snippet) — [Content Design London blog](https://contentdesign.london/blog/managing-backlogs-of-web-content-where-to-start)
- Brain Traffic's content strategy quad has four parts: substance, structure, workflow, governance. It was revised in 2018, and the original version was kept online, labelled as superseded, "for archival purposes" (practitioner) — [Brain Traffic, content strategy quad](https://www.braintraffic.com/blog/new-thinking-brain-traffics-content-strategy-quad)
- ROT = redundant, outdated, trivial. A university web team recommends reviewing and pruning ROT at least once a year; Massachusetts guidance notes that not everything in an inventory needs auditing (practitioner guidance; snippets) — [University of Victoria, Content audit](https://www.uvic.ca/websites/new-projects/content-audit/index.php); [Mass.gov, auditing content](https://www.mass.gov/info-details/how-state-organizations-can-audit-their-content)
- Liverpool City Council example in Gerry McGovern's write-up (2022): of about 4,000 pages, 200 received 85% of traffic; the team deleted over 80% of the website (practitioner) — [Smashing Magazine, 13 May 2022](https://smashingmagazine.com/2022/05/top-tasks-focus-what-matters-must-defocus-what-doesnt/)
- Stanford's web credibility guidelines include updating content often, or at least showing it has been reviewed recently; the guidelines draw on three years of research with over 4,500 people (academic; 2002; snippet via secondary sources) — [Stanford Guidelines for Web Credibility](https://credibility.stanford.edu/guidelines); [Wikipedia summary](https://en.wikipedia.org/wiki/Stanford_Web_Credibility_Project)
- Google's guidance on dates: show a prominent visible date labelled, for example, "Published" or "Last updated"; add `datePublished` and / or `dateModified` in Article structured data; the visible and structured dates must match; the date must be the page's own publication or update date, not the date of the event described; no future dates (official documentation; page undated) — [Google Search Central, publication dates](https://developers.google.com/search/docs/appearance/publication-dates)
- Shelter's digital framework: pages that may return (for example seasonal events) are archived rather than deleted, and content owners run quarterly checks (practitioner; snippet) — [Shelter, retiring content](https://design.shelter.org.uk/digital-framework/retiring-content-and-how-to-do-it-right)

### Inferences
Options mapped to the site:
- **Inventory first.** One sheet for all 685 stories, 91 best practices and 40 guide documents with: URL, date, type, country / NOA named, topic, duplicate-of, time-bound (yes / no), action (keep / merge / mark historical / redirect). Dates, titles and countries can be filled automatically from the build. **[Content: existing] [Change: structure]**
- **Treat "best practice" as a flag on a news story, not a second copy.** The build already points both URLs to one canonical story; the remaining step is one record with a "Best practice" attribute so the 91 items stop being a parallel archive. **[Content: existing] [Change: structure]**
- **Keep old news at its URL, change where it is surfaced.** Following the GOV.UK pattern without writing any notice: time-bound items (countdown posts such as "5 days to go to Olympic Day", closed calls such as "Apply now for a WOA grant") stay reachable by URL, year filter and search, but are left out of related-story blocks, topic hubs and the home page. **[Content: existing] [Change: structure]**
- **Variant with a visible "no longer current" notice** on closed calls and past-event pages (the GOV.UK banner). This is new wording on behalf of the organisation, so the text and the rule for applying it must come from WOA. **[Content: needs WOA] [Change: design]**
- **Machine-readable dates.** Add Article JSON-LD with `datePublished` (and `dateModified` only when a story is really edited), `og:type=article` and `article:published_time`. The visible date already exists. **[Content: existing] [Change: technical]**
- **Owner and review date for evergreen pages** (Grants, OLY, Olympian.org e-mail, Health, guide chapters, About documents) held in the CMS, with a yearly ROT pass. A visible "last updated" line only makes sense if WOA commits to the review; otherwise it advertises staleness. **[Content: needs WOA] [Change: structure; design only if the date is shown]**
- **Three items for WOA to resolve:** NOA count (108 in text vs 114 in the directory; the number could be derived from the directory data so it cannot drift), the Strategic Plan 2021–2024 link, the Forum page showing the 2023 agenda. **[Content: needs WOA] [Change: structure]**

### Gaps
- No NN/g article on content inventories / audits or on how users read dates was retrieved; the NN/g position on audits is not represented here.
- No Content Design London or Kristina Halvorson text specifically on archiving old news was found; the items above are the closest (backlog reviews; the quad).
- I found no controlled study measuring the effect of "last updated" labels on trust or task success; the support is guidance (Stanford 2002, Google, GOV.UK), not experiments.

---

## News archive IA: taxonomy, topic hubs, faceted filters, related content, evergreen vs dated, pagination, featured content

### Takeaway
The research on list mechanics is about product listings, not news, and it says the choice between pagination and "load more" matters less than giving people filters and a clear count; infinite scroll is the one pattern to avoid. The larger gain for a 685-item archive is a small taxonomy (country, topic, type) reused for filters, hubs and related stories, because most readers now arrive on a single story from social or search rather than browsing a news section.

### Cited Findings
- NN/g (Kate Moran, 6 March 2022): numbered pagination suits very large sets where people need precise control; a "Show more" button suits small or medium lists that people browse linearly and is useful on mobile; infinite loading needs good filters and an item count and makes the footer unreachable. Show total, loaded and remaining counts (example: "Viewing 40 of 333") and restore the position when the user returns with Back. The article is about ecommerce listings and reports no formal study; it does not cover article lists (UX research firm) — [NN/g, Alternatives to pagination](https://www.nngroup.com/articles/alternatives-pagination-listing-pages/)
- Baymard's 2016 usability testing: with infinite scroll people browsed far more items (often 100 or more) but scanned them shallowly; "Load more" outperformed both pagination and infinite scroll, with pitfalls. Baymard's 2024 update: "load more" still preferred, pagination can work if details are right (UX research firm; ecommerce; snippets) — [Smashing Magazine republication, 2016](https://smashingmagazine.com/2016/03/pagination-infinite-scrolling-load-more-buttons); [Baymard, 2024 product-finding update](https://baymard.com/research-articles/product-finding-2024-launch)
- Reuters Institute Digital News Report 2026 (97,520 respondents, 48 markets): social media and video networks are used for online news by 54% against 51% for news organisations' own sites and apps; 30% name social / video networks as their main news source (22% five years earlier); 42% sometimes or often avoid news; interest in news is just under 46% (59% in 2021); trust in news is 37%, the lowest since 2015; 77% watch online news video weekly (academic institute) — [Reuters Institute, DNR 2026 executive summary](https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/dnr-executive-summary)
- NN/g eyetracking (Therese Fessenden, 15 April 2018; 120 participants, over 130,000 fixations): 57% of viewing time is above the fold (80% in 2010), 74% in the first two screenfuls, 81% in the first three (UX research firm) — [NN/g, Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/)
- On GOV.UK, withdrawn items are removed from topic pages and internal search, i.e. topic pages are meant to list current material only (official guidance) — [GOV.UK, Retire outdated content](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/retire-content/)
- The WOA news list today filters by year only; Best Practices already shows a count per year; story pages end with the latest stories, not related ones — [review build, News](https://stellasdeutsch-dev.github.io/woa/news/); [review build, Best Practices](https://stellasdeutsch-dev.github.io/woa/best-practices/)

### Inferences
Options mapped to the site:
- **A three-axis taxonomy derived from the stories themselves.** Country / NOA (match against directory names, as already done for best-practice flags), type (Best practice, Grant, OLY, Olympians for Life, Olympic Day, Forum, OLY House / Games, obituary, governance / IOC), and Games edition where relevant. Tag names are service labels taken from existing section names, so no organisational prose is written. Automatic matching needs a manual check pass. **[Content: existing] [Change: structure]**
- **Faceted filter on the news list: year + topic + country, each with counts**, extending the per-year count pattern already used on Best Practices. **[Content: existing] [Change: design]**
- **Topic hubs = existing evergreen page on top, tagged stories listed below.** Grants page lists grant stories; OLY page lists OLY stories; each directory country lists that country's stories; each guide chapter lists its best practices. This turns dated news into supporting evidence for the page that explains the programme. **[Content: existing] [Change: design]**
- **Related stories by shared country / topic** in place of (or before) "latest stories" at the end of a story, with time-bound items excluded. **[Content: existing] [Change: structure, small design]**
- **List mechanics.** Keep numbered pagination (stable URLs, reachable footer) or move to "Show more" with a "showing N of 685" line; do not use infinite scroll. Once filters exist the choice has little effect. **[Content: existing] [Change: design, optional]**
- **Pinned items for open calls** (for example the January grant window) at the top of News and on the home page; with 57% of attention above the fold, placement matters more than list length. Which items to pin is an editorial decision. **[Content: needs WOA] [Change: design]**
- **News feed (RSS / Atom) per language** so NOAs and partners can follow or syndicate without visiting. **[Content: existing] [Change: technical]**

### Gaps
- No usability research specific to news / article archives of organisations (as opposed to shops or news publishers) was found; the pagination evidence is transferred from ecommerce.
- No evidence was found quantifying how much tags or topic hubs raise use of old stories.

---

## Storytelling and athlete stories; career transition and wellbeing resources

### Takeaway
The available studies point the same way: content about named athletes draws more engagement than content about the organisation, and quality matters more than volume. For retired athletes the research identifies identity loss and available support as the main factors in adjustment, and the IOC presents its answer as named programmes with courses, workshops and a helpline; WOA's own pages mention the same benefits in one sentence without a place to act on them.

### Cited Findings
- A study of the IOC's India Twitter account during Tokyo 2020 found fan engagement likely to be higher for player-oriented than for team-oriented content (academic; snippet) — [Sport, Business and Management, Emerald](https://www.emerald.com/insight/content/doi/10.1108/SBM-10-2022-0094/full/html)
- A comparison of eight football leagues' Facebook, Twitter and Instagram accounts (10,772 posts) found that content quality drives engagement more than posting frequency (academic; snippet) — [International Journal of Sports Marketing and Sponsorship, Emerald](https://emerald.com/insight/content/doi/10.1108/IJSMS-12-2023-0252)
- In the CASE alumni framework, submitting class notes counts as communication engagement and being interviewed for an alumni profile counts as volunteering, whether or not the profile is published; nominating for awards also counts (industry standard; 2026 guidance document) — [CASE Insights on Alumni Engagement, Guidance Document 2026](https://www.case.org/system/files/media/inline/CASE_Insights_on_Alumni_Engagement_Guidance_Document_2026_.pdf)
- Park, Lavallee & Tod (2013), systematic review of athletes' career transition out of sport: 126 studies from 1968 to the end of 2010; sample sizes 1 to 1,617; about 44% qualitative, 44% quantitative, 12% mixed. Correlates of adjustment fall into factors related to the transition (for example self-identity) and available resources (for example social support); the authors recommend proactive support (academic) — [International Review of Sport and Exercise Psychology 6(1), 22–53](https://research.aber.ac.uk/en/publications/athletes-career-transition-out-of-sport-a-systematic-review/)
- A later review reports the same themes: athletic identity, voluntariness of retirement, perceived control, pre-retirement planning, physical health (academic; snippet) — [JEMS, "Who am I?"](https://scapps.org/jems/index.php/1/article/view/2340)
- IOC Athlete365 Career+: more than 60,000 athletes supported since 2005; in 2023, 38 workshops reached 1,147 athletes; workshops run on five continents and in 16 languages; delivered with The Adecco Group since 2005 (official; snippets from IOC pages) — [IOC, 17 new Career+ Educators](https://olympics.com/ioc/news/ioc-expands-career-transition-support-with-17-new-athlete365-career-educators); [IOC (FR)](https://olympics.com/cio/news/le-cio-renforce-son-soutien-a-la-transition-de-carriere-avec-17-nouveaux-educateurs-formes-athlete365-career)
- IOC Mental Health in Elite Athletes Toolkit (2021): four sections (Introduction; Mental Health Symptoms and Disorders; Roles and Responsibilities; Resources); written for IFs, NOCs, NPCs, entourage and health professionals; its resources list includes the Athlete365 app, the SMHRT-1 recognition tool and a page on managing the transition out of sport (official; snippet) — [IOC toolkit PDF, 2021](https://stillmed.olympics.com/media/Document%20Library/IOC/Athletes/Safe-Sport-Initiatives/IOC-Mental-Health-In-Elite-Athletes-Toolkit-2021.pdf)
- The IOC's Mentally Fit Helpline is a 24-hour service described as available in over 70 languages (official; snippet; figure may be dated) — [IOC, World Mental Health Day 2023](https://www.olympics.com/ioc/news/world-mental-health-day-2023-there-is-no-health-without-good-mental-health)
- WOA home text says it has secured online university scholarships, mentorships, job placements and life coaching for Olympians' transition after retirement; the site has an Olympians for Life page of profiles grouped by Games, a Health Study page ("3000+") and a SkillsBuild page — [review build, home](https://stellasdeutsch-dev.github.io/woa/); [Olympians for Life](https://stellasdeutsch-dev.github.io/woa/olympians/olympians-for-life/); [Health](https://stellasdeutsch-dev.github.io/woa/olympians/health/)
- WOA's own NOA Guide states why Olympians join an NOA: to stay part of the Olympic community, to get benefits and to give back — [review build, Member Engagement](https://stellasdeutsch-dev.github.io/woa/noas/noa-guide/member-engagement/)

### Inferences
Options mapped to the site:
- **Make people the unit of the archive.** Olympians for Life profiles and stories that name an Olympian are the content type the evidence favours; give them a "People" / profile filter and use them in topic hubs and on the home page ahead of institutional announcements. **[Content: existing] [Change: structure, design]**
- **Give each benefit named on the home page a destination.** Scholarships, mentorships, job placements and life coaching are named but, apart from SkillsBuild, have no visible page. Either link the words to existing stories / pages about them, or WOA supplies current programme pages. **[Content: existing for linking; needs WOA for programme pages] [Change: structure]**
- **Link out to Athlete365 Career+ and the Mentally Fit resources from the Olympians section**, using the programmes' official names as link text. Whether retired Olympians are eligible must be confirmed by WOA / IOC before linking. **[Content: needs WOA] [Change: structure]**
- **Group existing Olympian pages by need** (recognition: OLY, e-mail; career: SkillsBuild; health: Health Study; community: NOA Directory, Forum, OLY House), mirroring the research categories (identity, support, planning, health). Group names are new labels and need WOA sign-off. **[Content: needs WOA for labels] [Change: design]**
- **Make the existing submission path visible.** "To submit a best practice, click here" is the site's only user-contribution route; place it on story pages of that type and in the guide. **[Content: existing] [Change: design]**

### Gaps
- No study was found on which content formats perform for an athletes' alumni body specifically; the two social-media studies concern fans of sports properties, not retired athletes.
- The Athlete365 Career+ page could not be opened (timeout), so how it groups content and its current reach figures are from search extracts only.
- No evidence was retrieved on user-submitted stories as an engagement driver beyond CASE counting them.
- Whether WOA has video that could be surfaced was not checked.

---

## Member / alumni engagement research: what drives registration, return visits and participation

### Takeaway
In the largest benchmark of alumni bodies only about 15% of contactable alumni do anything measurable in a year, and most of that is communication; volunteering stays under 1%. The framework counts actions (a click, an updated address, a survey answer, a submitted note, an event attended), not passive reach, and people who take non-financial actions are far more likely to also give, which is the case for building many small actions into the site.

### Cited Findings
- CASE Insights on Alumni Engagement 2025 (published July 2026): 398 institutions in 18 countries reporting on over 11.8 million alumni. Engagement rate = alumni who took part in at least one of four modes in a year ÷ legally contactable alumni. Median engaged by any mode in 2025: 14.7% (industry standard / benchmark) — [CASE Insights on Alumni Engagement, 2025 Key Findings](https://cic.edu/wp-content/uploads/2026/07/CASE-Insights-on-Alumni-Engagement-2025-Key-Findingt.pdf)
- Same report, institutions present all three years: median engaged by any mode fell from 16.7% (2023) to 16.2% (2024) to 15.7% (2025). By mode (2023 / 2024 / 2025): communication 11.47% / 11.19% / 11.57%; experiential 4.10% / 4.05% / 4.31%; philanthropy 3.79% / 3.43% / 3.29%; volunteering 0.70% / 0.72% / 0.74%. CASE explains the overall decline by falling donor counts and by contactable alumni growing faster than engagement — [CASE, 2025 Key Findings](https://cic.edu/wp-content/uploads/2026/07/CASE-Insights-on-Alumni-Engagement-2025-Key-Findingt.pdf)
- Same report: median share of engaged alumni who also gave in 2025: 29.2% of volunteers, 26.8% of the experientially engaged, 15.8% of those engaged through communication — [CASE, 2025 Key Findings](https://cic.edu/wp-content/uploads/2026/07/CASE-Insights-on-Alumni-Engagement-2025-Key-Findingt.pdf)
- Same report, by years since graduation (2025 medians): communication engagement is 15.9% at 0–5 years, lowest at 9.3% for 11–20 years, then rises to 14.5% at 51+ years; experiential is 5.9% at 0–5 years, 3.2% at 6–10 years; volunteering stays between 0.6% and 0.8% in every cohort; philanthropy rises from 1.6% to 7.9% — [CASE, 2025 Key Findings](https://cic.edu/wp-content/uploads/2026/07/CASE-Insights-on-Alumni-Engagement-2025-Key-Findingt.pdf)
- Same report: only 16.8% of institutions are confident in their communication-mode data, against 28.4% for experiential and 26.9% for volunteering — [CASE, 2025 Key Findings](https://cic.edu/wp-content/uploads/2026/07/CASE-Insights-on-Alumni-Engagement-2025-Key-Findingt.pdf)
- What CASE counts as communication engagement: formally updating address or employment data, answering a survey, submitting an event evaluation, responding to a call for nominations or awards, liking / commenting / posting on digital content and groups, clicking through on an e-mail link, newly joining a digital group, registering for an event that is then not attended, downloading a podcast. Not counted: subscribing to a list, being sent an e-mail, opening an e-mail, merely belonging to a group — [CASE, Guidance Document 2026](https://www.case.org/system/files/media/inline/CASE_Insights_on_Alumni_Engagement_Guidance_Document_2026_.pdf)
- What CASE counts as volunteering: board members, officers of endorsed groups, event hosts or organisers, career mentors, public advocates, speakers, profile interviewees. Experiential: attendance at events of all kinds, in person or virtual — [CASE, Guidance Document 2026](https://www.case.org/system/files/media/inline/CASE_Insights_on_Alumni_Engagement_Guidance_Document_2026_.pdf)
- Marketing General Membership Marketing Benchmarking Report 2026, as reported by Associations Now: only 38% of associations saw membership grow, a near-historic low in the survey's 18 years; engagement tactics in use: personal outreach 42%, invitations to specific programmes 38%, direct requests for feedback 38%; core value proposition is networking, education and belonging (industry / vendor) — [Associations Now, July 2026](https://associationsnow.com/2026/07/keys-to-member-engagement/)
- Same report: median first-year renewal 72% against 82% overall (industry / vendor; snippet, source page not opened) — [Marketing General, 2026 report page](https://go.marketinggeneral.com/2026mmbr)
- An empirical test of a stakeholder-theory model found social and affective drivers push alumni engagement, with social networks central (academic; snippet) — [Small Business Economics, Springer, 2023](https://link.springer.com/article/10.1007/s11187-023-00863-2)
- Snijders et al. (2019) link relationship quality during study to later non-monetary alumni loyalty (academic; snippet) — [Social Psychology of Education](https://doi.org/10.1007/s11218-019-09488-4)
- Vendor claims, not peer-reviewed: alumni in a mentoring programme are 156% more likely to have donated (Gravyty); alumni who "liked" the university Facebook page had the same average alumni-identity score as event attendees, in about 4,000 participants (EverTrue citing Dillon, 2017) (vendor; snippets) — [Gravyty, Alumni Trends Report](https://info.gravyty.com/hubfs/Engagement/Guides/Alumni%20Trends%20Report.pdf); [EverTrue](https://www.evertrue.com/?p=28514)
- OLY post-nominal letters were unveiled in November 2017; more than 14,000 Olympians had been granted them about two and a half years later (secondary; snippet). The build's directory data shows 21,370 across 114 countries — [WOA press release, 11 Nov 2017](https://olympians.org/library/media/woa_pr_11112017.pdf); [Wikipedia, OLY](https://en.wikipedia.org/wiki/OLY); [review build, NOA Directory](https://stellasdeutsch-dev.github.io/woa/noas/noa-directory/)

### Inferences
- Mapping the CASE modes to WOA: communication = newsletter click, updating contact details, answering a survey, submitting a best practice, sharing a story; experiential = OLY House, World Olympians Forum, NOA events; volunteering = NOA officers, grant project leads, mentors, Olympians for Life; philanthropic = mostly not applicable, except community appeals. The site offers almost no communication-mode actions today besides OLY registration.
- 21,370 OLY registrations against the "100,000+ living Olympians" on the home page is roughly a fifth of the stated population registered for a recognition benefit, which is above the 14.7% CASE median for any engagement in a year. The comparison is loose (a one-off registration versus annual activity; universities versus athletes), but it supports treating OLY as the main entry action and attaching follow-on actions to it.
- CASE's cohort curve (communication engagement recovering among the oldest alumni) suggests older retired Olympians are reachable by communications; this is an analogy from universities, not WOA data.
Options mapped to the site:
- **Directory as an engagement tool:** "find your NOA" entry point from every Olympian-facing page and from the OLY confirmation; per-country OLY numbers are already shown and work as recognition for NOAs. **[Content: existing] [Change: design]**
- **A short list of small actions on Olympian pages** (register for OLY, get the e-mail address, find your NOA, submit a best practice, subscribe), each linking to an existing page. **[Content: existing] [Change: design]**
- **"Update your details" route for registered Olympians** (the single most standard communication-mode action). Needs a process on WOA's side. **[Content: needs WOA] [Change: design]**
- **Events list** (Forum, OLY House, NOA events) fed from existing stories of those types for the past, and by WOA for upcoming dates. **[Content: existing for past; needs WOA for upcoming] [Change: design]**

### Gaps
- The full Marketing General 2026 report is gated; reasons for joining / not renewing, onboarding and channel data were not retrieved. Higher Logic, Personify and Community Brands engagement reports were not retrieved beyond Higher Logic's e-mail benchmark.
- No peer-reviewed study was found that tests directories, mentoring, recognition schemes or post-nominals as drivers of online registration or return visits. Evidence on recognition is limited to CASE counting such actions and to WOA's own uptake figure.
- No research specific to athlete alumni bodies' websites was found.

---

## Email newsletter and social: benchmarks, signup placement, sharing metadata, WhatsApp / community channels

### Takeaway
Association and nonprofit newsletters get click rates of roughly 2.5–3.5%, and clicks, not opens, are the usable measure. The site currently has no way to subscribe except inside the OLY registration form, shares only to three networks, and lacks the article metadata that controls how a shared story appears; all three can be fixed without new organisational text.

### Cited Findings
- Higher Logic 2025–2026 Association Email Benchmark Report (released 19 February 2026; about 1,500 associations and nonprofits, over 2 billion e-mails): average open rate 33.54%, average click rate 2.68% (previous year 32.84% and 2.5%); rates decline as send-list size grows; automated campaigns outperform one-off sends; clicks are treated as the more reliable metric because privacy protection and bots distort opens (vendor; snippet from the vendor's own pages) — [Higher Logic, benchmark insights for 2026](https://higherlogic.com/blog/association-email-benchmark-insights-for-2026)
- Mailchimp benchmarks (data as of December 2023; campaigns to at least 1,000 subscribers): non-profits 40.04% open, 3.27% click, 0.18% unsubscribe; all users 35.63%, 2.62%, 0.22%. Mailchimp notes Apple Mail Privacy Protection affects open-rate accuracy (vendor) — [Mailchimp, Email marketing benchmarks](https://mailchimp.com/resources/email-marketing-benchmarks/)
- M+R Benchmarks 2026 (2025 data, 180 nonprofits), as reported by secondary sources: e-mail list size grew 5% in 2025 (4% in 2024); nonprofits sent an average of 50 e-mails per subscriber, 31 of them fundraising; 12% of subscribers unsubscribed and 4% became undeliverable; fundraising e-mail click-through 0.59%, advocacy e-mail 2.3% (industry; secondary / snippet) — [Nonprofit Tech for Good](https://www.nptechforgood.com/101-best-practices/email-marketing-statistics-for-nonprofits/); [TrueSense (vendor)](https://www.truesense.com/blog/what-the-2026-mr-benchmarks-reveal-about-nonprofit-fundraising)
- Neon One nonprofit e-mail report, via the same secondary page: average open 28.59%, click 3.29%, average list 4,191 contacts (vendor; year not stated) — [Nonprofit Tech for Good](https://www.nptechforgood.com/101-best-practices/email-marketing-statistics-for-nonprofits/)
- NN/g newsletter usability studies: in the 2002 study 78% of subscribe attempts and 92% of unsubscribe attempts succeeded; a later round found 81% success and estimated that a 50,000-subscriber newsletter could gain 11,700 subscribers by fixing its subscription process (UX research firm; snippet) — [NN/g, E-mail newsletters usability](https://www.nngroup.com/articles/e-mail-newsletters-usability/)
- Signup placement: Klaviyo's data puts full-screen forms highest at a 3.54% submission rate, then pop-ups, fly-outs and embedded forms, and notes the top formats are also the most intrusive; footer forms catch fewer but higher-intent visitors. CMSWire observed that a signup reduced to a footer link among administrative links is easy to miss (vendor, ecommerce; trade press; snippets) — [Klaviyo, signup form data](https://www.klaviyo.com/blog/best-signup-form-data); [CMSWire](https://www.cmswire.com/digital-marketing/signed-up-for-100-marketing-emails-heres-what-i-learned)
- Platforms used for news weekly, global average, 2026: Facebook 43%, YouTube 34%, Instagram 26%, TikTok 20% (academic institute) — [Reuters Institute, DNR 2026 executive summary](https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/dnr-executive-summary)
- Press Gazette's reading of the same report lists WhatsApp, YouTube, TikTok and Instagram as the platforms with steady growth for news (trade press; snippet; no figure retrieved) — [Press Gazette](https://pressgazette.co.uk/publishers/digital-journalism/news-publishing-trends-for-2026/)
- CASE does not count subscribing or opening as engagement; a click-through does count (industry standard) — [CASE, Guidance Document 2026](https://www.case.org/system/files/media/inline/CASE_Insights_on_Alumni_Engagement_Guidance_Document_2026_.pdf)
- WOA's own NOA Guide tells NOAs to talk to members regularly by text, Facebook, WhatsApp, e-mail and Instagram — [review build, Member Engagement](https://stellasdeutsch-dev.github.io/woa/noas/noa-guide/member-engagement/)
- Google recommends Article structured data with publication dates for dated content (official documentation) — [Google Search Central, publication dates](https://developers.google.com/search/docs/appearance/publication-dates)

### Inferences
Options mapped to the site:
- **Stand-alone signup** with e-mail, language (EN / FR / ES) and the existing opt-in sentence used verbatim. Placement supported by the evidence and compatible with a no-popup design: a full form (not a bare link) in the footer of every page, at the end of each news story and on the News list. Requires WOA to confirm it sends a newsletter, which tool holds the list and that the privacy policy covers it. **[Content: existing sentence; needs WOA for the process] [Change: design]**
- **Measure the newsletter by clicks to the site** (benchmark range about 2.5–3.5%), not opens. **[Content: existing] [Change: none]**
- **Share row:** add WhatsApp, e-mail and copy-link to the existing X / Facebook / LinkedIn links; WOA itself names WhatsApp as a member channel. **[Content: existing] [Change: design, small]**
- **Sharing metadata:** `og:type=article`, `article:published_time`, `twitter:card=summary_large_image`, Article JSON-LD. **[Content: existing] [Change: technical]**
- **RSS / Atom feed per language**, which also lets a newsletter tool build issues from new stories automatically. **[Content: existing] [Change: technical]**
- **WhatsApp Channel or community for Olympians / NOAs.** Needs staff to run it. **[Content: needs WOA] [Change: none on the site beyond a link]**

### Gaps
- M+R's own 2026 report was not opened; its e-mail open rate and website-visitor-to-subscriber figures were not retrieved.
- No independent (non-vendor) study of signup placement was found; NN/g's detailed newsletter report is paid.
- No evidence was found on WhatsApp Channels or community groups for global member bodies, and the Reuters executive summary text retrieved did not give a WhatsApp percentage.
- No controlled evidence was found for the effect of Open Graph / card metadata on click-through; the recommendation rests on platform documentation.

---

## Calls to action and conversion on content pages; onboarding paths by audience

### Takeaway
Eyetracking shows most attention stays in the first two screenfuls, so the next step has to sit high on the page, and NN/g's testing advises against making "who are you" the main navigation: topic or task navigation first, audience entry points second and only where content is unique to that audience. On this site, 685 story pages currently lead nowhere except to other stories.

### Cited Findings
- NN/g eyetracking, 2018: 57% of viewing time above the fold, 74% in the first two screenfuls; the article recommends putting priority content and major calls to action at the top (UX research firm) — [NN/g, Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/)
- NN/g (Katie Sherwin, 7 September 2015) gives five problems with audience-based navigation: people fit several groups or none; it is unclear whether a section is about a group or for it; self-identification adds effort; people suspect other groups get better information; overlapping content sends people back and forth. It works when each group's content is unique and the groups are mutually exclusive; add "for" to labels, keep topic or task navigation primary, and let people move between sections (UX research firm) — [NN/g, Audience-Based Navigation](https://www.nngroup.com/articles/audience-based-navigation/)
- Gerry McGovern's Top Tasks method ranks what people come to do so that navigation and page priority follow the few top tasks; in one case six tasks took the first 25% of the vote (practitioner; 2022) — [Smashing Magazine, 13 May 2022](https://smashingmagazine.com/2022/05/top-tasks-focus-what-matters-must-defocus-what-doesnt/)
- Associations report personal outreach (42%), invitations to specific programmes (38%) and direct requests for feedback (38%) as engagement tactics, with "what's in it for me" messaging in recruitment (industry / vendor; 2026) — [Associations Now, July 2026](https://associationsnow.com/2026/07/keys-to-member-engagement/)
- With 54% using social and video networks for news against 51% using publishers' own sites and apps, entry on an individual story page is the common case (academic institute; 2026) — [Reuters Institute, DNR 2026 executive summary](https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/dnr-executive-summary)
- Site today: home repeats one call to action ("Register for OLY"); the main blocks are Olympians / NOAs / WOA; story pages offer share links and latest stories only — [review build, home](https://stellasdeutsch-dev.github.io/woa/); [review build, sample story](https://stellasdeutsch-dev.github.io/woa/news/2069/cabo-verde-olympians-strengthen-communities-through-sport-and-solidarity/)

### Inferences
Options mapped to the site:
- **One next step per story type, placed directly under the story and using the destination page's existing title as the link text:** grant story → Grants; OLY story → Register for OLY; NOA story → that NOA's directory entry and the NOA Guide; Olympians for Life story → Olympians for Life; health story → Health. Driven by the taxonomy above. **[Content: existing] [Change: design, one reusable component]**
- **Keep the current Olympians / NOAs / WOA structure** as it is close to NN/g's conditions (groups are mutually exclusive and content is mostly unique), and add "for" framing only if WOA approves label changes. Do not add an "I am…" selector as the primary route. **[Content: existing; label change needs WOA] [Change: none / small]**
- **Short start paths on the two audience landing pages:** for Olympians (register for OLY → e-mail address → find your NOA → subscribe), for NOAs (start-up guide and checklist → guide chapters → grants → directory entry). All destinations exist. **[Content: existing] [Change: design]**
- **Media path.** The live site has a /media address; the build's navigation does not show it. Whether a media entry point is needed, and with what content, is a WOA decision. **[Content: needs WOA] [Change: design]**
- **A second home-page action for NOA representatives** next to "Register for OLY" (for example Grants or NOA Guide, both existing page titles). **[Content: existing] [Change: design, small]**

### Gaps
- No quantitative study of call-to-action placement on news / content pages for associations was found; the placement advice rests on general eyetracking.
- No evidence on onboarding sequences for athlete or alumni bodies was found; the Marketing General onboarding data is gated.
- The live /media page was not opened.

---

## Translation and localisation for a global membership

### Takeaway
Surveys consistently show people prefer and act more readily on content in their own language, but the preference is not absolute, so limited translation effort should go to pages where someone has to act (register, apply, download a template) before the news archive. The site already has near-complete FR and ES news and two more languages of the start-up guide that are easy to miss.

### Cited Findings
- CSA Research, "Can't Read, Won't Buy – B2C" (2020; 8,709 consumers in 29 countries): 76% would choose the product with information in their own language; 40% will never buy from websites in other languages; 66% would still choose the cheaper product without own-language information (research firm; consumer purchases, not membership; snippet from CSA's own release) — [CSA Research, press release](https://csa-research.com/blogs-events/csa-in-the-media/press-releases/consumers-prefer-their-own-language)
- Flash Eurobarometer 313, "User language preferences online" (European Commission / Gallup; fieldwork 28 January – 1 February 2011; 13,752 internet users in the EU27 per the GESIS archive): 90% prefer to browse in their own language when given a choice; 55% at least occasionally use another language online; 44% feel they miss interesting information because pages are not in a language they understand (official survey; secondary sources; one write-up says 23 countries, conflicting with GESIS's EU27) — [GESIS archive record](https://search.gesis.org/research_data/ZA5473); [ProZ summary of the release](https://www.proz.com/translation-news/?p=28472)
- The IOC runs Career+ workshops in 16 languages and describes its helpline as available in over 70 (official; snippets) — [IOC (FR), Career+ Educators](https://olympics.com/cio/news/le-cio-renforce-son-soutien-a-la-transition-de-carriere-avec-17-nouveaux-educateurs-formes-athlete365-career); [IOC, World Mental Health Day 2023](https://www.olympics.com/ioc/news/world-mental-health-day-2023-there-is-no-health-without-good-mental-health)
- Site today: EN 685 stories, FR 658, ES 656; hreflang set on stories; the NOA start-up guide is also offered as Portuguese and Russian PDFs; the directory covers 114 countries — [review build, News](https://stellasdeutsch-dev.github.io/woa/news/); [review build, NOA Guide](https://stellasdeutsch-dev.github.io/woa/noas/noa-guide/)

### Inferences
Options mapped to the site:
- **Priority order when not everything can be translated:** (1) action pages and forms (OLY registration, Olympian.org e-mail, Grants and application documents); (2) NOA Guide chapters and the 40 templates; (3) directory and contact pages; (4) new news; (5) old news last. Checking which of the 40 guide documents exist in FR / ES is a first audit step. **[Content: existing for the audit; needs WOA for any new translation] [Change: structure]**
- **Surface the Portuguese and Russian start-up guide PDFs** with language-named links wherever the guide is introduced, and from the directory entries of countries using those languages. **[Content: existing] [Change: structure, small design]**
- **Stories with no FR / ES version:** decide between omitting them (current behaviour) and listing the English story in FR / ES lists. The second helps completeness but mixes languages; it should be a WOA decision. **[Content: existing] [Change: structure]**
- **Machine translation of the archive** would be new text published in WOA's name and needs WOA approval and review. **[Content: needs WOA] [Change: none]**
- **Language field at signup** so the newsletter can go out in the reader's language. **[Content: existing] [Change: design, small]**

### Gaps
- Both surveys are old (2011, 2020) and about consumers and general browsing; no study was found measuring local-language content against engagement in a membership or alumni body.
- No data on the language or country distribution of WOA's visitors or registered Olympians beyond the per-country OLY counts; choosing a fourth language would need analytics.
- The Eurobarometer primary PDF was not opened.

---

## Measuring: KPIs for an association site and cheap user research

### Takeaway
Measure completed tasks and unique people who acted, not page views: that is how both the CASE framework and the Top Tasks method define success. Three inexpensive studies cover the redesign: a top-task survey (100 responses minimum, 400 ideal), a tree test of the new structure, and usability tests with 5 people, or 3–4 per audience.

### Cited Findings
- Top Tasks method (Gerry McGovern, 2022): build a longlist (typically 200–400 candidate tasks from the site, search logs, most-visited pages, support requests), cut it with a group of 3–8 people to a shortlist of 50–80 tasks under 65 characters each, show the randomised list and let each respondent pick no more than five. 400+ responses is ideal, 100 the minimum; the survey runs 2–4 weeks and the whole project about 12 weeks. In the European Commission survey (over 107,000 voters) the top three tasks were the same after the first 30 voters as at the end. Follow-up measurement: success rate and completion time for each top task (practitioner) — [Smashing Magazine, 13 May 2022](https://smashingmagazine.com/2022/05/top-tasks-focus-what-matters-must-defocus-what-doesnt/)
- NN/g (Jakob Nielsen, 3 June 2012): 5 users for a qualitative usability test; at least 20 for a quantitative study; at least 15 per group for card sorting; with several audiences, 3–4 users per group if they overlap, about 5 if they differ (UX research firm) — [NN/g, How Many Test Users](https://www.nngroup.com/articles/how-many-test-users/)
- NN/g (Page Laubheimer, 6 August 2023, reviewed 19 August 2026): tree testing asks people to find items in a bare category hierarchy, with no design or content needed; use it to benchmark the current structure at the start of a redesign and to check a new one before building; metrics are success rate, directness and time on task; a few participants suffice for a qualitative run; tools named are Treejack and UserZoom (UX research firm) — [NN/g, Tree Testing](https://www.nngroup.com/articles/tree-testing/)
- CASE counts unique individuals per mode once a year, includes clicks, data updates, survey answers and attendance, and excludes opens and list membership; institutions are least confident in their communication-mode data (16.8% confident) (industry standard) — [CASE, Guidance Document 2026](https://www.case.org/system/files/media/inline/CASE_Insights_on_Alumni_Engagement_Guidance_Document_2026_.pdf); [CASE, 2025 Key Findings](https://cic.edu/wp-content/uploads/2026/07/CASE-Insights-on-Alumni-Engagement-2025-Key-Findingt.pdf)
- Higher Logic treats clicks as more reliable than opens because of privacy protection and bots (vendor; 2026; snippet) — [Higher Logic, benchmark insights for 2026](https://higherlogic.com/blog/association-email-benchmark-insights-for-2026)
- The site already holds one outcome metric: OLY registrations per country (21,370 across 114 entries) — [review build, NOA Directory](https://stellasdeutsch-dev.github.io/woa/noas/noa-directory/)

### Inferences
- A KPI set that fits the site's sections (my proposal, built from the frameworks above): OLY registrations per month and per country; Olympian.org e-mail requests; grant applications submitted per cycle and share of NOAs applying; downloads of the 40 guide documents; clicks on NOA contact details in the directory; best-practice submissions; newsletter signups and click-through to the site; share of visits that reach a programme page from a story; internal searches with no result; returning visitors; language split; success rate and time for the top five tasks, re-measured after launch.
- Cheap research plan: (1) top-task survey sent through the 114 NOA contacts and the OLY mailing list, with separate results for Olympians and NOA officers; (2) tree test of the current and proposed navigation with the same audiences; (3) usability test with 3–4 Olympians and 3–4 NOA officers on the top tasks, in at least two languages.
- All of this needs analytics on the production site and access to WOA's mailing list. **[Content: needs WOA] [Change: technical for event tracking; none for the research]**

### Gaps
- NN/g's tree-testing article gives no participant number for a quantitative tree test; no sourced figure is offered here.
- No published KPI benchmark for association websites (task success, download or registration conversion) was found, so targets would have to come from WOA's own baseline.

---

## Impact and transparency content: annual reports, impact numbers, governance documents and trust

### Takeaway
In the main UK survey, the three strongest drivers of trust are that money reaches the cause, that the organisation demonstrably makes a difference, and that it is easy to see what was raised and how it was spent; 45% of people would check an organisation's own website. WOA already has the documents that answer these questions, but two of them can only be found through old news stories.

### Cited Findings
- Charity Commission for England and Wales, "Public trust in charities 2026" (BMG Research; published 8 July 2026; 4,681 online respondents, fieldwork 6–9 January; three focus groups with 17 participants): mean trust 6.5 out of 10, unchanged from 2024 and 2025; 57% high trust, 32% medium, 11% low (9% in 2024); charities rank second to doctors (7.1) (official research) — [GOV.UK, Public trust in charities 2026](https://www.gov.uk/government/publications/research-into-public-trust-in-charities-and-research-with-charity-trustees-2026/public-trust-in-charities-2026)
- Same study, share selecting each factor as important to trust: most of the money raised is spent on the cause 55%; the charity makes a real difference by achieving its stated purpose 51%; it is easy to see how much was raised and how it was spent 40%; high ethical standards 29%; being a voice for its people or cause 27%; keeping people safe 21%; it is clear who runs the charity and is responsible for decisions 20%; listening to feedback 18%; range of backgrounds and skills among those running it 13% — [GOV.UK, Public trust in charities 2026](https://www.gov.uk/government/publications/research-into-public-trust-in-charities-and-research-with-charity-trustees-2026/public-trust-in-charities-2026)
- Same study: to check a charity, 52% would look at the register, 45% at the charity's website, 31% for a charity number; focus-group participants favoured charities that are transparent about finances and send regular updates or newsletters showing clear impact; low visibility of impact, high executive pay and poorly explained overheads lower trust — [GOV.UK, Public trust in charities 2026](https://www.gov.uk/government/publications/research-into-public-trust-in-charities-and-research-with-charity-trustees-2026/public-trust-in-charities-2026)
- The Commission's 2026 commentary names information on how money is spent as the most important factor in public trust (official; snippet) — [Charity Commission blog, 13 July 2026](https://charitycommission.blog.gov.uk/2026/07/13/measuring-public-trust-in-charities-why-the-research-matters/)
- Stanford's credibility guidelines include keeping content visibly current; the list is also generally cited for a guideline on showing a real organisation behind a site, which I did not re-verify in this session (academic; 2002; snippet) — [Stanford Guidelines for Web Credibility](https://credibility.stanford.edu/guidelines)
- Site today: About links "Strategic Plan 2021-2024" and "WOA Constitution"; the financial audit reports 2019–2023 are linked only from a news story headed "Another 5 years of clean financial audits for WOA"; the IOC–WOA Joint Declaration (January 2026) only from its news story; no annual report was found; impact figures on the site are scattered (100,000+ living Olympians, 108 NOAs, 21,370 OLY registrations in directory data, "Thirty projects from 25 countries" in the 2024 grants story, "3000+" on the Health Study page) — [review build, About](https://stellasdeutsch-dev.github.io/woa/woa/about/); [story 1924](https://stellasdeutsch-dev.github.io/woa/news/1924/another-5-years-of-clean-financial-audits-for-woa/); [review build, Best Practices](https://stellasdeutsch-dev.github.io/woa/best-practices/); [review build, Health](https://stellasdeutsch-dev.github.io/woa/olympians/health/)

### Inferences
Options mapped to the site:
- **One governance and documents block on About** listing what already exists with a document icon and year: Constitution, Strategic Plan, financial audit reports 2019–2023, IOC–WOA Joint Declaration, plus a link to Leadership (who is responsible). Document titles are taken from the existing links and story headlines. **[Content: existing] [Change: design, small]**
- **Impact figures in one place**, each linked to the page or dated story it comes from so every number is traceable and dated. Only numbers already published can be used; totals such as grants awarded per year or money distributed would have to be supplied by WOA. **[Content: existing for published numbers; needs WOA for totals] [Change: design]**
- **Grants as the "where the money goes" evidence:** list funded-project stories by year and country under the Grants page (taxonomy option above); this is the closest existing material to the top two trust drivers. **[Content: existing] [Change: design]**
- **Annual report or yearly summary.** None exists on the site; producing one is WOA's work. **[Content: needs WOA] [Change: none until it exists]**
- **Current strategic plan.** The linked plan covers 2021–2024; WOA should say whether a newer one exists. **[Content: needs WOA] [Change: none]**

### Gaps
- The Charity Commission study is about the UK public and donor charities; WOA's audiences are Olympians, NOAs and Olympic partners, and no trust research for sport or membership bodies was found.
- The study does not test annual reports, accounts or websites directly, and no experiment was found showing that publishing governance documents raises trust; the link is inferred from stated drivers.
- Other charity-sector trust studies (for example US or international donor-trust surveys) were not retrieved.
