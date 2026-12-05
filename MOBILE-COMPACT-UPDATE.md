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
