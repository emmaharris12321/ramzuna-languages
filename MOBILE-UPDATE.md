# Mobile update

Changed: Study with Us, Teach with Us, Join Our Team (src/pages/*.astro).
Added shared components in src/components/sections/: PageHero, SectionNav, StatusCard, Steps.
Untouched: homepage, About Us, Our Name, Resources, Blog (and every other page).

What's new on the three pages
- Compact hero with one clear action; status card right under it (applications/enrolment open or closed + the one thing to do next).
- Sticky "jump to" chip bar that highlights the current section.
- Icon cards instead of tall text blocks; steps become a vertical timeline on phones.
- Join Our Team: role details collapse into accordions on phones (open on desktop; deep links like #recruiter open them).
- Full-width 48px buttons, 44px+ tap targets, tighter section spacing on phones, dark mode supported.
- Teach page uses the existing mission-video-call.jpg illustration as its hero.

Checked at 360px and 390px: no sideways scrolling on any of the 93 pages.
Build: npm install && npm run build
