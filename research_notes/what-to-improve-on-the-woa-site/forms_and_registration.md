# Forms and registration on the WOA redesign: evidence-based best practice (late 2026) and assessment

Scope: OLY registration, Olympian.org email request, Contact, Best-practice submission, Grants (how to apply) on the review build https://stellasdeutsch-dev.github.io/woa/ (EN, /fr/, /es/). Checked on 1 December 2026.

How to read the tags
- **[Observed]** = seen in the published HTML of the review build, in the deployed JS bundle, or in the project source. Nothing was submitted and no form control was clicked; behaviour claims come from reading the code.
- **[Assumed]** = not verified (needs a browser, a device, a screen reader or the live CMS).
- **[Markup/behaviour]** = fix needs HTML attributes, JS or server code only; the design does not change.
- **[Visual]** = fix changes what the visitor sees (new text, new element, different control or layout).
- Source text is paraphrased; numbers are given exactly as the source states them. Year of each source is in brackets.

## 1. What the WOA forms have now (fields and behaviours)

### Takeaway
The forms are short and well laid out (labels above fields, 44 px controls, 17 px text, single column on phones), but they have almost no validation or error handling, no "what happens next", and several defects that will block or lose submissions: the review build discards everything typed on Submit, the upload form does not transmit files, and one checkbox group can only be submitted if the first option is ticked.

### Cited Findings
OLY registration
- [Observed] One fieldset, legend "Register for OLY". Fields: First / Given name (text, `autocomplete=given-name`, required), Last name / Surname (text, `family-name`, required), Date of Birth as three `<select>` (day 1–31, month as numbers 1–12, year 2016 down to 1900 = 117 options; all required), Country/Team represented (`<select>`, 212 options, required), Email address (`type=email`, `autocomplete=email`, required), Phone (`type=text`, `autocomplete=tel-national`, optional), three checkboxes: OLY Code of Conduct (required), WOA Terms and Conditions (required), news opt-in (optional, not pre-ticked). Button "Submit →". — [OLY page](https://stellasdeutsch-dev.github.io/woa/olympians/oly/)
- [Observed] The form tag carries `novalidate` and there is no validation script, so in this form nothing checks required fields in the browser. No field shows a required or optional marker. — [OLY page](https://stellasdeutsch-dev.github.io/woa/olympians/oly/)
- [Observed] "Date of Birth" is a `<label for>` pointing at the day select only; month and year selects have `aria-label` ("Date of Birth month", "Date of Birth year"); the three are not wrapped in a fieldset/legend and have no `autocomplete=bday-*`. — [OLY page](https://stellasdeutsch-dev.github.io/woa/olympians/oly/)
- [Observed] The Code of Conduct text sits in a collapsed `<details>` directly under its checkbox (good). The Terms and Conditions checkbox has no link to the terms, and the build contains no terms page (only `/privacy-policy/`, linked from the footer). — [OLY page](https://stellasdeutsch-dev.github.io/woa/olympians/oly/)
- [Observed] The build's OLY form has no Games or sport fields. The brief says the original has them; the original form at olympians.org is not in the static HTML I could fetch, so this was not compared. — [OLY page](https://stellasdeutsch-dev.github.io/woa/olympians/oly/)

Olympian.org email request (and /register/)
- [Observed] Same six fields as OLY, plus four checkboxes: WOA Terms and Conditions (required, no link), NOA membership (optional), news opt-in (optional), Microsoft Services Agreement (required, external link). No `novalidate`, so the browser's own validation bubbles appear. `/register/` serves the same form. — [Email page](https://stellasdeutsch-dev.github.io/woa/olympians/olympian-org-email/), [Register page](https://stellasdeutsch-dev.github.io/woa/olympians/olympian-org-email/register/)

Contact
- [Observed] First / Given name, Last name / Surname, Organisation, Email address, Phone, Your message. All are `type=text` (email and phone too), none is required, none has `autocomplete`. No privacy note or link next to the form. Button "Send Enquiry >". An empty form can be sent. — [Contact page](https://stellasdeutsch-dev.github.io/woa/woa/contact-us/)

Best-practice submission
- [Observed] 30 controls for about 23 questions in three fieldsets (Project Name, Personal Details, Project Details): 9 text inputs, 1 country select (210 options), 2 `type=date` inputs, a 3-checkbox group, a yes/no radio pair, 8 textareas, 4 separate file inputs, 1 consent checkbox. Note at top that fields with * are compulsory; asterisks in labels; hints inside the label in italics. — [Submission page](https://stellasdeutsch-dev.github.io/woa/best-practices/submissions/)
- [Observed] Email is `type=text` (`autocomplete=email`), phone is `type=text` (`autocomplete=tel`, hint "including country code"). "Total number of participants" is a textarea. "Any other information" is required. — [Submission page](https://stellasdeutsch-dev.github.io/woa/best-practices/submissions/)
- [Observed] The checkbox group "Who are the main organisers?" and the radio pair "Is this the first time…" are introduced by a bare `<label>` with no `for`, not by fieldset/legend, so the question is not programmatically tied to the options. — [Submission page](https://stellasdeutsch-dev.github.io/woa/best-practices/submissions/)
- [Observed] In the checkbox group `required` is set on the first checkbox only ("National Olympians Association"). Under the HTML Standard a required checkbox must itself be checked, so a project organised only by an NOC or "Other" cannot pass native validation. Not tested by clicking. — [Submission page](https://stellasdeutsch-dev.github.io/woa/best-practices/submissions/); rule in [HTML Standard, checkbox state (living standard)](https://html.spec.whatwg.org/multipage/input.html#checkbox-state-(type=checkbox))
- [Observed] The two follow-up text inputs ("Other" organiser; "How was it different from the previous one?") are always visible and are labelled only by placeholder plus `aria-label`. — [Submission page](https://stellasdeutsch-dev.github.io/woa/best-practices/submissions/)
- [Observed] Photo upload: four single-file inputs, only the first has a visible label; no `accept`, no `multiple`; hint "JPEG or PNG. min. 1mb/max. 5mb"; inputs 2–4 have an `aria-label` that contains the asterisk although they are optional. No client check of type or size. — [Submission page](https://stellasdeutsch-dev.github.io/woa/best-practices/submissions/)

Grants
- [Observed] No form, no application document and no application link. The page explains the programme, dates and criteria and says applications go through the NOA; the only in-content links go to the NOA Directory. — [Grants page](https://stellasdeutsch-dev.github.io/woa/noas/grants/)

Submit behaviour (all forms)
- [Observed] In the review build the CMS address is empty (deployed bundle has an empty string), so Submit cancels the send and redirects to the same page on olympians.org; everything typed is discarded. Source: `/Users/shyngysnarseyit/Desktop/Projects/woa/src/layouts/Base.astro` lines 205–232. — [OLY page](https://stellasdeutsch-dev.github.io/woa/olympians/oly/)
- [Observed] With the CMS connected: a hidden honeypot field `_hp` is added; data is posted as URL-encoded text (`new URLSearchParams(FormData)`), which cannot carry file contents, so photos would not arrive; the submit button is disabled with no progress text; on success the form is replaced by one line with `role="status"` ("Thank you, your message has been sent.", translated in FR/ES); on any failure the visitor is redirected to olympians.org and the typed data is lost. Source: same file.
- [Observed] Server side (`/Users/shyngysnarseyit/Desktop/Projects/woa/cms/src/plugins/woa/server/forms.js`): honeypot, rate limit of 10 posts per 10 minutes per IP, per-form success message; no check of required fields, no confirmation email to the sender, no reference number.

Styling
- [Observed] Labels above fields, 15 px semibold; inputs 17 px, min-height 44 px, 1 px #ccc border; black 2 px focus outline; First/Last and Email/Phone sit side by side above 600 px and stack at 600 px and below; the three date selects stay in one row at every width; checkboxes 18 px (24 px at 639 px and below) inside clickable labels; no CSS exists for an error state. Source: `/Users/shyngysnarseyit/Desktop/Projects/woa/src/styles/global.css` lines 210–248, 520.
- [Observed] FR and ES pages translate legend, labels, country names and the success text; `lang` is set on `<html>`. — [FR OLY page](https://stellasdeutsch-dev.github.io/woa/fr/olympians/oly/), [ES submission page](https://stellasdeutsch-dev.github.io/woa/es/best-practices/submissions/)

### Inferences
- R1.1 Until the CMS is connected, do not let Submit throw away typed data: either link to the original form before the visitor starts typing, or keep the fields and say on the page where the form will be sent. Check: fill the form, press Submit, nothing typed is lost without warning. [Visual, one line of text or a link] [Observed defect]
- R1.2 Send the upload form as `multipart/form-data` (pass the FormData object itself) and accept files on the server. Check: a 2 MB JPEG arrives in WOA Admin. [Markup/behaviour] [Observed defect]
- R1.3 On send failure keep the form and its values on screen and show an error; never redirect away. Check: block the request in DevTools, values stay. [Markup/behaviour plus one error text = Visual]
- R1.4 Remove `required` from the single checkbox in the organisers group and validate "at least one ticked" in script and on the server. Check: tick only "National Olympic Committee" and submit. [Markup/behaviour] [Observed defect, expected behaviour per HTML Standard, not click-tested]
- [Assumed] Native validation bubbles on the email, contact and submission forms appear in the browser's language, not the page's (FR/ES); needs a browser check.

### Gaps
- The original olympians.org forms were not compared field by field (the form markup was not in the fetched static HTML), so "keeps the original fields" is taken from the brief.
- No test on real phones, with screen readers or with the CMS connected; all behaviour statements come from code reading.

## 2. Structure: number of fields, columns, one thing per page, labels, placeholders, required vs optional

### Takeaway
Research agrees on: ask only what is needed, one column, labels above fields, no placeholder-as-label, and mark required and optional explicitly. WOA's registration forms already meet most of this; the gaps are the missing required/optional markers, two placeholder-only fields, and the 23-question submission form presented as one page.

### Cited Findings
- Baymard (2024): the average checkout has 5.1 steps and 11.3 form fields; 17% of users have abandoned because of checkout complexity; most sites need only 8 fields; the number of fields affects usability far more than the number of steps. — [Baymard, 2024](https://baymard.com/blog/checkout-flow-average-form-fields)
- NN/g (2016): ten form guidelines, including keep it short (each removed field can raise conversion), single-column layout (short related fields may share a row), labels close to and above fields on mobile and short forms, avoid placeholder text, radio buttons instead of a drop-down for two or three options, size fields to the expected input, label optional fields, state format requirements up front, avoid Reset buttons. — [NN/g, Whitenton, 2016](https://www.nngroup.com/articles/web-form-design/)
- CXL Institute / Speero (2016): 702 desktop participants (356 single column, 346 multi column); mean completion 102.3 s vs 117.8 s, i.e. 15.5 s (13%) faster in one column, p = 0.004. Limits stated by the authors: desktop only, completion time only (everyone finished, so no abandonment data), one form design. — [Speero, Labay, 2016](https://speero.com/post/form-field-usability-should-you-use-single-or-multi-column-forms-original-research)
- Penzo eye-tracking (2006): labels above fields needed about 50 ms saccades from label to field, against about 500 ms for left-aligned labels beside fields; bold labels raised it to about 80 ms. Participant count is not stated and the author calls the result a starting point. — [UXmatters, Penzo, 2006](https://www.uxmatters.com/mt/archives/2006/07/label-placement-in-forms.php)
- NN/g (2014, reviewed 2018): seven problems with placeholders used instead of labels (they vanish and tax memory, users cannot check their work, errors are hard to fix, fields with text in them are less noticeable or look pre-filled), plus low contrast and uneven screen-reader support; labels and hints belong outside the field. — [NN/g, Sherwin, 2014](https://www.nngroup.com/articles/form-design-placeholders/)
- Baymard (2018): only 14% of desktop sites and 6% of mobile sites mark both required and optional fields; where only optional fields were marked, 32% of test users hit a validation error by skipping a required field; an asterisk is enough for required if optional fields carry the word "Optional". The effect is strongest on long forms; short contact forms are affected much less. — [Baymard, 2018](https://baymard.com/blog/required-optional-form-fields)
- NN/g (2019): mark all required fields; the asterisk is well understood; a sentence at the top ("all fields are required") does not work because people do not read instructions above forms; marking optional fields helps but is not essential. — [NN/g, Budiu, 2019](https://www.nngroup.com/articles/required-fields/)
- GOV.UK Design System (accessed Dec 2026) takes the opposite convention: never use asterisks, add "(optional)" to optional labels. — [GOV.UK question pages](https://design-system.service.gov.uk/patterns/question-pages/)
- GOV.UK (accessed Dec 2026) and the Service Manual (2016, updated 2018): start with one question per page because it helps people understand the question, focus, use phones and recover from errors, and lets the service save answers as they go and see where people drop out; group questions only when research supports it. Add a progress indicator only if research shows a need; the Carer's Allowance team removed a 12-step indicator with no effect on completion. — [GOV.UK question pages](https://design-system.service.gov.uk/patterns/question-pages/), [GOV.UK Service Manual, 2018](https://www.gov.uk/service-manual/design/form-structure)
- Adam Silver (2017): one thing per page reduces load, makes errors easier to fix, allows granular saving and drop-off tracking; Just Eat's split checkout was credited with about 2 million extra orders a year (author's estimate from a conversion uplift). Caveat from Caroline Jarrett in the same article: research often shows some questions are better grouped. — [Smashing Magazine, Silver, 2017](https://www.smashingmagazine.com/2017/05/better-form-design-one-thing-per-page/)
- GOV.UK Service Manual (2018): a "question protocol": add a question only if you know why you need the answer and how it will be used. — [GOV.UK Service Manual, 2018](https://www.gov.uk/service-manual/design/form-structure)
- GOV.UK (accessed Dec 2026): a check-answers page before submit raises confidence and lowers error rates. — [GOV.UK check answers](https://design-system.service.gov.uk/patterns/check-answers/)
- Zuko (vendor data, labelled 2025, 93,022,997 sessions): registration forms convert at 60.7% overall (desktop 63.0%, mobile 57.2%), application forms 51.6% (desktop 53.9%, mobile 45.0%), contact forms 47.4% (desktop 51.2%, mobile 39.4%). — [Zuko, vendor, 2025](https://www.zuko.io/benchmarking/form-type-benchmarking)

### Inferences
- R2.1 OLY and email forms: 6 questions + checkboxes is below the Baymard 8-field mark. Keep them as one page. No change. [Observed]
- R2.2 Mark required and optional on OLY and email forms: asterisk on required labels plus "(optional)" after "Phone", with `aria-hidden` on the asterisk and `required` on the control. Check: every label shows one of the two markers; screen reader says "required". Baymard/NN/g support asterisk + optional; GOV.UK supports "(optional)" only; the sources disagree on the asterisk, so pick one convention and use it on all four forms. [Visual]
- R2.3 Contact form: decide which fields are needed. If only email and message are required, mark Organisation and Phone "(optional)" and make email and message required. Check: empty form cannot be sent. [Visual + Markup/behaviour]
- R2.4 Submission form: replace the two placeholder-only follow-ups with visible labels and reveal them only when "Other" / "No" is chosen. Check: no input on the page has a placeholder as its only visible name. [Visual]
- R2.5 Submission form: the top-of-form sentence about asterisks is not enough on its own (NN/g 2019); the asterisks in labels already cover it. Make "Any other information" optional (it is a catch-all) and say "(optional)" on "Project end date". [Visual, text only]
- R2.6 Submission form, 23 questions: either split into the three existing groups as three steps with a check-answers step, or keep one page but add saving of a draft (see section 9). Zuko's mobile gap for application forms (45.0% vs 53.9%) suggests the long page costs most on phones. [Visual] [Assumed benefit, not tested on WOA users]
- R2.7 Keep First/Last name and Email/Phone side by side on desktop only if tab order follows reading order; NN/g allows short related fields in one row, and they already stack below 601 px. Check with the Tab key. [No change expected]
- R2.8 "Total number of participants": single-line input with `inputmode="numeric"` instead of a textarea, sized for about 6 digits (NN/g: match field to input). [Visual, small]

### Gaps
- No controlled study was found on the number of fields for registration or membership forms specifically; Baymard's figures are from e-commerce checkout.
- No public evidence on multi-step versus single-page for forms of about 20 free-text questions answered by organisations; GOV.UK's guidance rests on its own service research, without published numbers.
- Zuko's figures are vendor analytics from its own customers, not a sample of the web.

## 3. Validation timing, error message wording, error summaries

### Takeaway
The safe, well-supported pattern is: validate on submit (optionally also when a field is left, never while typing), show a linked summary at the top plus a message next to each field, keep what the person typed, and write messages as instructions. WOA has none of this yet: one form has validation switched off and the others rely on browser bubbles.

### Cited Findings
- Wroblewski / Etre (2009): 22 users, six versions of a registration form; the best inline-validation version against submit-only validation gave a 22% rise in success, 22% fewer errors, 31% higher satisfaction, 42% shorter completion time and 47% fewer eye fixations. Validating after the person leaves the field was 7–10 s faster on the first half of the form than validating while typing; validating before and while typing produced more errors and lower satisfaction. Participants were aged 21–49. — [A List Apart, Wroblewski, 2009](https://alistapart.com/article/inline-validation-in-web-forms/)
- Baymard (2024): 31% of sites have no inline validation; premature validation (errors shown before the person has finished typing) harms the experience; validate when the field is left, and remove the error the moment the input becomes valid. — [Baymard, 2024](https://baymard.com/blog/inline-form-validation)
- NN/g (2019, reviewed 2024): ten guidelines, among them inline validation where possible, messages next to the field, colour plus icon, no validation before input is complete, a summary at the top only as a supplement to field messages, no tooltips for errors, extra help after repeated errors. — [NN/g, Krause, 2019](https://www.nngroup.com/articles/errors-forms-design-guidelines/)
- GOV.UK Design System (accessed Dec 2026) is more conservative: validate on submit, not when the user moves away from a field; add client-side validation only if research shows a need; always validate on the server; on error redisplay the page with the values kept, prefix the page title with "Error:", show an error summary at the top with keyboard focus moved to it, and a message at each field; switch off HTML5 validation with `novalidate` because native messages cannot be styled, placed or worded consistently. — [GOV.UK validation](https://design-system.service.gov.uk/patterns/validation/)
- GOV.UK error summary (accessed Dec 2026; last component change June 2026): always show it, even for one error; place it at the top of main; each line links to its field; same wording as the field message. — [GOV.UK error summary](https://design-system.service.gov.uk/components/error-summary/)
- GOV.UK error message (accessed Dec 2026): say what happened and how to fix it; be specific per error; avoid jargon, "please", "sorry", "valid/invalid", jokes; use instructions for empty fields (pattern: Enter your first name); a hidden "Error:" prefix that can be translated. Tested in live services: users understood the problem and recovered. — [GOV.UK error message](https://design-system.service.gov.uk/components/error-message/)
- W3C WAI forms tutorial (updated 2022): list errors before the form with links to fields; use the page `<title>` for success or error; tie messages to fields with `aria-describedby`; use `role="alert"` or `aria-live` for messages inserted without a reload; checking a format when the field is left is acceptable. — [W3C WAI, 2022](https://www.w3.org/WAI/tutorials/forms/notifications/)

### Inferences
- The sources conflict on inline validation: LukeW/Etre, Baymard and NN/g favour validating when a field is left; GOV.UK says do not and validate on submit only. For WOA (many users 50+, three languages, assistive tech) the submit-time pattern is the lower-risk baseline; on-blur checks can be added later for email format only.
- R3.1 Add one shared validation script for all four forms, run on submit: keep `novalidate` on every form, check required fields, email format, complete and real date, at least one organiser, file type and size. Check: submit each form empty; every required field gets a message; nothing typed is lost. [Markup/behaviour]
- R3.2 Error state design: red text message under the label, a thicker border, an icon, `aria-invalid="true"` and `aria-describedby` pointing to the message. Check: errors are visible in greyscale; screen reader reads the message with the field. [Visual, new state]
- R3.3 Error summary at the top of the form with heading and links to each field; move focus to it; prefix `<title>` with the translated word for "Error". Check: after a failed submit, focus is on the summary and Enter on a link moves to the field. [Visual, new element]
- R3.4 Messages as instructions, translated in EN/FR/ES and stored with the other UI strings. Proposed EN wording following the GOV.UK templates: Enter your first name / Enter your date of birth / Date of birth must include a year / Date of birth must be a real date / Date of birth must be in the past / Select the country or team you represented / Enter an email address in the correct format, like name@example.com / Tick the box to agree to the OLY Code of Conduct. [Visual, text]
- R3.5 Clear a field's error as soon as its value becomes valid (Baymard 2024). [Markup/behaviour]
- R3.6 Repeat the same checks on the server and return field-level errors; today the server stores whatever arrives. [Markup/behaviour] [Observed]

### Gaps
- The Etre study had 22 participants aged 21–49; no comparable test with users over 60 was found.
- GOV.UK states its own open question: whether leaving out the `required` attribute hurts screen-reader users.

## 4. Date of birth, country, phone and name fields for an international audience

### Takeaway
Three selects for date of birth is the pattern GOV.UK tested and dropped in 2013 in favour of three text fields; long country selects are weak but still acceptable if enhanced with type-ahead; phone and name fields must accept any format and any name shape. These four fields are where the WOA forms differ most from current guidance.

### Cited Findings
Date of birth
- GOV.UK (2013): with drop-downs for date of birth, a year list going back 115 years took people a long time; some tried to type into the list, some did not realise they could scroll and concluded their value was missing. The problems affected a minority. Three text fields tested well; the only hesitation was about leading zeros. Caroline Jarrett in the comments: date pickers are frustrating for dates of birth because of reaching the year. — [GOV.UK Design Notes, Lanman, 2013](https://designnotes.blog.gov.uk/2013/12/05/asking-for-a-date-of-birth/)
- GOV.UK date input (accessed Dec 2026; last change July 2026): three text fields (day, month, year) inside a fieldset with a legend, `inputmode="numeric"`, `autocomplete` of `bday-day`, `bday-month`, `bday-year` for a date of birth (needed for WCAG 1.3.5), never auto-tab between fields, accept month names typed in full or abbreviated. Research from Apply for teacher training: many users typed month names and got errors; after the component accepted month names, errors dropped sharply. Error rules: highlight only the missing part; wording patterns for missing part, real date, past date. — [GOV.UK date input](https://design-system.service.gov.uk/components/date-input/)
- GOV.UK dates pattern (accessed Dec 2026): memorable dates such as a date of birth use the date input; a calendar control only for near-future or recent dates or when the weekday matters, and never as the only way to enter a date; example dates should use a day of 13 or more and a month of 9 or less to make the order clear. — [GOV.UK dates](https://design-system.service.gov.uk/patterns/dates/)
- NN/g (2019): an older participant struggled with a date and time selector and asked why she could not type it. — [NN/g, Kane, 2019](https://www.nngroup.com/articles/usability-for-senior-citizens/)

Selects and country
- GOV.UK select (accessed Dec 2026; last change March 2025): use a select only as a last resort; in research users could not close it, tried to type into it, confused focused with selected items, tried to pinch-zoom the options on small devices, and did not understand they could scroll. — [GOV.UK select](https://design-system.service.gov.uk/components/select/)
- Baymard (2018, updated 2025): drop-downs suit roughly 5–10 options; country lists often exceed two hundred; more than 20 uncategorised options is intimidating; when the cursor is outside the list people scroll the page instead; for country selection an autocomplete field performs well. — [Baymard, 2018/2025](https://baymard.com/blog/drop-down-usability)
- GOV.UK (2017): the country and territory autocomplete let people type the name they know, corrected typos, and mapped aliases (UK, GB) and local names (Deutschland) to the listed name. — [GOV.UK Design Notes, Horsford, 2017](https://designnotes.blog.gov.uk/2017/04/20/were-building-an-autocomplete/)
- Status check (search result, not opened): the GOV.UK country and territory autocomplete package is described as no longer maintained and not recommended for new use. — [alphagov project page](https://alphagov.github.io/govuk-country-and-territory-autocomplete)

Phone
- GOV.UK phone numbers (accessed Dec 2026): `type="tel"`, `autocomplete="tel"`; accept spaces, hyphens, brackets and country codes; hint for international numbers to include the country code; validate with Google's libphonenumber; GOV.UK Notify saw users confused when their number was reformatted. Open research need: international numbers. — [GOV.UK phone numbers](https://design-system.service.gov.uk/patterns/phone-numbers/)
- Baymard (2020, updated 2025): in a survey of 1,026 shoppers 14% would never give a phone number to an online store; 39% of benchmarked sites require it with no explanation; test participants entered false numbers; explain why, make it optional, or remove it. — [Baymard, 2020/2025](https://baymard.com/blog/explain-phone-number-field)
- NN/g (2013): older users were penalised for typing hyphens or parentheses in phone numbers. — [NN/g, Nielsen, 2013](https://www.nngroup.com/articles/usability-seniors-improvements/)

Names
- W3C Internationalization (date not shown in the fetched text): a single full-name field is simplest where possible; if split, avoid "first name" / "last name" in non-localised forms because family-name-first cultures find them confusing; allow long names, spaces, hyphens, apostrophes; do not change case; do not require a family name (many people in southern India, Malaysia and Indonesia have given names only); do not treat a single letter as an initial. — [W3C i18n, Personal names around the world](https://www.w3.org/International/questions/qa-personal-names)
- GOV.UK names (accessed Dec 2026): for users from outside the UK use "Given names" and "Family name"; say whether you need the name as on official documents; `autocomplete` `given-name` / `family-name`; `spellcheck="false"`; support all characters; avoid asking for a title. — [GOV.UK names](https://design-system.service.gov.uk/patterns/names/)

### Inferences
- R4.1 Date of birth: replace the three selects with three short text inputs (Day, Month, Year) in a fieldset with legend "Date of birth", each with its own visible label, `inputmode="numeric"`, `autocomplete="bday-day|bday-month|bday-year"`, a hint such as "For example, 27 3 1964", month names accepted in EN/FR/ES. Check: a 1958 date can be entered with 8 key presses and no scrolling; browser autofill fills it. [Visual] [Observed gap; evidence GOV.UK 2013 and 2026]
- R4.2 If the selects must stay ("keep the original fields" is about the data, not the control): add `autocomplete="bday-*"`, show month names instead of 1–12, wrap in fieldset/legend, and review the first year offered (the list starts at 2016). Check: the first year in the list matches the youngest possible registrant agreed with WOA. [Markup/behaviour, tiny visual]
- R4.3 Country/Team: keep the native select as the base and add a text-filter combobox on top (type "Ger", "Alle", "Deu"; aliases and NOC codes such as GER, GBR, USA; names in the page language). Check: typing a three-letter NOC code or the French name finds the team on a phone. Do not add `autocomplete="country-name"`: the field asks for the team represented, not the address country. [Visual] [Assumed benefit; the GOV.UK component itself is retired, so use a maintained combobox]
- R4.4 Phone: `type="tel"`, `autocomplete="tel"` (not `tel-national`: users are worldwide), hint "Include the country code, for example +41 21 555 01 23", accept any punctuation, validate with libphonenumber on the server only as a warning. On OLY/email forms either mark it "(optional)" and say what it is used for, or drop it. Check: "+7 (701) 123-45-67" is accepted. [Markup/behaviour + one hint line = Visual]
- R4.5 Names: the current labels "First / Given name" and "Last name / Surname" already follow W3C/GOV.UK advice better than plain First/Last; in FR/ES check the same pair is used. Add `spellcheck="false"` and `autocapitalize="words"`; say "as on your passport or Olympic accreditation" if WOA verifies against Games records; do not block single-letter or single-word names; consider not requiring the family name for mononymous athletes. [Markup/behaviour; hint text = Visual] [Assumed: how WOA verifies identity is unknown]
- R4.6 Submission form dates (`type=date`): acceptable for recent project dates under GOV.UK's "recent past" rule, but the native picker differs by browser and language; make sure typing works and add the same text fallback wording in errors. [Markup/behaviour] [Assumed: not tested on iOS/Android]

### Gaps
- GOV.UK's 2013 finding is qualitative (no percentages) and says only a minority struggled; no published quantitative comparison of three selects versus three text fields was found.
- No public study compares a country select with an autocomplete for older or non-English-speaking users; GOV.UK itself says more research is needed on international phone numbers.
- The publication date of the W3C personal-names article was not in the fetched text.

## 5. Mobile: input types, autocomplete, inputmode, autocapitalize, touch targets, keyboards

### Takeaway
Sizes are already right on WOA (44 px controls, 17 px text, stacked layout at 600 px and below). What is missing is the attribute layer that gives the right keyboard and autofill: several email and phone fields are plain text and the contact form has no autocomplete at all.

### Cited Findings
- Baymard (2015): 54% of mobile sites failed to invoke optimised keyboards for phone, ZIP or card fields; 79% did not disable autocorrect on name, address and email fields; names should have autocorrect off and `autocapitalize="words"`; email fields should set `autocapitalize="off"` even with `type="email"`. — [Baymard, 2015](https://baymard.com/blog/mobile-touch-keyboards)
- web.dev Learn Forms (date not shown): correct `autocomplete` values make browsers fill the right data; autofill makes forms faster, removes the need to remember or retype, and has accessibility benefits; browsers store values against the `name` attribute. — [web.dev, Learn Forms: Autofill](https://web.dev/learn/forms/autofill)
- GOV.UK email addresses (accessed Dec 2026): `type="email"`, `autocomplete="email"`, `spellcheck="false"`; room for 254 characters with at least 30 visible; say what the address will be used for; allow paste; warn about common domain typos but let people continue; avoid confirmation loops unless needed. — [GOV.UK email addresses](https://design-system.service.gov.uk/patterns/email-addresses/)
- WCAG 2.2 (W3C Recommendation, 2023, republished 12 December 2024), 1.3.5 Identify Input Purpose (AA): the purpose of fields collecting information about the user must be programmatically determinable when the purpose is in the WCAG list (name parts, email, tel, bday parts and others). 2.5.8 Target Size (Minimum) (AA): pointer targets at least 24 by 24 CSS px, with exceptions for spacing, inline targets, an equivalent control, and controls sized by the browser. — [W3C WCAG 2.2, 2024](https://www.w3.org/TR/WCAG22/)
- NN/g (2019): touch targets should be at least 1 cm × 1 cm physically, with enough spacing; older users with reduced dexterity benefit from larger controls. — [NN/g, Harley, 2019](https://www.nngroup.com/articles/touch-target-size/)
- Zuko (vendor, 2025): across all forms mobile conversion is 47.5% against 54.5% on desktop. — [Zuko, vendor, 2025](https://www.zuko.io/benchmarking/form-type-benchmarking)

### Inferences
- R5.1 Contact form: add `autocomplete` (`given-name`, `family-name`, `organization`, `email`, `tel`), `type="email"`, `type="tel"`. Check: Chrome/Safari autofill fills five fields in one tap. [Markup/behaviour] [Observed gap]
- R5.2 Submission form: `type="email"` on email, `type="tel"` on phone. [Markup/behaviour] [Observed gap]
- R5.3 All email inputs: `autocapitalize="off"`, `spellcheck="false"`; all name inputs: `autocapitalize="words"`, `spellcheck="false"`, `autocorrect="off"`. [Markup/behaviour]
- R5.4 Add `enterkeyhint="next"` on single-line fields and `enterkeyhint="send"` on the last one. [Markup/behaviour] [Assumed benefit; no source fetched for this attribute]
- R5.5 Sizes pass: 44 px inputs and 24 px checkboxes inside tappable labels exceed the 24 px minimum; 17 px input text avoids the iOS zoom-on-focus that happens below 16 px. No change. [Observed for sizes; the iOS zoom rule is stated from general knowledge, no source fetched]
- R5.6 At 390 px check the three date selects in one row: with translated words ("month", "année") in about 100 px each the chosen value may be cut. [Assumed, needs a 390 px check]
- R5.7 Keep the submit button visible above the on-screen keyboard and do not disable zoom. [Assumed, needs a device check]

### Gaps
- The web.dev mobile-forms page returned 404, so no web.dev citation for target size, font size or `enterkeyhint`.
- Baymard's keyboard benchmark is from 2015 and covers US e-commerce sites.

## 6. WCAG 2.2 success criteria that apply to these forms and how to test them

### Takeaway
Nine criteria matter here. On code inspection WOA passes target size and status messages, partly passes labels and input purpose, and has nothing in place for error identification and suggestion because there is no validation layer.

### Cited Findings
All criteria text below is paraphrased from the W3C Recommendation (2023, republished 12 December 2024). — [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- 1.3.5 Identify Input Purpose (AA): fields about the user expose their purpose (in HTML, via `autocomplete` tokens).
- 2.5.8 Target Size (Minimum) (AA, new in 2.2): 24 × 24 CSS px or one of the listed exceptions.
- 3.2.6 Consistent Help (A, new): contact details or help links repeated across pages appear in the same relative order.
- 3.3.1 Error Identification (A): when an error is detected automatically, the field is identified and the error described in text.
- 3.3.2 Labels or Instructions (A): labels or instructions are provided when input is needed.
- 3.3.3 Error Suggestion (AA): when the fix is known, it is suggested.
- 3.3.4 Error Prevention (Legal, Financial, Data) (AA): for submissions that create legal commitments, at least one of reversible, checked, or confirmed.
- 3.3.7 Redundant Entry (A, new): information already entered in the same process is auto-filled or selectable, not asked again.
- 3.3.8 Accessible Authentication (Minimum) (AA, new): no cognitive function test (remembering a password, solving a puzzle) in a login step unless an alternative or help mechanism exists; password-manager fill and paste count as help.
- 4.1.3 Status Messages (AA): status messages are exposed through roles so assistive technology announces them without a focus change.
- W3C WAI forms tutorial (2022): techniques for the above: error list before the form, `aria-describedby`, `role="alert"`, title change. — [W3C WAI, 2022](https://www.w3.org/WAI/tutorials/forms/notifications/)
- GOV.UK (accessed Dec 2026) ties `autocomplete` on name, email, phone and date-of-birth fields to 1.3.5 for production services. — [GOV.UK date input](https://design-system.service.gov.uk/components/date-input/)

### Inferences
Assessment against the review build (code inspection, not an audit with assistive technology):
- 1.3.5: OLY/email forms pass for name, email, phone; fail for date of birth (no `bday-*`). Contact form fails (no tokens). Submission form passes for the personal fields. Test: inspect `autocomplete`; run browser autofill. Fix R4.1/R4.2, R5.1. [Markup/behaviour] [Observed]
- 2.5.8: passes (44 px inputs and button; checkboxes are inside labels; native file inputs fall under the browser-control exception). Test: DevTools box model at 390 px. [Observed]
- 3.2.6: contact email is in the footer on every page; the email page also shows support@thewoa.org inside the content. Test: compare order across the five pages. Likely passes. [Assumed]
- 3.3.1 / 3.3.3: OLY form detects nothing in the browser; the other forms rely on native bubbles, which name one field at a time, vanish after a few seconds and follow the browser language. Test: submit empty with keyboard and with VoiceOver/NVDA. Fix R3.1–R3.4. [Observed that no custom errors exist; bubble behaviour Assumed]
- 3.3.2: visible labels exist; gaps are the unmarked required fields on OLY/email, the month and year selects with no visible label, the unassociated question text for the checkbox and radio groups, and the two placeholder-only inputs. Test: screen-reader pass through each form; axe or Lighthouse. Fix R2.2, R2.4, R4.1, and fieldset/legend for the two groups. [Markup/behaviour for grouping; Visual for markers] [Observed]
- 3.3.4: registering for OLY means agreeing to a Code of Conduct and Terms, which is arguably a legal commitment; "checked" (validation with a chance to correct) would satisfy it. Fix R3.1. [Assumed legal reading]
- 3.3.7: the email-request form asks the same six items as OLY, and the email page says applicants also receive the OLY certificate. They are separate processes, so the criterion is not triggered, but a person doing both types twice. [Observed] Idea: one combined form with a tick for "also request an olympian.org address". [Visual] [Assumed product decision]
- 3.3.8: no login in the redesign; applies to webmail.olympian.org (outside scope) and would apply if a CAPTCHA were put on a login. [Observed: no authentication in the build]
- 4.1.3: the success line has `role="status"`, but the element is created at the same moment as its text; live regions are announced reliably only when the region already exists. Safer: move focus to a heading in the confirmation. Test: VoiceOver iOS, TalkBack, NVDA. [Markup/behaviour] [Assumed, needs AT test]
- Test routine for each form: keyboard only (Tab order, visible focus, submit with Enter); screen reader read-through; submit empty and with a wrong email; browser autofill; 320 px width and 200% zoom with no horizontal scroll (1.4.10); automated axe run; greyscale check of error states.

### Gaps
- No assistive-technology or device testing was done; statuses above are from markup and CSS.
- The European Accessibility Act and EN 301 549 obligations for WOA (a Swiss-based association) were not researched.

## 7. File uploads

### Takeaway
Ask for files only when essential, state type and size limits before the person chooses a file, accept several files in one control, check on the client and the server, and give specific errors. WOA's upload has the hint but none of the checks, and at present the files would not be sent at all.

### Cited Findings
- GOV.UK file upload (accessed Dec 2026; guidance and component updated Oct 2025 to July 2026): only ask for an upload if critical to the service; the improved component has an always-visible drop zone and a "Choose file" button; `multiple` is supported since Oct 2025; standard error set: no file selected, wrong type (must be X or Y), too large (must be smaller than N MB), empty file, virus, password protected, upload failed try again, too many files. Research: Dragon voice users cannot activate native file inputs; the improved component adds voice access; colours and states were revised in Feb 2026 so that added files are easier to see. — [GOV.UK file upload](https://design-system.service.gov.uk/components/file-upload/)
- NN/g (2016): state input and format requirements up front. — [NN/g, Whitenton, 2016](https://www.nngroup.com/articles/web-form-design/)

### Inferences
- R7.1 Fix transport first (R1.2). [Markup/behaviour] [Observed]
- R7.2 One input with `multiple` and `accept="image/jpeg,image/png"` instead of four inputs; show the list of chosen files with name, size and a remove button. Check: selecting three photos at once works on iOS and Android; a PDF is refused with a message. [Visual]
- R7.3 Move the limits out of the label into a hint tied with `aria-describedby`, and reword in plain terms: "JPEG or PNG, up to 4 photos, each between 1 MB and 5 MB". Phone photos from recent devices are often HEIC and above 5 MB, so either accept HEIC and a higher limit or say how to export. [Visual, text] [Assumed: typical phone photo sizes not sourced]
- R7.4 Client check of type and size on selection, server check again; error wording from the GOV.UK set (The selected file must be a JPEG or PNG / must be smaller than 5 MB). The "min. 1 MB" rule needs its own message that explains why (print quality). [Markup/behaviour + error text]
- R7.5 Show progress during upload ("Uploading 2 of 3…") and keep the button disabled only while sending; uploads of 5–20 MB on mobile data take long enough for people to leave. [Visual] [Assumed timing]
- R7.6 Remove the asterisk from the `aria-label` of optional inputs 2–4 (disappears with R7.2). [Markup/behaviour] [Observed]

### Gaps
- No quantitative research on upload abandonment or on progress indicators for uploads was found in the sources fetched.
- Baymard and NN/g articles specific to file upload were not located.

## 8. Consent and privacy

### Takeaway
The opt-in checkbox is correctly unticked and separate from the terms, which matches the GDPR. What is missing is the information layer: no link to the terms being agreed to, no privacy link at the forms, one consent that bundles three recipients, and no explanation of why date of birth and phone are needed.

### Cited Findings
- GDPR (2016), Recital 32: consent needs a clear affirmative act such as ticking a box; silence, pre-ticked boxes or inactivity are not consent; where processing has several purposes, consent is needed for all of them; the request must be clear, concise and not unnecessarily disruptive. — [GDPR Recital 32, 2016](https://gdpr-info.eu/recitals/no-32/)
- GDPR (2016), Article 7: the controller must be able to demonstrate consent; a consent request inside a wider declaration must be clearly distinguishable and in plain language; withdrawal must be as easy as giving consent and the person must be told so beforehand; making a service conditional on consent to processing that is not necessary for it weighs against the consent being freely given. — [GDPR Art. 7, 2016](https://gdpr-info.eu/art-7-gdpr/)
- GDPR (2016), Article 5(1)(c): personal data must be adequate, relevant and limited to what is necessary for the purpose (data minimisation); 5(1)(b) purpose limitation; 5(1)(e) storage limitation. — [GDPR Art. 5, 2016](https://gdpr-info.eu/art-5-gdpr/)
- The Manifest survey (2018, via press release; sample size not stated there, secondary reports say about 500 US respondents): over 80% had recently abandoned at least one online form; 29% named security concerns and 27% form length as the reason; nearly 70% abandon entirely while 20% follow up with the organisation later; 30% return because they need something they cannot get another way. — [The Manifest via PR Newswire, 2018](https://www.prnewswire.com/news-releases/most-people-dont-finish-online-forms-citing-security-concerns-and-form-length-300631039.html)
- Baymard (2020, updated 2025): 14% of 1,026 surveyed shoppers would never give a phone number; unexplained required phone fields led test participants to enter false numbers or leave; a short inline explanation resolves most concerns. — [Baymard, 2020/2025](https://baymard.com/blog/explain-phone-number-field)
- GOV.UK (accessed Dec 2026): say what an email address will be used for so people trust it will not be misused. — [GOV.UK email addresses](https://design-system.service.gov.uk/patterns/email-addresses/)
- GOV.UK Service Manual (2018): the question protocol, justify every question before asking it. — [GOV.UK Service Manual, 2018](https://www.gov.uk/service-manual/design/form-structure)

### Inferences
- R8.1 Link "WOA Terms and Conditions" in the checkbox label to the actual terms (page or PDF, opening in a new tab so typed data stays). Today a person must agree to a document they cannot open from the form, and the build has no terms page. Check: the label contains a working link in EN/FR/ES. [Visual, a link] [Observed]
- R8.2 Put one short privacy line with a link to `/privacy-policy/` directly above each submit button (who receives the data, for what, how long, how to withdraw). Check: visible without scrolling to the footer on all four forms, including Contact. [Visual] [Observed gap]
- R8.3 News opt-in names three senders (WOA, the person's NOA, the IOC) in one tick. Under Recital 32 and Art. 7 separate purposes or controllers call for separate, specific choices; split into up to three ticks or state clearly that WOA shares the address with the other two. Legal wording to be confirmed by WOA's counsel. [Visual] [Assumed legal reading; no regulator guidance was fetched]
- R8.4 Store proof of consent for each tick (text shown, language, timestamp, form version). The CMS already stores `consent_at` for newsletter sign-ups; extend it to the Code of Conduct, Terms and Microsoft agreement ticks. [Markup/behaviour] [Observed partial]
- R8.5 Data minimisation: say next to "Date of Birth" why it is asked (to verify Olympian status against Games records) and keep Phone optional with a reason, or remove it. On the submission form, question 16 asks for names of participating Olympians, which is third-party personal data that the consent line then allows WOA to publish; add a sentence that the submitter has their agreement. [Visual, hint text] [Assumed purpose of the date of birth]
- R8.6 The submission consent line combines "the information is true" with "WOA may publish it"; split into two statements so the publication permission is distinguishable (Art. 7(2)). [Visual, text]
- R8.7 Honeypot and rate limiting store no extra personal data beyond IP in memory; no cookie banner is needed for them. [Observed in `forms.js`]

### Gaps
- No controlled study was found that measures how a privacy note or trust wording next to a non-commerce form changes completion; the Manifest figure (29% security concerns) is self-reported and from 2018, and its methodology was not in the release.
- ICO and EDPB consent guidance could not be fetched (403); the GDPR text itself is the only legal source here. Swiss nFADP requirements for WOA were not researched.
- The original Manifest report page returned 403; figures are from its press release.

## 9. After submit: confirmation, "what happens next", saving progress, abandonment causes

### Takeaway
A confirmation should say that the form arrived, give a reference, say what happens next and when, and give a contact; an email copy should follow. WOA shows one generic line and sends nothing to the person, and long forms have no way to pause.

### Cited Findings
- GOV.UK confirmation pages (accessed Dec 2026): must include a reference number if there is one, what happens next and when, contact details, links to what people are likely to need next, a feedback link, and a way to save a record; research found some users bookmark the confirmation page as a receipt. — [GOV.UK confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/)
- GOV.UK check answers (accessed Dec 2026): a review step before submit raises confidence and reduces errors; "Change" links return to the review page. — [GOV.UK check answers](https://design-system.service.gov.uk/patterns/check-answers/)
- GOV.UK Service Manual (2018) and Silver (2017): splitting a form into pages lets the service save answers as the person goes and prompt them to finish later. — [GOV.UK Service Manual, 2018](https://www.gov.uk/service-manual/design/form-structure), [Smashing Magazine, Silver, 2017](https://www.smashingmagazine.com/2017/05/better-form-design-one-thing-per-page/)
- W3C WAI (2022): after submit, announce success in the page title and in a message; move focus appropriately. — [W3C WAI, 2022](https://www.w3.org/WAI/tutorials/forms/notifications/)
- Abandonment numbers: Baymard (2024) 17% abandoned over checkout complexity; The Manifest (2018) over 80% have abandoned a form, 29% for security concerns, 27% for length, nearly 70% never come back; Zuko (vendor, 2025) 60.7% of registration-form sessions and 51.6% of application-form sessions end in completion, 47.4% for contact forms. — [Baymard, 2024](https://baymard.com/blog/checkout-flow-average-form-fields), [The Manifest via PR Newswire, 2018](https://www.prnewswire.com/news-releases/most-people-dont-finish-online-forms-citing-security-concerns-and-form-length-300631039.html), [Zuko, vendor, 2025](https://www.zuko.io/benchmarking/form-type-benchmarking)
- NN/g (2013): users aged 65+ were almost twice as likely as younger users to give up on a task and blamed themselves for problems 90% of the time. — [NN/g, Nielsen, 2013](https://www.nngroup.com/articles/usability-seniors-improvements/)

### Inferences
- R9.1 Replace the one-line success message with a confirmation block per form: heading (focus moved to it), what was sent, what happens next and by when, who to contact, and a next link. Draft content to confirm with WOA: OLY: "We check your Olympian status and email your OLY certificate within N working days"; Email: "The admin team emails set-up instructions to the address you gave"; Contact: "We reply to info@thewoa.org enquiries within N working days"; Submission: "We review the practice and may publish it in Best Practices". Check: each of the four forms shows its own text in EN/FR/ES. [Visual] [Assumed: WOA's real turnaround times are unknown and must come from WOA]
- R9.2 Send a confirmation email to the address given, with a copy of the answers and a reference. This also catches mistyped addresses early. [Markup/behaviour on the server; email template = Visual] [Observed: no email is sent today]
- R9.3 Give each submission a short reference (the CMS document id is enough) and show it in the confirmation and the email. [Markup/behaviour + small Visual]
- R9.4 Submission form: keep a draft in the browser (`localStorage`) as the person types and offer "Continue where you left off" on return; say so near the top. Text answers can be saved, files cannot. Check: reload the page mid-form, answers are still there. [Markup/behaviour + one line of text] [Assumed benefit; granular saving is recommended by GOV.UK/Silver, no numbers]
- R9.5 Before the submission form, list what to prepare (project dates, participant numbers, a quote, 1–4 photos, social handles) and an honest time estimate. [Visual] [Assumed benefit; the GOV.UK page fetched does not cover this point]
- R9.6 While sending, change the button text ("Sending…") and prevent double submit; today it is only disabled. [Visual, small] [Observed]
- R9.7 Grants: the page has dates and criteria but no way to act. Add a "How to apply" block: who applies (the NOA), where the application form or template is, the deadline (30 June 2026, 17:00 CET is already on the page), and the contact. Check: a visitor can reach an application document or address in one click. [Visual] [Observed gap; whether WOA publishes the application form publicly is unknown]
- R9.8 Measure before and after: record form views, starts, submits and failed submits per form and language (cookieless), to compare with the Zuko reference points above. [Markup/behaviour] [Assumed]

### Gaps
- No public benchmark exists for membership or association registration forms; Zuko's figures are vendor data and Baymard's are from retail checkout.
- No source with numbers was found on the effect of confirmation emails or save-and-resume on completion.
- WOA's actual processing times, verification steps and who answers each form are unknown.

## 10. Spam protection without CAPTCHA

### Takeaway
W3C advises non-interactive protection first; a honeypot plus rate limiting, which WOA already has, is the recommended starting point. Add a time check and server-side validation before considering any challenge.

### Cited Findings
- W3C, Inaccessibility of CAPTCHA (Group Draft Note, 16 December 2021, updating the 2019 Note): CAPTCHAs often stop people with disabilities from completing the task; traditional CAPTCHAs are described as largely inaccessible and insecure; a CAPTCHA takes 32 seconds on average; text CAPTCHAs assume users can read and reproduce English; honeypots are easy to implement and should be considered; well-tuned heuristics match visual CAPTCHA results; non-interactive approaches are preferred because they pose no accessibility barrier; reCAPTCHA v2 falls back to an inaccessible challenge and its audio alternative is sometimes no longer offered. — [W3C, 2021](https://www.w3.org/TR/turingtest/)
- Baymard (2018): article title states that CAPTCHAs have an 8% failure rate, 29% if case sensitive (article body was not accessible, so sample and method are not confirmed here). — [Baymard, 2018](https://baymard.com/research-articles/captchas-in-checkout)
- WCAG 2.2 (2024), 3.3.8: a puzzle-type test is not allowed in an authentication step without an alternative or help mechanism. — [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### Inferences
- R10.1 Keep the honeypot. Make it safer for real users: it is already `tabindex="-1"`, `aria-hidden`, `autocomplete="off"`; give it a name that password managers and autofill will not fill (not "email", "name", "url"; `_hp` is fine). Check: browser autofill leaves it empty. [Markup/behaviour] [Observed]
- R10.2 Add a time trap: record when the form was rendered and treat a submit in under about 3 seconds as a bot; treat it the same way as the honeypot (silent accept, not stored). [Markup/behaviour] [Assumed threshold; W3C names heuristics but gives no number]
- R10.3 The honeypot is added only by JavaScript when the CMS is connected, and the endpoint accepts posts without it, so a bot posting straight to the API skips it. Add a server-issued token or signed timestamp. [Markup/behaviour] [Observed in source]
- R10.4 Server-side validation (R3.6) and the existing rate limit (10 per 10 minutes per IP) remove most junk. The limit is per IP in memory; an NOA office or a Games village behind one address could hit it. Return a clear message, not a silent redirect. [Markup/behaviour] [Observed limit; shared-IP risk Assumed]
- R10.5 Do not add reCAPTCHA v2 or image puzzles. If spam persists, use a non-interactive check and keep a plain email address as the fallback contact route. [No visual change]

### Gaps
- No independent measurement of honeypot or time-trap effectiveness was found; W3C recommends them without figures.
- The Baymard CAPTCHA article body could not be read.

## 11. Older users

### Takeaway
NN/g's studies show people over 65 are slower, make about twice as many errors, give up more often and blame themselves; the fixes are the same ones listed above, applied more strictly: typed input over long lists, forgiving formats, plain and persistent error messages, large text and targets.

### Cited Findings
- NN/g (2013; 31 seniors in the 2013 round): users aged 65+ were 43% slower than users aged 21–55; success rate 55.3% vs 74.5%; time on task 7:49 vs 5:28; 2.4 errors vs 1.1; ability to use websites declines 0.8% per year between ages 25 and 60; seniors blamed themselves 90% of the time against 58% for younger users and were almost twice as likely to give up; recommendation of at least 12-point default type; forms should accept hyphens and parentheses in phone and card numbers. — [NN/g, Nielsen, 2013](https://www.nngroup.com/articles/usability-seniors-improvements/)
- NN/g (2019 update of the older-adults research): older users still make more mistakes; sites that accept input in only one format frustrate them; error messages are often missed or misread because of wording or placement, and simplicity matters more than usual; tiny type and small buttons, drop-downs and links remain common problems; a participant could not use a date and time selector and wanted to type. — [NN/g, Kane, 2019](https://www.nngroup.com/articles/usability-for-senior-citizens/)
- NN/g (2019): larger touch targets help seniors with declining dexterity; minimum 1 cm × 1 cm. — [NN/g, Harley, 2019](https://www.nngroup.com/articles/touch-target-size/)
- GOV.UK (2013, accessed Dec 2026): in research some users could not scroll long lists, tried to type into selects, or could not close them. — [GOV.UK Design Notes, 2013](https://designnotes.blog.gov.uk/2013/12/05/asking-for-a-date-of-birth/), [GOV.UK select](https://design-system.service.gov.uk/components/select/)

### Inferences
- For WOA the highest-risk control for a 60–90-year-old Olympian is the year select: a person born in 1950 must scroll past 66 years on a phone wheel. R4.1 (typed date) is the single change with the clearest fit to this audience. [Observed control; benefit Assumed from GOV.UK and NN/g findings]
- Text size is fine: 17 px inputs and 15 px labels are at or above NN/g's 12-point (16 px) mark for inputs; labels at 15 px are slightly under it. Raising labels to 16–17 px costs nothing. [Visual, small] [Observed]
- Error messages must stay on screen until fixed (not native bubbles that disappear) and say exactly what to do, in the page language (R3.2–R3.4). [Visual]
- Forgiving input everywhere: spaces and punctuation in phone numbers, month typed as a word or number, leading zeros optional, trailing spaces trimmed in email. [Markup/behaviour]
- Because seniors give up about twice as often and blame themselves, a visible human contact next to each form ("Need help? Email …") is cheap insurance; the email page already does this with support@thewoa.org. [Visual, one line]
- Never time out a form or clear it on error. [Markup/behaviour] [Observed: failure path currently redirects and clears, see R1.3]

### Gaps
- NN/g's quantitative comparison is from 2013; the 2019 article reports no new numbers publicly (they are in the paid report).
- No research specific to retired athletes or to older users filling forms in a second language was found.
