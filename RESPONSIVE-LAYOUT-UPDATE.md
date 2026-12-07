# Shared responsive layout update

This is a source-only update to the existing Ramzunā Languages Astro project. It retains the original content, colours, fonts, images, lesson exercises and existing homepage/testimonial carousel behaviour. The homepage, blog teaser and testimonials were used as the visual reference, with narrow reading columns retained intentionally.

## Layout system

`src/css/site-layout.css` is loaded by `src/layouts/Base.astro` for every page using Base. It defines the shared 16/24/32px gutters, 1200px maximum wide content rail (plus gutters), 960px lesson rail, section spacing of 40/56/72px, page titles of 32/36/48px, section titles of 30/36px, and 24px secondary headings. Article and testimonial reading widths remain narrower. Existing heading classes were migrated to `.rz-page-title`, `.rz-section-title` and `.rz-subtitle`; smaller quiz, card and licence headings remain distinct. The blog index uses a compact thumbnail/list arrangement below 640px; homepage swipe rows are unchanged in purpose.

## Tables and lessons

- All 12 authored HTML tables keep native table semantics. Short grammar/conjugation tables use fixed-width wrapping on phones; two text-heavy English tables use a contained horizontal scroll area on small screens. Captions, header rows, padding, borders and dark-mode styling use one system.
- The previous runtime conversion into tall stacked cards is removed. The replacement adds a keyboard-focusable named scroll region and a scroll hint only when a table actually overflows its wrapper. The CSS works for authored tables even before JS runs; runtime also wraps future rendered Markdown tables.
- Lessons have consistent gutters, smaller mobile section/card spacing, bounded audio and embedded media, and input text sized to 16px on phones. Fixed bars respect safe areas, the viewport allows zoom, and the menu has a `100vh` fallback before `100dvh`.

## Validation performed and limitations

- The project's `main.ts` was type-checked in isolation with the TypeScript compiler, with no errors. The new table initializer was transpiled with no diagnostics.
- A standalone browser fixture using the actual shared layout CSS, German lesson CSS and transpiled table initializer was tested in Chromium at 320, 375, 390, 430, 768, 1024 and 1440 CSS pixels. In all seven sizes, the document width matched the viewport, the four-column short table fit, and the dense table scrolled locally on phones with the hint and keyboard focus enabled only when needed. Native table display was preserved.
- The complete Astro site could not be built here: npm dependencies were not cached and the network install did not complete. The available Node 22.16 is also below a locked dependency's requirement of 22.19. No full-page rendering, route-by-route visual check or real Safari/WebKit test was possible. The fixture is not a substitute for these checks.

## Run and verify before deploying

Use Node 22.19+ (or a compatible newer LTS), then from the project root:

```sh
npm ci
npm run build
npm run preview
```

Check on actual iOS Safari (ideally iPhone SE and a larger iPhone) in portrait and landscape, with dark mode and enlarged text. Recommended routes: `/`, `/blog/`, an article, `/study-with-us/`, `/teach-with-us/`, `/resources/german-lesson-9/`, `/resources/german-lesson-10/`, `/resources/english-b1-festivals/`, `/resources/german-async/`, and `/resources/scholarships/`. Confirm no document-wide horizontal scroll, no cropped table cells, sensible wrapping of titles and quiz controls, local scrolling in the two dense English tables, and unobstructed fixed CTA/cookie controls. Verify VoiceOver reads native row/column headers and keyboard users can scroll the wide tables.
