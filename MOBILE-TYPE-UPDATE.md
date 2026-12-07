# Mobile type-scale update

Phones only (<= 639px) unless noted. Padding, widths and desktop sizes are unchanged.

Problem: the earlier compact pass shrank headings and small text but left body at 16px,
so card titles were the same size as their descriptions and intro text was smaller than body.

Phone scale now used everywhere
- Page title (H1): 32px (was 30/36/48 depending on page)
- Section title (H2): 30px (Study/Teach shared SectionIntro) / 28px in the closing banner
- Card / step titles (H3): 19px (FAQ questions and toggle headers 17px)
- Body, card descriptions, intro lines, notices, buttons: 16px (were 14px in many places)
- Labels, badges, captions, licence notes: 14px

Files
- src/components/page/*: PageBanner, SectionIntro, RowList, StepList, AccordionList, Notice, CtaBanner, Facts
- src/pages/study-with-us.astro, teach-with-us.astro (inline sizes)
- Site-wide sweep of text-sm descriptions (mobile 16px, `sm:text-sm` keeps desktop) and H1/H3 sizes in
  src/pages, src/components, src/layouts
- src/components/sections/PageHero.astro, ProgrammesAndInvolved.astro (homepage card titles)
- src/css/input.css: --rz-text-hero / --rz-text-title step down on phones (lesson page titles were 48px)
- Typo fix: "RRamzunā" -> "Ramzunā" in src/content/homepage/index.yaml

Checked all pages at 390px: no sideways scrolling.
Build: npm install && npm run build

## Round 2: one coherent scale, plus tables
Single source of truth: src/css/input.css (--rz-h1 / --rz-h2 / --rz-h3). Every page heading follows it.
- Phones: H1 32 / H2 28 / H3 20 / body 16 / small 14
- Tablet and desktop: H1 48 / H2 36 / H3 20 / body 16 / small 14
- Applied with one rule on `main h1/h2/h3`, so it overrides old per-page sizes (24/28/30/36px etc.).
  Small uppercase labels, FAQ questions (18px) and deliberately large items (letter cards) keep their own sizes.
- Blog/legal text (.prose) headings use the same tokens.
- Tables on phones: 16px cells (were 14.4px), roomier padding, 14px captions/labels. Tables that don't fit
  become cards with the label above and the value left-aligned underneath (was right-aligned and ragged).
- To change sizes site-wide later, edit the three --rz-h* values (and the 640px media query beside them).

## Round 3: desktop browser + browser compatibility
- Checked 390px, 820px and 1280px: same scale (H1 32/48, H2 28/36, H3 20, body 16), no sideways scrolling.
- Heading rule rewritten with plain selectors (no `:not(summary *)`), so it works in older Safari and Firefox too.
- Homepage card titles now use the shared --rz-h3 token (they were a stray 19px).
- Tested in Chromium only (Safari/Firefox engines were not available here); please glance at it in Safari.

## Round 4: padding matches the testimonials
- Phones: page gutters stay 16px, and the inside of every card / notice / accordion / stacked table row
  is 18px, exactly as in the testimonials card. One token: --rz-pad-card in src/css/input.css.
- Covers: Study/Teach cards and lists, FAQ accordions, notices, curriculum boxes, homepage programme cards,
  stacked table cards, and any other large rounded box.
- Tablet/desktop padding is unchanged.

## Round 5: fluid / responsive
Sizes now scale smoothly with the screen width (CSS clamp), instead of jumping at 640px.
- Page title (H1): 32px -> 48px  | Section title (H2): 28px -> 36px | Card title (H3): 20px -> 22px
- Card padding: 18px -> 28px (same range as the testimonials card)
- Body 16px and small 14px stay fixed; page gutters unchanged.
- Fully grown by about 880px wide. Verified at 320, 390, 520, 640, 768, 1024 and 1440px: no sideways scrolling.
- Adjust in one place: --rz-h1, --rz-h2, --rz-h3, --rz-pad-card at the top of src/css/input.css.
