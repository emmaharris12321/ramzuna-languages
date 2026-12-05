# Bold redesign: Study with Us, Teach with Us, Get Involved

Run: npm install, then npm run build (or npm run dev).

Design system (src/components/sections/)
- Band: full-width coloured sections (paper, cream, deep green, maroon); optional split layout (heading left, content right).
- PageHero: big left-aligned hero, 48/60/72px title, one clear button.
- StatusCard: maroon notice band under the hero.
- SectionNav: sticky tabs, filled green pill on the current section.
- SectionHead, NumberedList, CheckList, Steps, WideAccordion, ClosingCta: share the same colours, fonts and sizes.

Type: Playfair Display headings, Outfit body.
Sizes: h1 48/60/72px, h2 36/48px, group heading 30px, item heading 24px, lead 20px, body 18px, caps labels 16px.

Pages rewritten: study-with-us, teach-with-us, get-involved. Wording, links and FAQ content unchanged.
join-our-team.astro uses PageHero, SectionNav and Steps, so those pick up the new look too.
