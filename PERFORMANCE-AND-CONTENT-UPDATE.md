# Performance, Safari readiness and content management

Baseline: `Ramzuna-final-polish-website.zip`. Approved page compositions, typography, cards, footer, colours, artwork, and programme information are retained. No changes to dependencies or lockfile.

## Performance

- The six slideshow photographs were correctly encoded as WebP; the two mislabeled PNGs are now genuine WebP files. Original `.png` photographs are retained. Six full-resolution WebP files previously totalled 5,292,734 bytes; now they total 858,900 bytes (83.8% smaller).
- The first picture has a responsive `srcset`, explicit dimensions, high fetch priority, and a JPEG fallback. It no longer waits for the hero entrance animation. The first WebP candidates range from 49,136 to 346,846 bytes (previous first photo: 2,778,775 bytes).
- The five remaining pictures are held in inert HTML templates. They enter the active DOM only when the slideshow advances or the visitor requests them. The existing crop, captions, controls, 6-second slideshow rhythm and reduced-motion behaviour are retained. Autoplay does not advance when the gallery is out of view or the tab is hidden. Failed images fall back to JPEG; failed slides can be skipped. This is not a measurement of live network transfer or Core Web Vitals.
- `src/data/heritage-images.json` contains the variant paths and source dimensions. Originals remain available for future encoding; the complete archive need not shrink by the same amount because it contains original images and additional responsive variants.
- The Google Fonts request uses variable-weight ranges for the existing typefaces and `display=swap`. Actual font delivery and performance are dependent on the browser/network and were not measured.

## Central content management

- Edit `src/data/programme-settings.json` for student enrolment and volunteer applications. Each has its own `open` flag and `applicationUrl`. Both are currently closed, as previously published. The waiting-list URL is preserved. An open status without a valid HTTPS application URL deliberately fails during the build rather than publishing a broken application button. Set `applicationTerm` to the appropriate season when an application round changes; it does not automatically open applications. Rebuild and redeploy after edits.
- `src/data/programme-status.ts` derives the homepage notices, the Study/Teach/Get Involved notices, buttons and student enrolment FAQ. Closed and open application wording is defined centrally. Existing CTA destinations for general navigation remain unchanged.
- The homepage impact data remains in `src/content/homepage/index.yaml` (hours and lessons). Partners now reads the same data. The separate `countriesRepresented` value is in `programme-settings.json`; nationalities and countries are not assumed to be the same statistic. This preserves the site's published 19 and 19+ values. Some copy now uses '19+' consistently.
- Academic calendar: edit the `start` and `end` ISO dates in the homepage YAML. The term display text and current/upcoming/completed status are generated from those dates in UK time. Summer remains to be announced. Labels refresh while the page is open.
- Scholarship listings stay in `src/data/scholarships.json`. The shared `src/data/scholarship-status.ts` handles deadline expiry and homepage featured selection on the server and browser. It never marks an unverified or upcoming scholarship as automatically open. Existing date-only UTC convention and explicit expiry timestamps are retained; provider confirmation is still necessary. Programme descriptions are not yet consolidated; historic articles and unused data are not rewritten.

## Safari and iOS readiness

- The viewport includes `viewport-fit=cover`, and the header and fixed controls account for notch/safe-area insets. Mobile menu height has an older Safari `100vh` fallback before `100dvh`; text inputs in main content have at least 16px text to minimise unwanted focus zoom. Browser zoom remains available. Existing native table and responsive styles are unchanged.
- WebKit and actual Safari/iPhone were unavailable in this environment. On a Mac/iPhone, verify portrait/landscape safe areas, menu, fixed footer controls, page and table scrolling, long Arabic text and VoiceOver, keyboard focus and form input zoom, dark mode, and the gallery under slow connectivity and reduced motion. Check Safari Web Inspector's Network tab after a clean reload, then navigate the gallery and confirm deferred requests. Use a live Lighthouse/WebPageTest audit separately to establish real before/after timings.
- Optional automated smoke check: install Python Playwright and its WebKit engine, then run `python3 scripts/check-responsive-browser.py --url http://localhost:4321 --browser webkit` against a running preview. WebKit is not equivalent to native iOS Safari. The smoke test covers representative pages and viewport widths, not all accessibility or visual criteria.

## Validation

- `node scripts/test-priority-data.mjs` passed 20 assertions covering academic date boundaries, timezone, scholarship expiry, independent application settings and protection against missing application URLs. Requires a Node version supporting `node:module.stripTypeScriptTypes` (use Node 22.19+ for this project's dependencies).
- All image variants were decoded and their format/dimensions verified. An isolated Chromium fixture using the actual gallery script, CSS and image bytes (embedded data URLs rather than network requests) passed at 320, 390, 430, 768 and 1440px, including next/previous, reduced motion, autoplay and failed-WebP fallback. Not an Astro page or network test.
- Full Astro build could not run: offline npm installation reported `ENOTCACHED` and the installed Node 22.16 is below the locked `undici` requirement (22.19+). Native Safari and full deployed verification remain outstanding. The project includes the original package manifest, lockfile and all assets; no dependencies were added. Use your existing `.github/workflows/` and repository-specific settings; the source baseline did not contain them.
