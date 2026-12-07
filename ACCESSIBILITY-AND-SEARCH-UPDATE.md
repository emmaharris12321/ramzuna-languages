# Accessibility, navigation and site search

Based on the complete performance-priority project. Existing page compositions, card styles, content, optimised images, application data, academic dates and scholarship records are retained. No package dependencies added.

## Search

- `/search` is accessible from the top bar, mobile navigation and footer. It uses static HTML and a small local matching script; no external search service, analytics or API credentials are required. Search data is only loaded with the search page.
- Index: 46 public static page entries, 19 published blog articles, 23 published Palestinian Voices pieces and 152 scholarship listings (240 total at this snapshot). Dynamic collections and scholarship entries are rebuilt from their source data at build time; drafts are excluded. Scholarship links open the existing directory with the matching title in its search field, without changing the opportunity status.
- Searches titles, descriptions, keywords and categories, not the full text of all articles and lessons. Results are ranked by title relevance and all entered words; accent and basic Arabic vowel-mark normalisation, category filtering, a live result count, pagination in increments of 20 and no-result messaging are provided. Submitting saves the query in the URL. No-JavaScript users can browse the indexed links. Add or update static page metadata in `src/data/search-pages.json` when routes or titles change; the test checks all indexed routes exist.
- The index includes all scholarship listings, including closed or unverified entries. The existing directory remains the source for eligibility and status. The search page does not claim that results are open.

## Navigation and accessibility

- Explicit click/keyboard desktop disclosure menus, expanded states, associated panels, outside-click and Escape dismissal. The compact navigation remains until 1280px (chosen to avoid crowded desktop menus). The mobile menu includes Search, Contact and Donate, named navigation landmarks and current-page states. A no-JavaScript navigation list provides basic access to links.
- FAQ buttons now report state and hide collapsed content from the keyboard and accessibility tree. Open panels no longer use a fixed measured height, avoiding clipping after zoom or rotation.
- Theme buttons expose pressed state; decorative header and logo imagery is excluded from duplicate screen-reader announcements. Keyboard focus indicators, reduced-motion counter behaviour, stable heading text and skip-link/anchor positioning are improved. Scroll animations reveal content when it receives keyboard focus.
- Sticky Contact/Donate strip is omitted from blog, poetry, resources, scholarship and individual class/lesson pages and search. The footer and mobile menu still provide those links; ordinary outreach pages retain the strip. Back-to-top position adapts to the reading layout.
- Cookie preference controls are hidden until displayed, so invisible buttons do not receive focus. Wording no longer assumes that continued use grants consent. The existing local preference storage is retained. This is not an implementation of consent management for third-party tracking and is not a legal audit; review the privacy notice against any actual hosting/analytics services before adding tracking.

## Validation

`node scripts/test-site-search.mjs` passed; all 46 static route references exist and ranking/normalisation assertions passed. `node scripts/test-priority-data.mjs` passed all 20 previous assertions. Standalone TypeScript checks of main.ts and the search client script passed. Isolated Chromium fixtures with the updated client scripts and search CSS passed at 320, 375, 390, 430, 768, 1024, 1280 and 1440 CSS px (not the complete Astro site). Query URL handling was not exercised by the isolated browser fixture because navigation is blocked in this environment.

Full Astro build remains blocked: offline npm ci cannot retrieve zwitch 2.0.4; the local Node version 22.16.0 also falls below the >=22.19.0 requirement of a locked dependency. Use a compatible Node release and run `npm ci`, `npm run build`, then `npm run preview`. No package manifest or lockfile changes. Run `scripts/check-navigation-browser.py` against a working preview or deployment and the existing responsive browser smoke test. Native Safari/VoiceOver, comprehensive colour-contrast and WCAG audit, URL deep-link behaviour on deployment, and real-device visual review remain outstanding. Manual checks: keyboard and VoiceOver traversal, rotor landmarks, text scaling/zoom, landscape, Arabic titles, wide tables, menu close/return focus, search results and scholarship query links. No claim of WCAG compliance.
