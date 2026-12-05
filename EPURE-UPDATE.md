# Épuré update: Study with Us, Teach with Us, Get Involved

Copy the files in `src/` over your project (same paths), then `npm run build`.

New shared components: SectionHead, IconRows, CheckList, ClosingCta.
Restyled shared components: PageHero, SectionNav, StatusCard, Steps, WideAccordion.
Pages rewritten: study-with-us, teach-with-us, get-involved (all copy and data unchanged).
Note: join-our-team.astro also uses PageHero, SectionNav and Steps, so it picks up the lighter look automatically.

One system everywhere
- Fonts: Playfair Display for every heading, Outfit for everything else.
- Sizes: h1 48/60px, h2 36/48px, group heading 30px, item heading 24px, body 18px, small 16px.
- Section spacing, container widths, buttons (pill, 48px) and links (44px tap target) are identical on all three pages.

Less boxy
- No cards, shadows, tinted panels, pill badges or bordered wrappers. Structure comes from hairline rules and spacing.
- Status notice is a slim strip under the hero instead of a floating card.
- FAQs are rows with +/- icons instead of bordered boxes.
- Get Involved uses line icons instead of emoji.

Mobile
- Checked at 360, 390, 768 and 1280px: no sideways scrolling on any of the three pages.
