# Focused usability improvements

The existing branding, typography, content, page order and dependencies are preserved.

- Removed the full-screen preloader so visitors can read immediately, including without JavaScript.
- Added mobile safe-area spacing and separated the back-to-top button from the fixed actions.
- Made the mobile menu scrollable on small screens, close with Escape and restore focus, update its accessible label, and reset on desktop.
- Made anchor navigation move keyboard focus and respect reduced-motion preferences.
- Disabled rotating headings and parallax for reduced motion; shortened CSS animations and transitions.
- Made theme and cookie preference storage resilient when browser storage is unavailable.
- Removed previously accepted cookie banners instead of retaining invisible controls.
- Added an accessible name to the mobile email link and corrected homepage description punctuation.

Validation: npm ci and npm run build succeeded; 89 pages generated. Browser visual verification was not performed.

Changed source files: src/layouts/Base.astro, src/components/Header.astro, src/scripts/main.ts, src/css/input.css, src/pages/index.astro.

Run locally: npm ci, then npm run dev. Production: npm run build.

---

# Round 2: consistent text size, readable poems, clearer language resources

- **Font size:** removed the rule in `src/css/input.css` that raised the root font size to 18px on screens 1280px and wider. The root is now 16px on every device. Poem text (`src/pages/voices/[...slug].astro`), programme descriptions and testimonial quotes now use 16px body text.
- **Palestinian Voices (`src/pages/palestinian-voices.astro`):** the writers section is now laid out like the blog. Each writer has a heading with their bio, and every poem or chapter is a card with its title, Arabic title, excerpt and reading time. There is a search box and writer filter buttons (deep links such as `/palestinian-voices#noor` work). Poems are read automatically from `src/content/voices/*.md`, so a new poem for an existing writer needs no edit to the page. A brand-new writer needs one line in the `writers` list.
- **Language Resources (`src/pages/resources/language-resources.astro`):** added a "How to use this page" box and numbered steps (choose a language, narrow it down, open a resource). Added a "Not sure where to start?" suggestion per language (editable in the `startHere` list), a clear selected state for the language buttons, a format badge on every link (Website, Video, Podcast, PDF, Document) and plain-language filter labels. "Clear filters" keeps the chosen language.

Validation: `npm ci` and `npm run build` succeeded (89 pages). Checked in a headless browser at 1440px wide: root and body font size are 16px; writer filter, search, deep links and language filters work with no script errors.

---

# Round 3: card layouts (replaces the Round 2 layouts for these two pages)

- **Palestinian Voices:** the page first shows one card per writer (same card style as the Resources page). Selecting a writer shows only their poems, as cards with a green or sand header in the same look as the poem pages. Direct links like `/palestinian-voices#noor` still work.
- **Language Resources:** the page first shows five language cards. Selecting one shows a "Not sure where to start?" box, optional filters, and the resources as cards grouped by topic, each with a Website, Video, Podcast, PDF or Document label.
- Text stays at 16px everywhere (Round 2).

Validation: `npm ci` and `npm run build` succeeded (89 pages); filters, deep links and card selection checked in a headless browser with no script errors.

---

# Round 5: original SVG artwork

- **Palestinian Voices:** every poem card now has its own illustration, drawn as SVG and saved in `public/assets/img/voices-art/` (olive branch, flame, flower, mirror, a sun for each of Marah's six chapters, street lamp, letter, compass, cloud, pen, moon, home, embers, door, blossom, sun of hope). The Arabic title sits on the illustration. The mapping from poem to illustration is the `poemArt` list at the top of `src/pages/palestinian-voices.astro`. A new poem without an entry gets one of four general illustrations automatically.
- **Language Resources:** English, IELTS, French, German and Italian each have an SVG banner in `public/assets/img/lang-art/`. The language cards show the banner, the resource count and how many websites, videos and podcasts are inside. After you choose a language, the banner appears again in the header, above the topic buttons and the tidy resource lists.
- The earlier photo-based and cover-image changes were removed. Typography follows your shared scale (16px body).

Validation: `npm ci` and `npm run build` succeeded (89 pages); both pages checked in a headless browser with no script errors.

- **Round 5 follow-up:** the French and German banners no longer show the Eiffel Tower or the Brandenburg Gate. French now shows accent letter tiles (é, ç, à) with "Bonjour" and "Salut !". German shows umlaut tiles (ä, ö, ü, ß) with "Hallo" and "Guten Tag". Files: `public/assets/img/lang-art/french.svg` and `german.svg`.

---

# Round: mobile suitability pass

The layout was already responsive (no horizontal overflow on any of the 90 pages at 320, 360, 375, 768 or 844px wide). This pass fixes what remained: touch targets, small text, cookie banner overlap and image weight.

- **Touch targets:** theme and menu buttons are now 44x44px; the homepage photo controls (previous / pause / next) are 44px; the top-bar email and "Get Involved" links, footer links, breadcrumbs, "Back to…" links, voices filter chips, accordion summaries and checkboxes get larger tap areas on touch screens only (`@media (pointer: coarse)` in `src/css/input.css`). Desktop is unchanged.
- **Small text:** 10px and 11px labels (level labels on the class pages, the About page stat captions, photo credits) are now 12px or larger.
- **Cookie banner:** its buttons are full width and 44px tall on phones, and the back-to-top button no longer sits on top of the banner text.
- **Images (homepage gallery):** the six heritage PNGs (5.8 MB) are replaced by WebP versions (0.5 MB); `Hero.astro` points at the `.webp` files. The original PNGs are still in `public/assets/img/heritage/` and can be deleted.
- **Images (rest of site):** 20 oversized photos and illustrations were recompressed in place (same file names), saving about 23 MB. Several `.jpg` files were actually PNGs; they are now real JPEGs. Largest wins: gaza.jpeg 6.3 MB to 0.35 MB, Independence.jpg 4 MB to 0.35 MB, street.jpg 2.2 MB to 0.3 MB.
- **Safety nets:** long words and e-mail addresses wrap instead of pushing the page sideways; landscape phones with a notch keep content clear of it.

Changed files: `src/css/input.css`, `src/components/Header.astro`, `src/components/sections/Hero.astro`, `src/pages/services.astro`, `src/pages/about.astro`, `src/pages/english-classes.astro`, `src/pages/french-classes.astro`, `src/pages/german-classes.astro`, `src/pages/voices/[...slug].astro`, plus images under `public/assets/img/`.

Validation: `npm run build` succeeded (91 pages). Checked in a headless browser at 320, 360, 375, 768 and 844px wide.

- **Cards (follow-up):** the level cards on the English, French and German class pages now stack on phones (level and name on top, description at full width, "+" at the top right) instead of squeezing three columns side by side. Service-card tick icons no longer shrink on wrapped lines.
