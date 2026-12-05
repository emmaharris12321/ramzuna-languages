# Mobile compact update

Phones only (<= 639px). Tablet and desktop layouts are unchanged.

What changed
- Card groups (programmes, Get Involved tiles, blog posts, homepage cards) are now a swipeable row.
  Each card is ~80% wide so the next one peeks in, instead of every card filling the screen.
  Add `class="swipe-row"` to any grid to get the same behaviour.
- Smaller hero, section headings, section spacing, numerals, accordions and card padding.
- Buttons are content-width (not edge-to-edge) with a 44px tap height.
- Slimmer cookie banner and Contact/Donate bar at the bottom of the screen.
- Safety net in src/css/input.css for oversized sections/cards on pages not edited by hand.

Result at 390px wide (page height): Home 12.8k -> 9.0k px, Study with Us 11.3k -> 8.2k,
Teach with Us 7.4k -> 6.2k, Get Involved 6.0k -> 3.8k.
Checked all 92 built pages at 360px: no sideways scrolling.

Files: copy over the matching paths in your project, then `npm run build`.

## Follow-up: no sideways scrolling on Study with Us (phones)
- The Structured lessons and Drop-in sessions cards no longer swipe sideways on phones; they stack, with each card's feature list under a "What's included" toggle (closed on phones, always open on tablet/desktop).
- Only src/pages/study-with-us.astro changed. Teach with Us has no sideways-scrolling blocks.

## Artwork banners: About Us, Our Name, Resources
- These three pages now use the same full-width image banner as Study with Us / Teach with Us (image fills the banner under a dark green tint).
- About Us: dove-olive-tree.jpg. Our Name: our-name-banner.webp (a crop of voices-hero.webp). Resources: dove-hand.jpg (new).
- PageBanner gained an optional `credit` prop (small text bottom-right). Resources credits @flyers_for_falastin / @nathalie.caleyron; confirm permission before publishing.
