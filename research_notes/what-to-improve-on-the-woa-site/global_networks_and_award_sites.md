# Global federated networks (non-sport) and award-winning institutional sites: features the WOA redesign lacks

Scope and method. Pages were opened on 1 December 2026 (WebFetch, or a real browser tab where the site refuses plain fetches). Only what was seen on a page is listed, with its URL. "WOA baseline" lines describe the redesign at https://stellasdeutsch-dev.github.io/woa/ as fetched the same day. Tags used in the Inferences lists: **[existing]** = can be built from content WOA already has; **[needs WOA data]** = staff must supply new content or data; **[structure]** = structure/functionality only; **[visual]** = changes the visual design. Agency or vendor sources are marked as such.

## 1. "Find your national body / chapter": locators, maps, country pages, world site vs national sites

### Takeaway
The strongest federations give every national member its own page on the world site (key numbers, leaders, contacts, latest news, documents, link out), and say openly what status each member has. WOA's directory is one long page with search and A–Z letters, no per-country pages, no region filter, no map and no membership status.

### Cited Findings
**WOA baseline**
- The NOA Directory is a single page with a search field and A–Z letter buttons; each entry shows country, NOA name, "Number of Olympians registered for OLY", address, phone, email, website and president. The page HTML has no links to per-country pages (only /noas/grants/, /noas/noa-directory/, /noas/noa-guide/). — [WOA NOA Directory](https://stellasdeutsch-dev.github.io/woa/noas/noa-directory/)
- The home page says "There are 108 National Olympians Associations (NOAs)", while the OLY page shows "114 NOAs" next to "Number of Olympians registered for OLY 21,370". — [WOA home](https://stellasdeutsch-dev.github.io/woa/); [WOA OLY page](https://stellasdeutsch-dev.github.io/woa/olympians/oly/)

**IFRC (191 National Societies)**
- The directory page is titled "Where we work" and has two dropdowns, "Select a region" and "Select a country", above an interactive Mapbox map; the intro reads "find useful contact information and the websites for all 191 Red Cross and Red Crescent Societies" and says regional-office details sit in tabs. — [IFRC National Society directory](https://www.ifrc.org/national-societies-directory)
- Each society has its own page. Kenya's shows, in order: four key numbers ("47 Branches", "71 Local units", "708 Staff", "265,839 Volunteers"); "Latest news" (each item labelled Article / Statement / Press release with date) and "View more news and press releases"; "Key documents" (date, "PDF (1.9 MB)", document type, title); "Contacts" (postal address, phones, email, "website", "Volunteer with us", names of Governor and Secretary General); links to "IFRC GO" and "IFRC Network Databank". — [IFRC – Kenya Red Cross Society](https://www.ifrc.org/national-societies-directory/kenya-red-cross-society)

**ISO (177 members)**
- The Members page first explains the three membership categories in plain bullets ("Full members (or member bodies)", "Correspondent members", "Subscriber members" and what each may do), then shows a map with a three-colour legend and a disclaimer about boundaries, then a table "Filter: All members[177]" with columns Country/Territory, Acronym, Membership, TC Participation, PDC Participation. It also has the line "Do you represent an ISO member? Log in." — [ISO – Members](https://www.iso.org/about/members)
- A member page (DIN, Germany) shows "Membership: Member body", a description of the body, postal address, phone, fax, e-mail, "DIN Website", "DIN Webstore", participation counts ("132 Secretariat", "735 Participating Member", "55 Observing Member") and a "DIN in the news" list of ISO news items. — [ISO – DIN](https://www.iso.org/member/1511.html)

**Transparency International (100+ chapters)**
- The chapters page says "more than 100 chapters" and offers a "Select a country" control with a country list. — [TI – Our national chapters](https://www.transparency.org/en/our-national-chapters)
- A country page (Kenya) has breadcrumb Home > Countries > Kenya, a "Select a different country" list, then a chapter box with the line "Reaccreditation concluded 08 / 2024", address, telephone, email, website and a "Report corruption" button; then country data blocks (CPI score 30/100, rank 130/182, a "Score changes 2012 - 2025" chart); then "Our activity in Kenya" split into News, Projects, Publications and Blog posts. — [TI – Kenya](https://www.transparency.org/en/countries/kenya)

**Amnesty International**
- The Countries page is an A–Z index plus "Explore by region" with subregions; no map. — [Amnesty – Countries](https://www.amnesty.org/en/countries/)
- A country page (France) has an in-page menu "Overview / News / Urgent Actions / Research", a "View other countries in" selector, an overview taken from the annual report with buttons "View Report - France" and "View the full report", a "Media Enquiries" block, and an "Our Offices" block with "Section office", "Address", "Phone", "Website", "Go to section website" and "View all contact info". — [Amnesty – France](https://www.amnesty.org/en/location/europe-and-central-asia/western-central-and-south-eastern-europe/france/)

**ICOM (museums)**
- "Committees' directory" lists "List of committees (201)" with six type filters under "Filter by :" (National Committees, Affiliated Organisations, Regional Alliances, Standing Committees, International Committees, Working Groups) and a search; each committee has its own page. — [ICOM – Committees' directory](https://icom.museum/en/network/committees-directory/)
- A committee page (ICOM France) shows only "Type", "Chair", "Contact email" and a "Go to website" link. — [ICOM France](https://icom.museum/en/committee/icom-france/)

**Scouting and Guiding**
- WOSM "Scouting Worldwide" ("Our 176 Member Organizations") is an alphabetical list of countries as accordions; each shows logo, organisation name, a type tag ("NSO", "NSA", "NSO Federation", "Associated Entity", "NSO Special Case"), address, phone, website, email; no map, filter or per-country page. — [WOSM – Scouting Worldwide](https://www.scout.org/where-we-work/scouting-worldwide)
- WAGGGS "Our World" ("11.5 million girls and young women in 154 countries across our five regions") goes region cards → letter index → member page. A member page (Albania) shows member type ("Associate Member"), "Number of Girl Guides in 2018" (552), "Girls only", the Promise and Law in the national language and English, motto, vision, contact and a history section "Development of the Movement". — [WAGGGS – Our World](https://www.wagggs.org/en/our-world/); [WAGGGS – Europe member organisations](https://www.wagggs.org/en/our-world/europe-region/member-organisations/); [WAGGGS – Albania](https://www.wagggs.org/en/our-world/europe-region/member-organisations/albania/)

**Other federations**
- World YMCA directory: region tabs (World, Africa, Asia Pacific, Europe, Latin America & Caribbean, Middle East, North America); each region card shows "Regional HQ (Area Alliance)" city, "National Movements:" count and "View all countries and associations"; a country page (Albania) carries only "Our website" and social links. Regional counts on the page add up to 119 against a stated "120 countries". — [World YMCA – Where we are](https://www.ymca.int/where-we-are/); [YMCA Europe list](https://www.ymca.int/directory/region/europe/); [YMCA Albania](https://www.ymca.int/countries/albania/)
- ICC lists national committees in one table (name, "Region", "Address", "Contact") under a map image; several rows read "Under review/re-organisation" with a headquarters contact instead; a link "Access to NC Connect" leads to a separate members' workspace. — [ICC – National committees](https://iccwbo.org/national-committees/)
- UNICEF "Where we work" groups countries under six regions (each with "Visit region site"), has a "Search by country or territory" box, and lists "UNICEF's National Committee countries" as a separate group linking to separate national domains; it explains the difference between country offices and National Committees in the intro. — [UNICEF – Where we work](https://www.unicef.org/where-we-work)
- MSF "Where we work" has a "List View" / "Map View" switch, six region tabs and a "Topic" filter; a separate list "Our offices around the world" links to 41 national association sites. — [MSF – Where we work](https://www.msf.org/where-we-work)
- Wikimedia affiliates page states counts by type (chapters 40, thematic organizations 2, user groups 143) and dates its map: "As of 19 September 2025". — [Meta-Wiki – Wikimedia movement affiliates](https://meta.wikimedia.org/wiki/Wikimedia_movement_affiliates)
- Teach For All network partners: "Map View" / "List view" tabs; card = logo, name, website link, CEO name, country; headline block "Our Network in 2026": 63 "Partners", 14,500 "Participants", 1.5 "Million students", 113,000 "Alumni". — [Teach For All – Network partners](https://teachforall.org/network-partners)
- Toastmasters "Find a Club": keyword, radius, meeting day and AM/PM checkboxes, "Club Status" checkboxes with a legend ("Online attendance accepted", "Prospective club", "Restricted; eligibility criteria exist"), plus "CSV" and "XLS" export of results. — [Toastmasters – Find a Club](https://www.toastmasters.org/find-a-club)
- NPCA (returned Peace Corps volunteers) directory: category dropdown (Affinity, Cause-Related, Country of Service, Geographic, Workplace Groups) plus search/reset; card = logo, name, one-line description. — [NPCA – Affiliate Group Directory](https://www.peacecorpsconnect.org/affiliate-groups-directory)
- Fulbright Association: "54 local chapters in 38 states", listed by state; each entry has website, social links, chapter email and the leader's name and title. — [Fulbright – Chapters](https://fulbright.org/chapters/)
- Chevening alumni groups are found through a "Your country/territory" → "Select country" dropdown. — [Chevening – Alumni groups](https://www.chevening.org/alumni/alumni-groups/)
- Peace Corps "Where We Serve": region dropdown, each country tile shows region and live status ("3 open opportunities" / "No open opportunities"), and a button "Past countries we've served". — [Peace Corps – Where We Serve](https://www.peacecorps.gov/what-we-do/where-we-serve/)

### Inferences
- **A page per NOA** (IFRC / ISO / TI model): numbers, president, contacts, website, then "Latest news from this NOA" and "Best practices from this NOA". News and best-practice cards already carry country matching in the redesign, so the lists can be generated. **[existing] [structure]** (new page template, same visual language).
- **Region filter on the directory** (continental associations) next to the A–Z letters, as in YMCA, ICOM, UNICEF. **[existing if region is known per NOA; otherwise needs WOA data] [structure]**
- **Membership / status line per NOA** ("Reaccreditation concluded 08 / 2024" at TI; "Under review/re-organisation" at ICC; "NSO / NSA" tags at WOSM; "Interim" already appears in WOA's Afghanistan entry). **[needs WOA data] [structure]**
- **Explain what an NOA is and how it relates to WOA and the NOC right above the directory**, as ISO does with its three categories and UNICEF with offices vs committees. Text already exists in the NOA Guide overview. **[existing] [structure]**
- **Key numbers per NOA** beyond OLY registrations (year founded, number of members) as on IFRC and WAGGGS pages. **[needs WOA data] [structure]**
- **Dated counts and one figure site-wide**: Wikimedia dates its map; WOA currently shows both 108 and 114. **[existing] [structure]**
- **Map**: IFRC and MSF use interactive maps; this is a visual addition. A restrained version is a static world map or simple region tabs with counts (YMCA). **[existing] [visual]**
- **Downloadable directory** (CSV/XLS, Toastmasters). **[existing] [structure]**

### Gaps
- Lions Clubs and Kiwanis club locators could not be opened (Cloudflare block on fetch and no retry in browser); ESN sections map and Ashoka fellows search showed a bot-verification screen; Save the Children and WWF office lists returned 403. Not described.
- IEEE geographic activities page returned empty content; ACM chapters not checked.
- UNESCO's "Directory of National Commissions" list page (https://www.unesco.org/en/national-commissions/list) was not opened; only the landing page was seen.
- The individual Peace Corps country page returned HTTP 429 and is not described.

## 2. Onboarding by audience: task-based entry points, "start here", wizards

### Takeaway
Sites that serve several audiences name them in the navigation ("Info For …") and turn multi-step processes into numbered steps with requirements, fees and documents stated up front. WOA's menu is organised by section (WOA, Olympians, NOAs, News) with one task button, "Register for OLY".

### Cited Findings
- WOA baseline: header items are WOA, Olympians, NOAs, News, a language switch and one call to action, "Register for OLY"; the home page repeats the three section blocks. — [WOA home](https://stellasdeutsch-dev.github.io/woa/)
- Peace Corps footer has an "Info For" group: "Returned Volunteers", "Current Volunteers", "Educators and Students"; the menu also has "For Family and Friends", "Find the Right Fit", "Before You Apply Checklist", "The Application Process", "Eligibility and Core Expectations", "Connect With a Recruiter", "Log in/check status". — [Peace Corps home](https://www.peacecorps.gov/)
- Peace Corps "Before You Apply Checklist" is a numbered list of seven items ("1. Customize your resume" … "7. Submit Peace Corps history documents") with accepted file formats and limits ("4,000 characters maximum", "3 references"). — [Peace Corps – Before You Apply Checklist](https://www.peacecorps.gov/how-to-apply/preparing-to-apply/before-you-apply-checklist/)
- Toastmasters "Start a Club" is three steps (Get Support/Learn More → Complete Application → Recruit and Market) with requirements on the page: 20 prospective members, charter fee $125 USD, new member fee $25 USD, dues $72 USD per member every six months; buttons "Connect with a nearby leader" and "Start application". — [Toastmasters – Start a Club](https://www.toastmasters.org/start-a-club)
- NPCA "How to Become an Affiliate" has four steps (expression of interest by email → formal application with form and signed agreement → acknowledgement → board committee review), a "Criteria and Requirements" list (annual and financial report, data sharing, link back to NPCA), and states that applications are reviewed on a rolling basis with quarterly board approval. — [NPCA – How to become an affiliate](https://www.peacecorpsconnect.org/how-to-become-an-affiliate)
- Wikimedia "Chapters/Creation guide" has sections phrased as questions ("Why should we apply?", "What are the eligibility requirements?", "We have been approved, what should we do next?"), ten numbered steps ("Step 1: Gather the people" … "Step 10: Register with the authorities"), six eligibility requirements (e.g. at least 10 active contributors, two years of activities), named contacts, a bylaws guideline, translation status per language, and "last edited 27 December 2025". — [Meta-Wiki – Chapter creation guide](https://meta.wikimedia.org/wiki/Wikimedia_chapters/Creation_guide)
- Fulbright Association menu item "Chapter Resources" has "General Resources" and "Starting a Chapter". — [Fulbright – Chapters](https://fulbright.org/chapters/)
- Rijksmuseum has a "Go to" list of audiences and needs: "Practical information", "Families and children", "Groups", "Friends", "Education & Schools", "Accessibility", "Press". — [Rijksmuseum](https://www.rijksmuseum.nl/en)
- GOV.UK "Step by step navigation": numbered steps that expand, "and"/"or" between steps, shown as a standalone page and as a sidebar on every page in the journey; to be used when "the journey has a specific start and end point" and order matters. — [GOV.UK Design System – Step by step navigation](https://design-system.service.gov.uk/patterns/step-by-step-navigation/)
- GOV.UK "Check a service is suitable": "Ask users questions to help them work out if they can or should use your service", then a results page that says whether they are eligible and what to do if not; not needed when rules are simple enough for the start page. — [GOV.UK Design System – Check a service is suitable](https://design-system.service.gov.uk/patterns/check-a-service-is-suitable/)
- GOV.UK "Complete multiple tasks" (task list): groups of tasks with statuses such as Completed, Incomplete/Not yet started, "Cannot start yet". — [GOV.UK Design System – Complete multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/)

### Inferences
- **"Information for" row** (Olympians / NOA leaders / NOCs and partners / media) in the footer or on the home page, each leading to a short "start here" page that only links to existing pages. **[existing] [structure]**
- **"Start an NOA" as a numbered step page** in HTML: WOA already has the "NOA start-up guide" and "NOA checklist" as PDFs; the steps and requirements can be lifted from them (Wikimedia / Toastmasters / NPCA layout). **[existing] [structure]**
- **"Before you register for OLY" checklist** above the form (what you need, who may register, what happens next), Peace Corps style; the page already says the form "cannot be done on behalf of someone else". Wording of what happens after submission must come from WOA. **[partly existing; needs WOA data for timings] [structure]**
- **Step-by-step for the grant route** "Olympian → NOA → WOA" (the grants page already draws this chain): numbered steps with links to the form, the criteria and the dates, reused as a small sidebar on the grants page and the Project Delivery chapter. **[existing] [structure]**
- An eligibility question wizard is not needed for WOA grants: by the GOV.UK rule, simple rules belong on the start page, and WOA's rules are three bullets.

### Gaps
- Lions and Kiwanis member/leader entry points could not be read (blocked).
- No published evidence was found comparing audience-based and topic-based menus on these sites.

## 3. Resource libraries and toolkits for chapters

### Takeaway
Federations present chapter resources as a filterable library where every item shows type, date, file format and size, and they date their guidance pages. WOA's NOA Guide has seven HTML chapters with templates and four PDFs, but no single list of all downloads, no file size or date on items, and guide PDFs in Portuguese and Russian that sit outside the site's three languages.

### Cited Findings
- WOA baseline: NOA Guide overview links chapters (Member Engagement, Branding & Marketing, Project Delivery, Leadership & Governance, Finance Management, Stakeholder Engagement, Best Practices) and PDFs "NOA checklist", "NOA start-up guide", a Portuguese guide and a Russian guide; it also links woa_strategic_plan_2017_2020.pdf and woa_constitution_2015_en.pdf. — [WOA NOA Guide](https://stellasdeutsch-dev.github.io/woa/noas/noa-guide/)
- IFRC "Documents": filters "From" / "To" dates, "Countries", "Categories"; each item shows date, "PDF (21.94 MB)", title and "Read more"; paginated. — [IFRC – Documents](https://www.ifrc.org/documents/all)
- Transparency International publications: "Filter publications" by Type (Report, Policy paper, Position paper, Working paper, Toolkit, Case studies collection, Annual Report, National Integrity System assessment, Strategy), Year (2026–2001) and Priority (17 topics); a "Spotlight publications" block above the list; cards show cover, title, date, summary; 19 pages. — [TI – Publications](https://www.transparency.org/en/publications)
- WOSM Services: described as a "one-stop shop" for National Scout Organizations with headline numbers "83% Member Organizations supported since 2018", "700+ Resources available", "950+ Services delivered since 2018"; NSOs can request online or in-person support through a platform ("Discover the WOSM Services Platform"); 13 service areas. — [WOSM – WOSM Services](https://www.scout.org/what-we-do/member-organizations/wosm-services)
- WAGGGS Resources: "Find documents, toolkits, statements and more."; listing links carry filter parameters resource_type, resource_topic, language and search; cards show thumbnail, title and short description. — [WAGGGS – Resources](https://www.wagggs.org/en/resources/)
- ICOM Resources is split into named collections: "Red Lists Database", "Standards and guidelines" (Code of Ethics, Museum Definition, Object ID, Declarations and statements, ICOM Resolutions), "Institutional Documents", "Documentation and Archives", "Online library". — [ICOM – Resources](https://icom.museum/en/resources/)
- Wellcome scheme pages have an "On this page" jump list and "Print this page". — [Wellcome – Career Development Awards](https://wellcome.org/research-funding/schemes/wellcome-career-development-awards)
- Canada.ca pages carry "Date modified:" (seen: 2026-02-13) and a "You are here:" breadcrumb. — [Canada.ca design system](https://design.canada.ca/)
- Gates Foundation labels PDFs with size and length, e.g. "2007 Annual Report (PDF, 4.1 MB, 49 pages)". — [Gates Foundation – Annual reports](https://www.gatesfoundation.org/about/financials/annual-reports)
- Wikimedia's guide shows translation completeness per language and its last-edited date. — [Meta-Wiki – Chapter creation guide](https://meta.wikimedia.org/wiki/Wikimedia_chapters/Creation_guide)

### Inferences
- **One "All templates and documents" list for the NOA Guide** with filters by chapter, type (template / guide / policy) and language. The files already exist across the six chapters. **[existing] [structure]**
- **File facts on every download**: format, size, pages, language (the project rule already puts a document icon before each file; this adds "PDF, 1.2 MB, 12 pages"). **[existing] [structure]**
- **"Last updated" on guide chapters and on key documents**; the linked strategic plan is "2017–2020" and the constitution is dated 2015, which a date label would make explicit. Dates and whether newer versions exist must come from WOA. **[needs WOA data] [structure]**
- **Language availability shown per document** ("also in Português, Russian"), as Wikimedia does per language. **[existing] [structure]**
- **Headline numbers for NOA support** (grants awarded, NOAs supported) in the WOSM Services manner. **[needs WOA data] [structure]**
- **Group governing documents** (constitution, strategic plan, code of conduct, terms) in one "Institutional documents" list, as ICOM does. **[existing files; completeness needs WOA] [structure]**

### Gaps
- Scout "Treehouse" resource hub returned 403; its filters and cards are not described.
- No site was found that shows visible version numbers on toolkits; versioning practice was not verified anywhere.
- No published usage data comparing HTML guides with PDFs was found for these organisations.

## 4. Grants: programme cards, eligibility, timelines, funded-project databases

### Takeaway
Funders present each programme with an at-a-glance box, separate "who can / can't apply" lists, weighted assessment criteria, a dated timeline with open/closed status, and a searchable record of what was funded. WOA's grants page already has categories, dates, eligibility and criteria on one page, but no status of the current round, no list of funded projects, and no per-programme reporting.

### Cited Findings
- WOA baseline: one Grants page with two categories ("NOA Development – $1,000USD grants per annum", "Service to Olympians / Service to Society - Up to $5,000USD grants per annum"), an "Important Dates" list of four dated steps, eligibility bullets and three assessment headings (Impact, Values, Project Design / Delivery). Funded projects appear only as news (e.g. "30 Olympian-led projects awarded WOA Grants … Thirty projects from 25 countries"). — [WOA Grants](https://stellasdeutsch-dev.github.io/woa/noas/grants/); [WOA Best Practices](https://stellasdeutsch-dev.github.io/woa/best-practices/)
- Wellcome "Find a funding opportunity": filters for career stage, strategic programme, Frequency ("Annual", "Apply anytime", "One-off") and Status ("Open to applications", "Apply anytime", "Closed to applications"); sort "Deadline (soonest)"; each card lists career stage, administering organisation location, funding duration, funding amount, frequency, co-applicants. — [Wellcome – Schemes](https://wellcome.org/research-funding/schemes)
- Wellcome scheme page order: "Scheme at a glance" box → "Who can apply" → "Who can't apply" → "Is your research right for this scheme?" → "How applications are assessed" with weights (research proposal 50%, skills and experience 25%, research environment 25%) → "Research costs we'll cover" and "What we don't offer" → "How to apply" with "How long it takes to apply" and a four-step application process → "Key dates" as a numbered timeline with "Open round" / "Closed round" labels → "Contact us". — [Wellcome – Career Development Awards](https://wellcome.org/research-funding/schemes/wellcome-career-development-awards)
- Wellcome "Funded grants": "Showing 1-20 results of 5300", keyword search, filters by programme, scheme, country, income group, subject area and organisation; "Sorted by last updated"; each row shows scheme and year, title, people and institutions. — [Wellcome – Funded grants](https://wellcome.org/research-funding/funding-portfolio/funded-grants)
- Gates Foundation "Committed grants": keyword search; filters by year awarded (1994–2026), division, grant topic, region served, grantee country/state/city; each row shows grantee, division, date, region served, "Committed amount", "Grant topic", "Duration (months)", "Grantee location"; sortable; "1 – 10 of 42,796"; "Download results" and full spreadsheet; "Date last updated Dec 1, 2026". — [Gates Foundation – Committed grants](https://www.gatesfoundation.org/about/committed-grants)
- Open Society Foundations: open opportunities list with Region and Type filters, sort by Deadline or Name, a "Hide closed grants" control and a per-item line "DEADLINE: Passed"; the page says most grants go to organisations approached directly. Awarded grants: "20566 Grants Found", filters "Amount Region Year", each grant shows grantee, year, amount, "Description", "Term", "Region", "Funder". — [OSF – Grants](https://www.opensocietyfoundations.org/grants); [OSF – Awarded grants](https://www.opensocietyfoundations.org/grants/past)
- IFRC presents its three funds for National Societies as three cards with one-paragraph descriptions and "Learn more" (Capacity Building Fund, National Society Investment Alliance, Empress Shôken Fund) and one contact address. — [IFRC – Funds for National Society development](https://www.ifrc.org/our-work/national-society-development/funds-national-society-development)
- IFRC Capacity Building Fund page sections: "About", "The seven pillars", "CBF Value Propositions" (Demand Driven, Available 24/7, Agile mechanism, No competition, Successive injections), "Who is eligible to benefit from CBF support?", "How is CBF managed and resourced?", "CBF in figures (As of End of 2025)", a video, and annual fund reports for 2025, 2024, 2023 and 2021-2022. — [IFRC – Capacity Building Fund](https://www.ifrc.org/our-work/national-society-development/funds-national-society-development/capacity-building-fund)
- IFRC Empress Shôken Fund page: status paragraph "The 106th call for applications in now open!" with deadline "31 December 2026, midnight (CET)" and a contact email; sub-pages "Funding announcements" ("projects selected for support in 2026 and previous years"), "How can National Societies apply?", "History of the Fund"; cumulative figures ("more than 15 million Swiss francs have been allocated to 171 National Societies"; first grant 1921). — [IFRC – Empress Shôken Fund](https://www.ifrc.org/our-work/national-society-development/funds-national-society-development/empress-shoken-fund)
- WOSM "Grants and Funding" lists two routes as blocks with "Learn more": the Messengers of Peace Support Fund (with a guideline for applicants) and a fee-free "Scout Donation Platform" for crowdfunding. — [WOSM – Grants and Funding](https://www.scout.org/what-we-do/member-organizations/grants-and-funding)
- Obama Foundation programmes page shows a status banner: "Applications for the Obama Leaders Program are currently open!" with the deadline "12 p.m. CT on December 4, 2026" and "Apply Now". — [Obama Foundation – Programs](https://www.obama.org/programs/)

### Inferences
- **Round status at the top of the grants page** ("Applications open until 30 June 2026, 17:00 CET" / "Closed — results in July"), computed from the dates already on the page. **[existing] [structure]**
- **"At a glance" box per grant** (amount, who applies, when, how long the project may run) and the page split into the Wellcome order: who can apply / who can't / how applications are assessed / how to apply / key dates. All facts are already on the page. **[existing] [structure]**
- **Funded projects list by year and country** ("Funding announcements" at IFRC, databases at Wellcome / Gates / OSF): year, NOA, project title, grant type, short description, link to the story. Some of this can be assembled from existing news (e.g. the 2024 "30 projects from 25 countries" story); a complete list needs WOA records. **[partly existing; needs WOA data] [structure]**
- **Cumulative figures with an "as of" date** ("CBF in figures (As of End of 2025)"; ESF's "171 National Societies"): total grants, NOAs funded, countries. **[needs WOA data] [structure]**
- **Assessment weights**: WOA lists three criteria without weights; Wellcome publishes 50/25/25. **[needs WOA data] [structure]**
- **"What we don't fund" list** next to eligibility. **[needs WOA data] [structure]**
- A funded-project map is a visual addition; a table with country flags (already used on best-practice cards) is the restrained version. **[visual optional]**

### Gaps
- Ford Foundation grants database showed a human-verification gate and was not read. The EU Funding & Tenders portal was not checked. Olympic Solidarity skipped per brief.
- No site in this set shows an applicant-facing "application status" tracker on the public site; Peace Corps only links to "Log in/check status" behind login.
- IFRC's "Funding announcements" sub-page URL guessed from the menu returned 404; its layout is not described.

## 5. Impact and storytelling: data, annual reports as web pages, long-form

### Takeaway
Leading organisations publish the annual report as a web page with anchors, a few large sourced figures and a PDF alongside, and they label story formats and series. WOA has strong raw material (Health Study figures, OLY counts, Olympians for Life) but no annual or impact report page, and news has no formats or series.

### Cited Findings
- WOA baseline: figures appear on the home page ("100,000+ living Olympians", "108 National Olympians Associations"), the OLY page ("21,370", top-ten countries) and the Health page ("3000+ retired Olympians", "131 countries", "57 Olympic sports", injury percentages); the home page HTML contains no occurrence of "annual report". — [WOA home](https://stellasdeutsch-dev.github.io/woa/); [WOA Health](https://stellasdeutsch-dev.github.io/woa/olympians/health/)
- MSF International Activity Report 2025 is a single long web page with anchor links (Foreword, Year in Review, Feature articles, Country by country, 2025 in figures), four languages, three headline figures (17,071,300 outpatient consultations; 405,000 births assisted; 2,941,600 emergency room admissions), share/print buttons and "Download PDF"; it contains a two-item feature carousel. — [MSF – International Activity Report 2025](https://www.msf.org/international-activity-report-2025)
- MSF "Reports and finances" shows a radial chart from the 2025 International Financial Report (79% social mission, 16% fundraising, 5% management and general administration), states that individual donors and private institutions gave 98% of the "€2.6 billion raised" in 2025, and lists financial-report PDFs back to 2004 and activity reports back to 92/93, with a warning that older documents may contain outdated language. — [MSF – Reports and finances](https://www.msf.org/reports-and-finances)
- Gates Foundation annual reports: 2013–2025 are web pages, 1998–2012 are PDFs labelled with size and page count. — [Gates Foundation – Annual reports](https://www.gatesfoundation.org/about/financials/annual-reports)
- Chevening impact page: three figures ("140+" countries and territories, "22" current or former heads of state or government, "15%" in prominent government positions), "Our latest impact report" (2023-2024) and "Explore past impact reports" for three earlier years. — [Chevening – Impact](https://www.chevening.org/impact/)
- Wellcome Collection labels each story with a format ("Long read", "Photo story", "In pictures", "Short film") and series membership ("Part of Inside our collections"). — [Wellcome Collection](https://wellcomecollection.org/)
- TED Fellows directory page carries impact counts (200M people impacted annually, 451M TED Talk views, 234 businesses launched). — [TED Fellows – Directory](https://fellows.ted.com/directory)
- Transparency country pages state the edition next to each figure (Global Corruption Barometer figures marked as from the Africa 2019 edition). — [TI – Kenya](https://www.transparency.org/en/countries/kenya)

### Inferences
- **"WOA in numbers" page with source and date under every figure** (OLY registrations as of date; NOAs; grants; Health Study). Most numbers are already on the site; dates and sources need confirming. **[existing + needs WOA data for dates] [structure]**
- **Annual review as a web page** with anchors and a PDF beside it (MSF / Gates model). Whether WOA publishes an annual report at all was not seen on the redesign. **[needs WOA data] [structure]**
- **Format and series labels on news** ("Olympians for Life", "NOA story", "Grant project", "WOA announcement"); series pages gather the parts. Labels can be assigned from existing titles and sections. **[existing, with editorial tagging] [structure]**
- **Health Study as a sourced data story**: figures are already there; add study year, sample and link to the publication, as TI does per figure. **[needs WOA data for citation] [structure]**
- The MSF carousel and heavy scroll effects are not needed; a static list of two features does the same job.

### Gaps
- Wikimedia Foundation annual report page returned 404; IFRC "Annual Report" (footer link) not opened; UNDP home shows a "Global impact" block with numbers 132, 100, 816.2 and $867, but their labels were not captured, so they are not quoted as findings.
- No measured results of annual-report-as-web-page formats were found.

## 6. History, heritage, people: timelines, archives, registers, anniversaries

### Takeaway
Honours and fellowship bodies treat people as a searchable register with one page per person and standard fact fields; federations list past leaders and explain their archives. WOA has a history timeline and leadership bios, but no register of past presidents, Olympians for Life awardees or Forum editions as data.

### Cited Findings
- WOA baseline: About has "Introduction / History / Mission / Vision / Goals / Values"; Leadership lists founder, patron, honorary president, president and Executive Committee with bios; Olympians for Life is grouped by Games (Paris 2024 … Rio 2016). — [WOA About](https://stellasdeutsch-dev.github.io/woa/woa/about/); [WOA Leadership](https://stellasdeutsch-dev.github.io/woa/woa/leadership/); [WOA Olympians for Life](https://stellasdeutsch-dev.github.io/woa/olympians/olympians-for-life/)
- Nobel "All Nobel Prizes": one sentence of totals ("awarded 639 times to 1,036 people and organisations"), two dropdowns (category; decade from "2026 - 2020" to "1909 - 1901"), "Load more"; each entry shows prize, year, names and the motivation in quotation marks. — [Nobel Prize – All Nobel Prizes](https://www.nobelprize.org/prizes/lists/all-nobel-prizes/)
- A Nobel laureate has a set of sub-pages (Facts, Nobel Prize lecture, Biographical, Prize presentation, Nobel diploma, Speed read, Photo gallery, Other resources); "Facts" has fixed fields: "Born", "Residence at the time of the award", "Prize motivation", "Prize share", then a short text. — [Nobel Prize – Malala Yousafzai, Facts](https://www.nobelprize.org/prizes/peace/2014/yousafzai/facts/)
- Nobel home page mixes "Explore prizes and laureates", an educational game, "Sign up for the monthly newsletter" and obituary notices of laureates. — [Nobel Prize](https://www.nobelprize.org/)
- IFRC "Our history and archives" sections: "How we were founded", "IFRC leadership over the years" (Presidents; Secretaries General), "Archives" ("Information about our archives", "Rules governing access to the IFRC archives", "Archives of National Red Cross and Red Crescent Societies"), "Books about the history of the IFRC", a film, photos and "IFRC Alumni Association"; the main menu also has "In memoriam". — [IFRC – Our history and archives](https://www.ifrc.org/who-we-are/about-ifrc/our-history-and-archives)
- WOSM history is a long article in era sections with dated bullets (e.g. 1907 Brownsea Island camp; 1920 first World Scout Jamboree) plus a founder biography; the Bronze Wolf Award page states "only around 400 people have received the award" and links a "Full list of Awardees". — [WOSM – Scouting's History](https://www.scout.org/who-we-are/scout-movement/scoutings-history); [WOSM – Bronze Wolf Award](https://www.scout.org/who-we-are/scout-movement/bronze-wolf-award)
- TED Fellows directory: "Filter by year" (2026–2009), sort A–Z / Z–A, cards with photo, one-line role, year(s), country, affiliations and tags; each fellow has a profile page. — [TED Fellows – Directory](https://fellows.ted.com/directory)
- Schwarzman Scholars directory: "Browse all scholars by:" Country and Region, University, Year, with "Clear filters"; totals block 107 countries, 490 universities, 25 industries. — [Schwarzman Scholars](https://www.schwarzmanscholars.org/scholars/)
- UNDP's menu includes "Past Administrators"; Chevening's includes "40 years of Chevening". — [UNDP](https://www.undp.org/); [Chevening – Alumni](https://www.chevening.org/alumni/)

### Inferences
- **Olympians for Life as a register**: filter by Games, country and sport; one page per awardee with fixed facts (name, country, sport, Games, year honoured) and the existing story. Names, countries and Games are already in the text. **[existing] [structure]**
- **"WOA presidents since 1995" list** on History (the Leadership bio says the current president is "the fifth WOA president"). Names and years of the first four need WOA confirmation. **[needs WOA data] [structure]**
- **World Olympians Forum archive as a series** (edition, year, city, agenda, presentations, gallery); the 2023 Istanbul edition already has these parts. **[existing for 2023; needs WOA data for earlier editions] [structure]**
- **One totals sentence above each list** in the Nobel manner (e.g. number of awardees and countries), generated from the data. **[existing] [structure]**
- **"In memoriam"** page for Olympians and WOA leaders: editorial decision and new content. **[needs WOA data] [structure]**
- A searchable register of all OLY holders is a privacy and policy decision for WOA, not a design matter; the directories above list people who applied to public programmes.

### Gaps
- Gates Cambridge scholar directory URL returned 404; Ashoka fellows search was blocked; Rhodes and university alumni sites excluded per brief.
- No example of an anniversary mini-site was opened (Chevening's "40 years" page was not fetched).

## 7. News and knowledge: topics, tags, series, newsletters, podcasts, events

### Takeaway
Every site in the set separates news by type (article / press release / statement / blog), offers topic or country filters, and has a newsletter sign-up and an events list. WOA news can be filtered by year and searched; there are no types, topics or country filters, no events calendar, and no sign-up form was found on the home page.

### Cited Findings
- WOA baseline: News has year buttons 2014–2026 and a search field; in the sitemap the only news listing pages are by year and by page number (news/year/…, news/page/…); the home page HTML contains no occurrence of "subscribe", "podcast" or "rss". — [WOA News](https://stellasdeutsch-dev.github.io/woa/news/); [WOA sitemap](https://stellasdeutsch-dev.github.io/woa/sitemap.xml)
- IFRC menu separates "Press releases", "Articles", "Statements", "The Red Vest Podcast" and "Red Cross Red Crescent Magazine"; on a National Society page each news item carries its type label. — [IFRC directory page menu](https://www.ifrc.org/national-societies-directory); [IFRC – Kenya Red Cross Society](https://www.ifrc.org/national-societies-directory/kenya-red-cross-society)
- Transparency International's second menu row is "News, Blog, Press, Publications"; pages carry newsletter sign-up forms. — [TI – Our national chapters](https://www.transparency.org/en/our-national-chapters)
- Amnesty country pages list News, Urgent Actions and Research separately, each with "View all …". — [Amnesty – France](https://www.amnesty.org/en/location/europe-and-central-asia/western-central-and-south-eastern-europe/france/)
- Wellcome Collection newsletter block: heading "Stay in the know", text "Sign up to our newsletter to find out what's on, read our latest stories and get involved.", one field "Your email address", "Subscribe", and "All our newsletters". — [Wellcome Collection](https://wellcomecollection.org/)
- UNESCO's National Commissions page shows "Latest events" (item tagged "Working group meeting") and "Latest news" about commissions. — [UNESCO – National Commissions](https://www.unesco.org/en/national-commissions)
- Peace Corps "Connect" group: "Connect with a recruiter", "Sign up for emails", "Attend an event", "Read our blog". — [Peace Corps home](https://www.peacecorps.gov/)
- ICOM's secondary menu has "News", "Calendar", "Contact Us"; Fulbright has "Calendar of Events" under About. — [ICOM – Committees' directory](https://icom.museum/en/network/committees-directory/); [Fulbright – Chapters](https://fulbright.org/chapters/)
- Open Society Foundations offers a newsletter specifically for updates about grant opportunities. — [OSF – Grants](https://www.opensocietyfoundations.org/grants)
- Wikimedia's affiliates page includes a "News" section from the Affiliations Committee (recognitions, compliance report, upcoming events). — [Meta-Wiki – Wikimedia movement affiliates](https://meta.wikimedia.org/wiki/Wikimedia_movement_affiliates)

### Inferences
- **Country filter on news** using the NOA-country matching already built for best-practice cards. **[existing] [structure]**
- **Type labels** (News / Statement / Grant announcement / Best practice / Olympians for Life) and topic hubs (Grants, OLY, Health, Forum, OLY House). **[existing, with editorial tagging] [structure]**
- **Events list** (General Assembly, Forum, OLY House dates, grant deadlines, NOA anniversaries such as Monaco's 30th). Grant dates exist; other dates need WOA. A plain dated list is enough; no calendar widget. **[partly existing; needs WOA data] [structure]**
- **Newsletter sign-up block** with one email field (Wellcome Collection wording model) and, separately, a "grant dates" alert (OSF). Requires a mailing service and consent text from WOA. **[needs WOA data] [structure]**
- **RSS feed** for news is generated at build time. **[existing] [structure]**

### Gaps
- ICOM's calendar URL returned a PDF, not the calendar page; its filters are not described.
- No podcast or magazine page was opened in detail; IFRC's podcast is known here only from its menu label.

## 8. Search and navigation: menus, search, breadcrumbs, language, country selection

### Takeaway
The restrained patterns that recur are breadcrumbs on every page, an in-page "On this page" list on long pages, a sideways country or sibling selector, a helpful 404 page, and language handling stated in the visitor's own terms. WOA already has breadcrumbs, a search dialog and a three-language switch.

### Cited Findings
- WOA baseline: breadcrumb "Home > NOAs > NOA Directory", language menu "English / Français / Español", search button opening a dialog. — [WOA NOA Directory](https://stellasdeutsch-dev.github.io/woa/noas/noa-directory/)
- IFRC added breadcrumbs to all pages after user testing with people with disabilities "to ensure that the site's content structure is clear to the user". — [IFRC – Accessibility statement](https://www.ifrc.org/our-work/inclusion-protection-and-engagement/protection-gender-and-inclusion/accessibility)
- IFRC's 404 page has "Why am I here?" with three plain reasons and "Popular links" (About the IFRC, Current emergencies, Our appeals, Volunteer with us, National Societies Directory). — [IFRC – Page not found example](https://www.ifrc.org/our-work/national-society-development/funds-national-society-development/empress-shoken-fund/funding-announcements)
- IFRC states "Every page of this website has been translated into these languages" (English, French, Spanish, Arabic) with a drop-down "at the top of every page"; published 28/03/2022. — [IFRC – Hello, world!](https://www.ifrc.org/article/hello-world-welcome-to-our-new-ifrcorg)
- Amnesty asks "Which language would you like to use this site in?"; UNICEF shows "Current language: English". — [Amnesty – Countries](https://www.amnesty.org/en/countries/); [UNICEF – Where we work](https://www.unicef.org/where-we-work)
- Sibling selectors on country pages: "Select a different country" (TI), "View other countries in" (Amnesty). — [TI – Kenya](https://www.transparency.org/en/countries/kenya); [Amnesty – France](https://www.amnesty.org/en/location/europe-and-central-asia/western-central-and-south-eastern-europe/france/)
- "On this page" jump lists and an in-page menu on long pages: Wellcome scheme page; Amnesty country page. — [Wellcome – Career Development Awards](https://wellcome.org/research-funding/schemes/wellcome-career-development-awards)
- Rijksmuseum offers the full site in Dutch and English and separate visitor-information pages in German, French, Italian, Spanish, Papiamento, Japanese, Chinese and Russian. — [Rijksmuseum](https://www.rijksmuseum.nl/en)
- UNDP header has a "Global" indicator and a "Locations" control for country offices; Wellcome Collection labels its search "Search for anything". — [UNDP](https://www.undp.org/); [Wellcome Collection](https://wellcomecollection.org/)
- GOV.UK notes a known issue with its own pattern: "Users rarely use the step by step navigation header". — [GOV.UK Design System – Step by step navigation](https://design-system.service.gov.uk/patterns/step-by-step-navigation/)

### Inferences
- **"On this page" list** on Grants, OLY registration, Leadership and the long NOA Guide chapters. **[existing] [structure]**
- **Previous / next NOA and "choose another country"** on per-NOA pages if they are built. **[existing] [structure]**
- **404 page with reasons and popular links** (Register for OLY, NOA Directory, Grants, News), which also catches links from the old site. **[existing] [structure]**
- **Language notes on partially translated material**: the NOA Guide exists as PDFs in Portuguese and Russian; a "This guide in other languages" block is the Rijksmuseum approach to languages outside the main switch. **[existing] [structure]**
- **Search results grouped by type** (NOAs, News, Documents, Pages): the search dialog exists; grouping is a functional change. **[existing] [structure]**

### Gaps
- Search suggestion and filter behaviour was not tested on any site (pages were read, not operated). Singapore's design system page did not expose its component list in the fetched text.

## 9. Trust: governance, finances, policies, safeguarding, contact routes, press

### Takeaway
International bodies group governance, money, policies and "report a concern" routes under one clearly named heading and repeat the key links in the footer; many add a press area. On the WOA redesign the constitution and strategic plan are linked only from inside the NOA Guide, the footer has a privacy policy link, and no governance, finance, press or reporting route was found on the home page.

### Cited Findings
- WOA baseline: home page HTML contains no occurrence of "governance", "press", "annual report", "safeguard" or "code of conduct"; the OLY page refers to the "WOA Code of Conduct and WOA Terms and Conditions"; the constitution (2015) and strategic plan (2017–2020) PDFs are linked from the NOA Guide; Contact has a form, one email address, X and Facebook. — [WOA home](https://stellasdeutsch-dev.github.io/woa/); [WOA OLY page](https://stellasdeutsch-dev.github.io/woa/olympians/oly/); [WOA NOA Guide](https://stellasdeutsch-dev.github.io/woa/noas/noa-guide/); [WOA Contact](https://stellasdeutsch-dev.github.io/woa/woa/contact-us/)
- IFRC menu group "Trust and accountability": "Internal audit and investigations", "Federation-wide results-based management", "Policies and key commitments", "Report a concern", "Staff Code of Conduct", "Code of Conduct for our Movement and NGOs", "Data protection"; "Documents" includes "IFRC Statutory Texts"; footer adds "Fraud notice", "Report a concern", "Media hub", "Press releases", "Audiovisual material", "Annual Report". — [IFRC – National Society directory (menu and footer)](https://www.ifrc.org/national-societies-directory)
- UNDP: menu group "Transparency and accountability" (Audit and Investigations, Ethics, Evaluation, Transparency, Policies and procedures, Prevention and response to sexual misconduct, Social and environmental responsibility); footer links "Report fraud, abuse, misconduct", "Submit social or environmental complaint", "Scam alert"; governance pages for the Executive Board include "Decisions of the Board", "Reports on sessions", "Documents for sessions". — [UNDP](https://www.undp.org/)
- Transparency International "The organisation" has four headed link lists: "How We Operate" (Our Governance, Our Charter, Our Strategy, Ethics & Integrity, Accreditation Policy - National Chapters and Partners), "How We're Funded" (Annual Reports, Audited Financial Statements, Who Supports Us, Our Operating Budget), "How We're Accountable" (Evaluations, Governance Reporting, Public Disclosure Policy, Conflict of Interest Policy and others), "Our People" (Board of Directors, Board Committees, Management). — [TI – The organisation](https://www.transparency.org/en/the-organisation)
- MSF "About us" menu: "Who We Are", "How we work", "How we're run", "Reports and financials", "Accountability", "Contact us". — [MSF – Where we work](https://www.msf.org/where-we-work)
- Amnesty explains governance in question form ("How are we governed?", "How are we financed?"), links the full statute and gives legal registration details (company and charity numbers, registered office). — [Amnesty – Who we are](https://www.amnesty.org/en/about-us/how-were-run/)
- Peace Corps footer: "Policies and Publications", "Budget and Performance", "Accessibility Statement", "Freedom of Information Act", "Office of Inspector General", plus "Media Center". — [Peace Corps home](https://www.peacecorps.gov/)
- WOSM lists "Child and Youth Safety" in the main menu under Member Organizations. — [WOSM – Scouting Worldwide](https://www.scout.org/where-we-work/scouting-worldwide)
- USWDS banner: "An official website of the United States government" with "Here's how you know"; guidance says to show it on every page and not to use it on non-government domains. — [USWDS – Banner](https://designsystem.digital.gov/components/banner/)
- NPCA requires affiliates to "submit an annual and financial report" and to state affiliate status on their own site. — [NPCA – How to become an affiliate](https://www.peacecorpsconnect.org/how-to-become-an-affiliate)
- Nobel footer: "About the Nobel Prize organisation", "Press", "Contact", "FAQ", "Privacy policy", "Terms of use"; Wellcome Collection footer: "Media office", "Privacy and terms", "Modern slavery statement". — [Nobel Prize](https://www.nobelprize.org/); [Wellcome Collection](https://wellcomecollection.org/)

### Inferences
- **"Governance and documents" page** under WOA: constitution, strategic plan, Code of Conduct, OLY terms, privacy policy, with year and file facts, in TI's four-heading form (how we operate / how we're funded / how we're accountable / our people). Documents already linked on the site can be listed now; finance and current-version documents need WOA. **[partly existing; needs WOA data] [structure]**
- **Footer trust links**: Governance, Code of Conduct, Contact, Press, Privacy. **[existing] [structure]**
- **Press / media page**: media contact, boilerplate about WOA, logos and OLY mark usage, leadership photos, fact sheet. **[needs WOA data] [structure]**
- **Contact routes by purpose** (OLY registration questions; NOA support; grants; media) rather than one address; addresses must come from WOA. **[needs WOA data] [structure]**
- **Scam / misuse notice for OLY and the olympian.org email** (UNDP "Scam alert", IFRC "Fraud notice"), only if WOA has such cases. **[needs WOA data] [structure]**
- **Safeguarding / "report a concern" route**: present at IFRC, UNDP and WOSM; whether WOA has a policy and channel is unknown. **[needs WOA data] [structure]**
- The USWDS-style "official website" banner does not transfer directly; its own guidance restricts it to government domains.

### Gaps
- TI's funding tables, Amnesty's finance pages and UNDP's transparency portal were not opened; only their entry points are described.
- No evidence was found on how often governance pages are used.

## 10. Accessibility and inclusive features visible on the site

### Takeaway
The visible signals are an accessibility statement that says what was tested and changed and how to report a problem, a footer link to it, and plain tags on content. No accessibility statement link was found on the WOA home page.

### Cited Findings
- WOA baseline: the home page has "Skip to content"; its HTML contains no occurrence of "accessib". — [WOA home](https://stellasdeutsch-dev.github.io/woa/)
- IFRC's statement opens "We continue to improve the accessibility of IFRC.org for people with visual, physical and cognitive impairments. If there are steps we can take to make your user experience better, please let us know." It says that in 2022 and 2023 an external company "conducted several rounds of user testing with people with a range of disabilities", and lists the resulting changes: breadcrumbs on all pages, headings for every component, keyboard and screen-reader fixes for menu, tabs, accordions and gallery, logical heading order, improved colour contrast, a native date picker, alt text noting links that open in a new tab. — [IFRC – Accessibility statement](https://www.ifrc.org/our-work/inclusion-protection-and-engagement/protection-gender-and-inclusion/accessibility)
- IFRC, Peace Corps and Rijksmuseum link "Accessibility statement" / "Accessibility Statement" in the footer. — [IFRC directory footer](https://www.ifrc.org/national-societies-directory); [Peace Corps home](https://www.peacecorps.gov/); [Rijksmuseum](https://www.rijksmuseum.nl/en)
- Wellcome Collection tags events "British Sign Language interpreted", "Hearing loop", "Wheelchair accessible" and lists building access in the footer under "Our building has:". — [Wellcome Collection](https://wellcomecollection.org/)
- USWDS publishes test results per component: for the banner, 14 WCAG 2.1 AA tests, 12 passed, 2 conditional, none failed. — [USWDS – Banner](https://designsystem.digital.gov/components/banner/)
- GOV.UK's step-by-step pattern went through "8 rounds of research with users", including users with disabilities, and a review by the Digital Accessibility Centre. — [GOV.UK Design System – Step by step navigation](https://design-system.service.gov.uk/patterns/step-by-step-navigation/)
- Canada.ca pages start with skip links "Skip to main content" and "Skip to About this site". — [Canada.ca design system](https://design.canada.ca/)

### Inferences
- **Accessibility statement page linked in the footer**, written from what has actually been checked on the redesign (the last commit lists labelled form fields, named links and date parts), with a contact for problems. The statement must not claim a conformance level that has not been tested. **[existing] [structure]**
- **Access information on event and OLY House pages** (step-free access, languages, interpretation) in Wellcome Collection's tag form. **[needs WOA data] [structure]**
- On-page accessibility widgets (font-size or contrast toggles) were not seen on any site in this set; the exemplars rely on the statement and built-in accessibility.

### Gaps
- No independent audit results for these sites were found; statements are self-reported. Wellcome's website accessibility page was not opened.

## 11. Award winners 2024–2026: what was recognised, jury or case-study text, outcomes

### Takeaway
Award listings confirm who won but carry no jury reasoning; the only published outcome data found is from GOV.UK, and agency write-ups give qualitative claims. Several recent winners are motion-led museum sites whose signature effects do not fit a calm institutional site; the transferable winners are the structured, text-first ones.

### Cited Findings
**Webby Awards (Websites and Mobile Sites, General)**
- "Government & Associations" entries shown for 2026: OpenSecrets, Coercive Control, NHL Players Association, Norske tog, SOPFEU, Air Line Pilots Association International, Performance Drone Works, Vantor; for 2025: NASA.gov, A Bold New Peace Corps Website, Love Better, National Constitution Center, Vote.org's digital tools; for 2024: NASA.gov, Brick Development Association website, undo.org, VOTE411.org, VIVE. — [Webby – Government & Associations](https://winners.webbyawards.com/winners/websites-and-mobile-sites/general-desktop-mobile-sites/government-associations)
- OpenSecrets is the 2026 Webby Winner and People's Voice Winner in Government & Associations; the entry page has team credits and the tagline "Follow The Money. Protect Democracy." and no case text or metrics. — [Webby – OpenSecrets 2026](https://winners.webbyawards.com/2026/websites-and-mobile-sites/general-desktop-mobile-sites/government-associations/361569/opensecrets)
- Air Line Pilots Association, International (alpa.org) is a 2026 Honoree, entrant Interactive Strategies. — [Webby – ALPA 2026](https://winners.webbyawards.com/2026/websites-and-mobile-sites/general-desktop-mobile-sites/government-associations/364825/air-line-pilots-association-international)
- "A Bold New Peace Corps Website" (peacecorps.gov) is a 2025 Nominee, entrant Crosby Marketing. — [Webby – Peace Corps 2025](https://winners.webbyawards.com/2025/websites-and-mobile-sites/general-desktop-mobile-sites/government-associations/326127/a-bold-new-peace-corps-website)
- "Charitable Organizations/Non-Profit" entries shown for 2026: Through Sliding Doors, Maui Food Bank, James Beard Foundation, Play to Thrive, World Map of Soil Heroes, Culture Generation Website, LA2050.org, Survival Manuals; for 2025: Obama Foundation, Childhelp hotline website, Farm Africa, Kiva, Paul & Daisy Soros Fellowships for New Americans. — [Webby – Charitable Organizations/Non-Profit](https://winners.webbyawards.com/winners/websites-and-mobile-sites/general-desktop-mobile-sites/charitable-organizationsnon-profit)
- Obama Foundation (obama.org) is the 2025 Webby Winner and People's Voice Winner, entrant Accenture Song; Paul & Daisy Soros Fellowships (pdsoros.org) is a 2025 Nominee, entrant Modern Tribe; James Beard Foundation is a 2026 Nominee, entrant Siberia. None of the entry pages has case text or metrics. — [Webby – Obama Foundation 2025](https://winners.webbyawards.com/2025/websites-and-mobile-sites/general-desktop-mobile-sites/charitable-organizationsnon-profit/345121/obama-foundation); [Webby – PD Soros 2025](https://winners.webbyawards.com/2025/websites-and-mobile-sites/general-desktop-mobile-sites/charitable-organizationsnon-profit/323719/paul--daisy-soros-fellowships-for-new-americans); [Webby – James Beard Foundation 2026](https://winners.webbyawards.com/2026/websites-and-mobile-sites/general-desktop-mobile-sites/charitable-organizationsnon-profit/364017/james-beard-foundation)
- "Cultural Institutions" entries shown for 2026: National Gallery Imaginarium, National Gallery of Art Website, Mouthful of Dust, The Rock & Roll Hall of Fame Website, Tracing Art, Museo Reina Sofía Website, Oculi Mundi, Saint Louis Zoo Map; for 2025: Nordiska museet, National Park Service "Life at Lewis Mountain", "Becoming Visible", New Museum Website, "Yitskhok Rudashevski"; for 2024 they include the Smithsonian National Museum of Asian Art redesign, Mellon Foundation and Studio Museum in Harlem. — [Webby – Cultural Institutions](https://winners.webbyawards.com/winners/websites-and-mobile-sites/general-desktop-mobile-sites/cultural-institutions)
- Nordiska museet is the 2025 Webby Winner (entrant Bazooka AB); National Gallery of Art Website (nga.gov) is the 2026 People's Voice Winner; Mellon Foundation is a 2024 Nominee (entrant Accenture Song). — [Webby – Nordiska Museet 2025](https://winners.webbyawards.com/2025/websites-and-mobile-sites/general-desktop-mobile-sites/cultural-institutions/324196/nordiska-museet); [Webby – National Gallery of Art 2026](https://winners.webbyawards.com/2026/websites-and-mobile-sites/general-desktop-mobile-sites/cultural-institutions/364726/national-gallery-of-art-website); [Webby – Mellon Foundation 2024](https://winners.webbyawards.com/2024/websites-and-mobile-sites/general-desktop-mobile-sites/cultural-institutions/296843/mellon-foundation)

**Lovie Awards 2025 (Websites & Mobile Sites General)**
- Cultural Institutions: Gold, Nordiska Museet (bazooka); Silver and People's Lovie, La Recicladora Cultural. Charitable Organisations & Non-Profit: Silver and People's Lovie, Plan International Sweden (bazooka); Bronze, Waterways Ireland (All human). — [Lovie Awards 2025 – Websites general](https://winners.lovieawards.com/categories/2025/websites-mobile-sites/websites-mobile-sites-general/all)

**What write-ups say made sites effective**
- Agency source (Numiko, which built two of the listed sites): Nordiska museet's homepage uses "a seal emblem as a frame, with a video that zooms in as users scroll" and scroll-driven text animation; Rijksmuseum is praised for a simple information structure and a "frictionless ticket purchase journey"; The National Gallery for an understated design with a "calm authoritative presence"; Baltic and Guggenheim Bilbao for a persistent open/closed indicator; the V&A for a prominent search bar and "on display" indicators. — [Numiko – Best museum and gallery websites 2026](https://numiko.com/insights/best-museum-and-gallery-websites-2026)
- Agency source (Smile) on the ICRC site rebuild: eight languages including Arabic, "300 new pages", "Significant reduction in loading times and compliance with WCAG accessibility standards", and "Visits are stabilizing following the archiving of a large amount of outdated content"; no figures are given for speed, conformance level or traffic. — [Smile – ICRC web overhaul](https://smile.eu/en/realisations/digital-transformation-icrc-web-overhaul-boost-accessibility-performance-and-user)

**Published outcomes (public sector)**
- GOV.UK step-by-step navigation: a remote study before and after three journeys were published found it "resulted in a significant increase in users' successful task completion" and "an increase in confidence they could use GOV.UK to find what they needed"; 25 journeys were published in six months with more than 15 departments; the learn-to-drive journey "was used 1.24 million times in the first 6 months"; 36 journeys by February 2019. — [GDS blog – Building a better GOV.UK, step by step](https://gds.blog.gov.uk/2018/10/17/building-a-better-gov-uk-step-by-step/)
- IFRC's own launch note for its current site (live since September 2021, four languages from 28/03/2022) describes it as "a news desk", "an advocacy platform", "a stage upon which our 192 unstoppable Red Cross and Red Crescent Societies shine bright", "a hub for learning" and "a transparent window into how we work", and invites feedback at a web-team address. — [IFRC – Hello, world!](https://www.ifrc.org/article/hello-world-welcome-to-our-new-ifrcorg)

### Inferences
- **Fit with a calm text-and-photo site.** Nordiska museet's recognised features (scroll-driven video zoom, animated text) depend on heavy motion and do not fit; the restrained parts of the same family of sites do: a simple information structure (Rijksmuseum), an understated layout (The National Gallery), a small live status indicator (open/closed), which for WOA maps to "applications open/closed" on grants. **[existing] [structure]**
- **The award-listed sites closest to WOA's situation** are membership and programme bodies: Air Line Pilots Association (Honoree 2026), Peace Corps (Nominee 2025), Obama Foundation (Winner 2025), Paul & Daisy Soros Fellowships (Nominee 2025). Of these, only Peace Corps and Obama Foundation pages were opened here; their transferable parts are in sections 2 and 4 (audience links, checklist, status banner with deadline, programme cards with "who it is for").
- **The only quantified evidence in this set supports step-by-step journeys** for multi-stage tasks; it is from a government site with very different traffic, so it supports the pattern, not a predicted effect size for WOA.
- **A short public "what's new on this site" note with a feedback address** (IFRC) is cheap to add at launch. **[existing] [structure]**

### Gaps
- Webby and Lovie entry pages contain no jury comments or metrics; no jury text was found for any winner.
- Which 2026 Webby entry won "Charitable Organizations/Non-Profit" and "Cultural Institutions" was seen only in a search-result excerpt (National Gallery Imaginarium by Fabrique & Q42 as Cultural Institutions winner; Maui Food Bank as Charitable People's Voice winner) and not confirmed on the entry pages. The NHL Players Association entry's award level was not checked (players' associations are covered by another researcher).
- Crosby Marketing's Peace Corps case page (we-awards.com) returned 403; the 1xINTERNET case study for scout.org redirected and was not read (search excerpts say the rebuild moved the site from Drupal 7 to Drupal 9 with a translation workflow); neither is used as a finding.
- Awwwards, CSS Design Awards, Anthem Awards and Digital Impact Awards: searches returned no verifiable 2024–2026 winners in the nonprofit, association or institution categories that could be opened and confirmed; a Royal Ontario Museum honourable mention (2 March 2026) appeared only in a search excerpt.
- Smithsonian (si.edu) showed a verification screen; Ford Foundation's grants database showed a human-verification gate; neither is described.
- No published analytics outcomes were found for the IFRC, WOSM, UNICEF, Wellcome or Obama Foundation redesigns.
