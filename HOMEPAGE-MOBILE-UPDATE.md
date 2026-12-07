# Homepage mobile layout update

Scope: homepage main content only, at viewport widths of 639px or less. No redesign of tablet/desktop layouts, navigation, footer, or interior pages. Latest From Our Community and What Our Community Says remain unchanged.

## Layout changes
- How We Teach and Get Involved reuse the blog's swipe-row treatment: 78% of available content width, 16px page gutters, 12px gap, and the next card peeking in. The old fixed-width grid no longer restricts the carousel. Existing links are retained, with at least 44px touch targets.
- Learning, opportunities and Palestinian voices uses three stacked full-width reading cards. Resource levels and scholarship entries become compact divider rows. The scholarship preview shows at most three entries on phones (five remain available on larger screens), and the full listing link is preserved. Both poetry previews and all resource levels remain.
- How It Works and Academic Terms use a 40px mobile timeline icon, tighter gaps and aligned connectors. All existing step and term content is retained.
- Hero, impact band, closing CTA and quotation use more compact mobile spacing. The free-education badge is placed below the hero photo so it does not overlap the slideshow controls on narrow phones.
- Existing colours, branding, images, desktop layouts, destinations, data and carousel behaviour of the two reference sections are retained.

## Install
The full project archive can replace the original project. Alternatively, copy the files in the changed-files archive over the corresponding paths in the original project; include the new `src/css/homepage-mobile.css` file. Use a Node version supported by the locked dependencies (the included undici dependency specifies >=22.19.0), then run `npm ci` and `npm run build` or `npm run dev` to review.

## Validation and limitations
Chromium geometry test used the original component CSS and new homepage CSS with a minimal fixture reproducing the card wrappers and relevant Tailwind utilities. At 320, 360, 390, 430 and 639px, teaching and blog cards matched to subpixel precision; the hub occupied the full content width; there was no page overflow in the fixture. At 390px both browse cards measured 279.23px and the full-width hub/testimonial measured 358px. At 640, 1024 and 1280px the programme grid and five-entry desktop scholarship preview were restored. These are isolated layout checks, not a screenshot or an end-to-end test of the actual Astro site. `npm ci --offline` failed because dependencies were not cached; a short online install did not complete. A production build and full mobile browser review remain unverified. No deployment was performed.
