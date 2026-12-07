# Editorial composition

Based on `Ramzuna-responsive-refinement.zip` (before the rejected mixed-layout update). The existing blog and testimonial components are retained. Shared design language: original palette, serif headings, body font, inset content rails, section spacing and subtle borders. Navigation and short actions are not treated like article cards.

- How We Teach: grouped directory, horizontally aligned icon/title and plain links; three columns only on wider screens.
- Get Involved: horizontal icon/text action rows; two main actions and a separate donation feature on tablets and desktops.
- Learning hub: level index, deadline list, and borderless image/text poetry features; balanced multi-column layout on wider screens.
- Academic calendar: horizontal date strip when there is adequate space; compact list on smaller screens.
- Study with Us / Teach with Us: earlier responsive refinements retained; process lists simplified, avoiding another repeated card pattern.
- Existing responsive table, form, safe-area and accessibility styles remain in place.

Verification: CSS parsed and an isolated Chromium fixture using actual teaching/involvement markup, representative dynamic hub content and approximated generated utility CSS was tested at 320, 360, 375, 390, 430, 600, 640, 768, 1024 and 1440 px; no document-wide horizontal overflow. This is not a full Astro render; actual fonts, generated Tailwind CSS and Safari remain unverified. Dependency installation was unavailable in the environment. No changes have been deployed.
