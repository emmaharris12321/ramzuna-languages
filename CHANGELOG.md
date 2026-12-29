## 2026-12-29 — Compact mobile homepage

- Corrected the stretched Get Involved cards and full-width CTA buttons: a bounded reading column, quieter card edges, smaller icons, natural heights, and content-width actions.
- Removed testimonial boxes, shadows and heavy colour fills. Students and teachers are two plain editorial rows with left-aligned text and controls below the quote at every width, including Safari page zoom.
- Extended the compact article list to narrow tablets/touch viewports to prevent an orphaned two-column story card, and let the application links wrap naturally.
- Preserved all seven quotations, About > Annual Reports, the original 2026 report PDF, the full scholarships directory and existing website content.

## 2026-12-29 — Refined testimonial layout and About navigation

- Replaced oversized pastel testimonial blocks with compact, wide white panels, centred headings and restrained green/burgundy accents.
- Positioned arrows on opposite sides of the quotation on desktop and below it on mobile; corrected missing slide indicators by using static, scoped buttons.
- Moved Annual Reports into the existing About dropdown, linking to the 2026 report's read/download section on Transparency, and restored the original top-level navigation spacing.
- Preserved every existing quotation, the original 2026 report PDF, all scholarships and other website content.

## 2026-12-29 — Student and teacher testimonials

- Replaced the mixed testimonial card carousel on the homepage with two full-width editorial bands, one for students and one for teachers.
- Each band has its own previous/next buttons, slide indicators and mobile swipe support; no portraits, avatars, autoplay or fixed card heights.
- Preserved all seven currently published testimonials and their attribution, without activating dormant sample testimonials.
- Kept the Ramzunā colour palette, responsive spacing and dark mode. Annual Reports, the 2026 PDF, all scholarships and all other pages are unchanged.

## 2026-12-28 — Annual Reports navigation and 2026 impact report

- Added the Annual Reports dropdown to the site navigation, with a direct link to the 2026 Annual Impact Report PDF.
- Included the supplied final 15-page PDF unchanged in public/reports/annual-impact-report-2026.pdf.
- Replaced the request-only report copy on the Transparency page with read and download actions, and added a footer link.
- Retained all scholarships, resources, homepage design and application status behaviour.

## 2026-12-27 — Mobile homepage layout correction

- Aligned all homepage learning, involvement and voices sections to one content rail below 900px; reduced adjacent-section padding and heading gaps.
- Replaced forced two-column Get Involved panels with independent, single-column white cards, coloured edge accents and accessible full-width actions; retained original content and desktop composition.
- Displayed poetry cards at full width below 768px; preserved original artwork and links.
- Removed the floating contact/donate overlay on the homepage only; kept the existing navigation and footer links, and moved mobile back-to-top to the footer.
- No changes to the scholarships database or interior page content.

## 2026-12-26 — Homepage visual and mobile polish

- Retained every homepage section, its order, original copy, photographic gallery, artwork, brand colours, links, statistics and existing scripts. Added homepage-only refinements to the existing layout rather than replacing it.
- Harmonised panel spacing, corner radii, subtle exterior shadows and section rhythm; improved prominent action buttons and the impact band. On phones the existing free-learning badge sits below the photo gallery, leaving its photographic controls clear.
- Mobile teaching and participation cards use practical widths and larger tap areas; small-screen poetry uses the existing covers with wider reading space. The same three blog stories use compact illustrated rows rather than a sideways-scrolling strip. The original timeline, academic calendar and testimonial controls are retained, with a matching dark appearance for testimonials.
- The full scholarship directory, language resource directory (including LingvoBerry), search and interior pages are identical to the Mobile Plus release. Only homepage-specific styles and identifying class hooks were changed.

## 2026-12-26 — Mobile browsing continuity and clearer filtering

- Scholarship results show removable active-filter chips, an Edit filters action and compact pagination above and below results on phones. Filters, search and page position are restored from the URL, so refreshed or shared links retain the selected view. The complete listing content, 323 records, visual card treatment and provider links are unchanged.
- Selecting a language on mobile now hides the language picker until Choose another language is used. Keyboard focus is transferred to the chosen heading or previous selection, and language, topic, format and search are restored via URL parameters. A text-only resource index is available before scripting is ready or when JavaScript is unavailable, using the existing source data; all LingvoBerry and other resource links remain unchanged.
- Global site search now keeps its URL in sync with live filters and uses larger mobile input and result-loading controls. Desktop content and the previous mobile navigation refinements are retained.

## 2026-12-26 — Mobile-first navigation and resource browsing

- Improved mobile spacing and reading widths on interior pages while retaining desktop layouts, the existing illustrations and brand colours. Enlarged real navigation/consent touch targets, kept menus scrollable within the device viewport, and prevented floating actions from competing with open menus or consent controls.
- Scholarship browsing on phones now has a jump to search, collapsed secondary academic filters with a visible selection summary, accessible previous/next and jump-to-page controls, larger metadata and clearer provider buttons. Kept all 323 records, the raised white cards, coloured borders and filters.
- Language selection now uses compact illustrated rows on phones; the chosen-language banner is smaller, and resource descriptions have full-width space before format/action labels. LingvoBerry entries and all other language resources remain intact. Added a direct scholarship card to the Resources index for discoverability.

## 2026-12-26 — LingvoBerry English learning resources

- Added LingvoBerry's Arabic-explained English course under English → Courses & general learning, and its graded reading library under English → Reading & news, using the supplied URLs and descriptions.
- Added optional descriptive copy to the existing resource entries and included it in resource search. The existing layout, topic/format filters and automatically calculated resource counts are retained; all other pages, assets and scholarship listings are unchanged.

## 2026-12-26 — Refined, elevated scholarship directory

- Further increased spacing between cards and gave them a fuller profile: 22–28 px corners, a stronger 5 px coloured lower rim and layered external shadows, with restrained hover elevation and reduced-motion support. White cards and green, burgundy and terracotta border accents remain.
- Removed the inset deadline box; clearer horizontal title, deadline and funding/level/eligibility sections use simple dividers, larger typography and a stronger official-information action. Mobile keeps full-width stacked cards, wider content rail with consistent side gutters, and two-column level choices where space permits.
- Reordered the existing search and status controls for faster access; made clear filters available without opening advanced filters. All existing scholarship data, application details, links, search/filter logic and pagination are unchanged. Only the scholarship route and this changelog are modified.

## 2026-12-26 — More generously spaced, raised scholarship cards

- Enlarged the responsive gap between white horizontal scholarship rows (roughly 20–31 px at typical browser font sizes, previously 12 px).
- Increased internal padding and corner rounding to 20 px. Introduced layered outward shadows and a thicker coloured lower edge, giving the cards a fuller raised appearance rather than an inset look. Kept the green, burgundy and terracotta border accents and dark-mode surfaces.
- CSS-only change to the scholarship directory; retained all 323 records, responsive structure, filters, pagination, links, expandable details and other pages without modification. Standalone layout preview regenerated; its listing markup and client script are identical to the previous preview.

## 2026-12-26 — Scholarship directory horizontal redesign

- Replaced tinted two-column cards with white full-width listings and green, burgundy and terracotta border accents. The deadline and official information action use outline treatments rather than filled panels. Status labels retain their semantic colours.
- Wide screens use horizontal title/status, deadline and funding/level/eligibility sections; tablets use a two-column arrangement with facts beneath; narrow screens stack the content. Expandable details use the full row. Natural heights and wrapping are retained; dark mode uses a neutral dark surface.
- Scope limited to the scholarship directory page. The 323-record database, frontmatter, search/filter form and client-side filtering/pagination/status script are unchanged, as are the homepage, navigation and other resources.
- Validated the rendered HTML structure for all 323 records against the database, checked the client script syntax and tested search, pagination, status and country filters using a mocked DOM. A full Astro build could not run because dependencies were unavailable in the local package cache; actual browser visual testing was not available. Standalone layout preview generated separately.

## 2026-12-26 — Upcoming scholarship status review

- Reviewed 31 upcoming listings. Promoted the two American University in Cairo fellowship records (Fellowships for Refugees and Swiss Fellowship for Inclusive Development) to Open based on the official Fall 2027 calendar (22 Dec 2026–17 Jan 2027; second cycle 6 Apr–6 May, subject to availability).
- Refreshed verification evidence and clarified that SFID funds a graduate diploma rather than a full master’s or research fellowship; credits can count toward MPP/MPA. The authenticated application form was not inspected.
- Retained all other statuses. PAUSE's institutional round remains pending confirmation of actual submission availability; JSPS standard postdoctoral round remains upcoming pending confirmation of submission arrangements.
- Total remains 323 listings; no additions or duplicates. Only scholarship JSON and the changelog were changed.

## 2026-12-26 — Selected Erasmus Mundus and European scholarship update

- Added 17 distinct Erasmus Mundus 2027–29 programmes with verified current full-scholarship pathways; retained Europubhealth+, GLOCAL and InterMaths without duplication. i-MESC's deadline is explicitly indicative; EMILDAI official indexed information verified despite restricted direct page access. Targeted regional eligibility covering Palestine is identified where documented.
- Added five European opportunities: SSHN Palestine research fellowship, Antwerp Master Mind, WBI MASTER.IN, Aalto Excellence and VU Amsterdam Fellowship. Distinguished research-stay support, full tuition waivers, partial grants and conditional additional awards. Previously listed KTH and Émile Boutmy were not duplicated; corrected Boutmy eligibility wording and documented refugee application-fee exemption.
- Editorial shortlist decision: Utrecht NL Scholarship (https://www.uu.nl/en/masters/general-information/application-and-admission/scholarships-and-grants/nl-scholarship), 1 Feb 2027 23:59 CET, €5,000/€10,000/€15,000 first-year only, retained as optional lead rather than published addition.
- The directory now contains 323 listings (301 + 22). Only the scholarship data and this changelog were modified; all other source files, page design, filtering and assets were preserved.

## 2026-12-26 — Selected upcoming Türkiye scholarships and Doha Tamim refresh

- Added three distinct, verified upcoming 2027 opportunities: YTB–IsDB Joint Scholarship for Palestine-eligible master’s and PhD study, Bilkent undergraduate tuition awards, and Bilkent fully funded Philosophy MA/PhD (early and regular admission rounds in one record).
- Refreshed the existing Doha Institute Tamim record, verified the 15 Jan 2027 admission deadline, and distinguished the revised single master’s scheme from older Sanad descriptions. No duplicate record added.
- The scholarship directory now contains 301 listings. Preserved all other entries and all website source/design files.
- Editorial watchlist (not published as confirmed opportunities): KAPSARC MPP, announced Jan–Jun 2027, https://kspp.edu.sa/graduate-studies/master-of-public-policy and https://kspp.edu.sa/graduate-studies/scholarship — verify non-Saudi/Palestinian eligibility, exact admission dates, tuition award amount and living costs when the call opens. Shafeeq Al Ghabra / Qaddumi Foundation annual Palestine-resident master’s scholarship at Doha Institute, https://qaddumi.org/en/shafeeq-al-ghabra-scholarship-for-2025-at-the-doha-institute-for-graduate-studies/ — monitor for a separate 2027–28 call and current funding conditions; general Doha admission deadline 15 Jan 2027 is not a confirmed separate award deadline.

## 2026-12-26 — Selected China and UAE scholarship update

- Compared the ten shortlisted Chinese opportunities with the existing directory; added nine distinct verified 2027 awards and refreshed the existing Harbin Institute of Technology CSC listing without duplicating it.
- Reverified the existing MBZUAI MSc Human-Computer Interaction entry (28 Feb 2027, 17:00 GST); updated funding, application fee, academic and language criteria without creating a duplicate.
- Clearly distinguished full and partial awards, specified application costs and deadlines where published, and retained all other existing opportunities. The directory now contains 298 listings.
- Scholarship layout, filters, site search, homepage, resources and all other source files remain unchanged.

## 2026-12-26 — Verified 2027/28 scholarship update

- Updated 6 existing entries and added 31 listings from the requested UK, Irish, Italian and Erasmus Mundus opportunities.
- Corrected Copty, Padua, Bocconi, GSSI Mathematics, Bseisu directory and Ireland–Palestine records; added university-specific Bseisu funds, GSSI Computer Science, InterMaths, PoliTO Mathematical Engineering and verified Irish/Italian merit awards.
- Separated admissions from awards and confirmed open calls from upcoming or unverified watchlist entries. Added exact deadlines and expiry timestamps where published; flagged the Copty conflicting dates, GSSI scholarship-count discrepancy and limited Padua second-round funding.
- Scholarship presentation, homepage, search, filters, design, lesson resources and other source files are unchanged.

## 2026-12-12: Student FAQs, curriculum flexibility and Palestinian scholarships

- Updated the student-facing FAQ and English curriculum section to explain that educators may select and adapt learning activities in response to learner needs, while curriculum objectives, intended learning outcomes and overall lesson organisation remain consistent.
- Refined the curriculum introduction to reflect the site's structured, outcomes-led approach.
- Updated Goldsmiths 2027 and HESPAL cycle information using current provider guidance.
- Added listings for the Polish Government Bilateral Scholarships for Palestine, HESPAL at the University of Stirling, and Strathclyde's scholarship for displaced Palestinian students. Where a 2027 call is not yet confirmed, the listing explicitly says so.
- Changed scholarship directory link text to “Further information” because some entries lead to specialist scholarship directories as well as provider pages.

# Changelog

All notable changes to the SwiftMove template are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2026-08-17

### Changed

- Upgraded Astro 6.2 → **7.2.2** (Vite 8, new Rust-based compiler, Sätteri Markdown pipeline).
- Upgraded Tailwind CSS and `@tailwindcss/vite` 4.2 → **4.3.3**.
- Upgraded `@astrojs/mdx` 5 → **7.0.5** and `@astrojs/sitemap` → **3.7.3**.
- Set `compressHTML: true` in `astro.config.mjs` so HTML whitespace stays lossless — Astro 7 defaults to JSX-style whitespace collapsing, which can drop spaces between adjacent inline elements.
- Now requires **Node.js 22.12+**.

## [1.0.0] - 2026-02-22

### Added

- Initial release, built with Astro and Tailwind CSS 4.

_Post-release maintenance without a version bump: upgraded to Astro 6.0 (2026-03-10) and refreshed all dependencies to Astro 6.2 / Tailwind CSS 4.2 (2026-05-03)._


## 2026-11-04 — Lesson 6 media and asynchronous PDFs

- Rebuilt Lesson 6 Hobbys according to the original Creative Commons lesson
  outline, using the four user-provided `.m4a` recordings and Vimeo embed.
- Retained existing portraits; added two sets of self-check exercises.
- Added six printable PDF study sheets for German Lessons 1–6.
- Added a reusable streaming/cancellable PDF download component with native
  direct-link fallback. Linked it from the German learning path and lessons 5/6.
- Patched the static `dist/` version and fixed a stale Lesson 5 stylesheet link.
- External audio/video remain network-dependent. Full Astro rebuild not verified.

## 2026-11-04 — Lessons 7–8; original media and PDF resources

- Replaced the Lesson 7 placeholder with the main *Farben* page and a separate extension page, following the user-supplied Creative Commons source files.
- Reused the two original Lesson 7 activity illustrations. Unavailable H5P embeds were adapted as original accessible quiz exercises.
- Added Lesson 8 *Personen beschreiben* as an adapted page following the source reading, speaking, listening and possessive-adjective structure.
- Added the original remote media URLs provided by the user: two M4A recordings (Yasmin and Max) and an MP4 interview. No audio or video bytes are bundled; the source host may restrict third-party playback.
- Added downloadable PDF study sheets for Lessons 7 and 8; asynchronous download enhancement, progress, cancel and direct links remain unchanged.
- Updated the German curriculum index; distributed editable `.astro` source files and assets only, without generated `dist/`.

## 2026-11-04 — Lessons 9 and 10

Added full editable Lesson 9 (Freunde) main, audio-guided Lesson 9 extension, and Lesson 10 (Studium) using the user-supplied media and verified original sequence. Added PDF study sheets 9–10; preserved asynchronous PDF downloads and updated curriculum navigation to all ten lessons. See `UPDATE-LESSONS-9-10.md`.

## Scholarship directory expansion – December 2026
- Added the Dr Mai Yamani Scholarship at SOAS with the published 2027/28 deadline, funding structure and Palestine-priority criteria.
- Updated St Andrews STEPS with its official scholarship catalogue page, confirmed 8 April 2027 deadline, two-award funding package and eligibility requirements.
- Updated the Imperial Bseisu listing with the 2027/28 invitation window, 2 April deadline and full-tuition-only award terms.
- Updated the Bseisu Foundation umbrella listing to distinguish partner-specific awards and staged publication of 2027/28 details.
- Added the Oxford Brookes Gaza Scholarship as a monitored opportunity, explicitly noting that a current application round and award terms are not yet published.
- Refined the central HESPAL listing to distinguish the confirmed 2026/27 criteria from the not-yet-published 2027/28 call.
- Existing entries already cover the Dima Alhaj Scholarship, Durham Palestine Educational Trust, Saïd Foundation, Chevening, Sussex, King's and Stirling HESPAL, Polish Government Bilateral Scholarships, and Strathclyde humanitarian/sanctuary funding; these were retained rather than duplicated.
