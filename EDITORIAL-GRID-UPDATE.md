# Blog-based responsive card layout

Reference: original `src/components/sections/BlogTeaser.astro` and the supplied iPhone screenshot. The blog, How We Teach, and Get Involved now share the same `.rz-editorial-grid` and `.rz-editorial-card` CSS, with the same `.container` rails, gap, rounded corners and card typography. Previous forced mobile swipe rows and custom programme container queries have been removed. The original section colours, links and content remain.

- 360–1023 CSS px: two columns for ordinary cards, with the third card occupying the first column of the next row, as in the supplied blog screenshot.
- Below 360 px: one column for readability.
- From 1024 px: three columns.
- Dense learning hub: one centred panel at a time below 640 px, at approximately 74% of a typical 390 px viewport (82% of the shared inner container). Below 360 px it uses the full inner container for readability. Two columns from 640 px; three from 1024 px. Its mobile headline is 24 px rather than 30 px.
- Mobile cards have 16 px inner padding, 16 px titles, 14 px descriptive copy, and 16 px gaps. Main action links retain 44 px minimum height on programme cards. At tablet widths the padding and gap increase to 24 px.
- Lesson tables and prior responsive changes are retained; this pass focuses on the homepage cards and Get Involved page.

Validation: CSS stylesheet syntax parsed successfully. A Chromium fixture with the actual static programme card markup and representative blog/hub markup passed width checks at 320, 360, 375, 390, 430, 640, 768, 1024 and 1440 CSS px; no document-wide or grid horizontal overflow was detected. This is not a full Astro rendering or native Safari test. `npm run build` remains blocked at prebuild by the missing `fflate` dependency in the local incomplete installation. Install dependencies with `npm ci` using Node 22.19+ before building.
