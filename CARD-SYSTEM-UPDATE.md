# Homepage card update (blog and testimonials NOT modified)

Homepage cards (How We Teach, Get Involved, Learning hub) now copy the blog cards:
24px padding, 16px radius, 32px gap on tablet/desktop, 12px in phone swipe rows (78% wide).
Values are tokens in src/css/input.css (--card-pad, --card-radius, --card-gap).

Changed: src/css/input.css, ProgrammesAndInvolved.astro, HomeLearningHub.astro.
DELETE: src/css/homepage-mobile.css (never imported; selectors never matched).
BlogTeaser.astro and TestimonialsCarousel.astro are untouched.

## Phones: same card as desktop
How We Teach / Get Involved cards on phones now use the desktop card (icon above the title, 24px padding,
links/button pinned to the bottom) in a 78%-wide swipe row. The swipe-row CSS is now inside
ProgrammesAndInvolved.astro, so it no longer depends on the global rule in input.css.
