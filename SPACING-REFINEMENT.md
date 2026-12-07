# Testimonial-style outer spacing refinement

This follows the responsive layout update. The actual homepage testimonial carousel (`TestimonialsCarousel.astro`) is the reference: a full-width background, a centred narrower content rail and separate padding within its rounded panel. The new shared rules keep that relationship for other cards, lessons and tables.

- Outer content gutters: 16px below 375px, 20px from 375px, 24px from 640px and 32px from 1024px. These are minimum side gaps; centred rails leave more room on larger screens.
- Wide content rail: 1120px; lesson/reading rail: 880px; the testimonial-specific 580/760px limits stay unchanged. Programme backgrounds extend across the section while their content remains centred.
- Normal section vertical padding: 32/40/48px at the mobile/tablet/desktop breakpoints. Existing testimonial vertical padding remains its own compact clamp, and main banners retain 40/56/72px.
- Tables retain a 16px corner radius, 16/24px vertical separation and their existing readable cell padding. The shared content rail provides the exterior side space, avoiding a second inset that would waste narrow phone space. Dense tables still scroll internally.
- Mobile card swipe tracks are contained inside the outer gutters on both sides instead of bleeding to the viewport edge. Their horizontal scrolling remains available.
- No content, branding, navigation, exercise logic or native table semantics were changed in this refinement.

The complete Astro build and real iOS Safari check remain unavailable here; see RESPONSIVE-LAYOUT-UPDATE.md for the first update's validation limitations. Test the actual routes in iOS Safari before deploying.
