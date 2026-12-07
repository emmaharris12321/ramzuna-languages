# Responsive design refinement

Base: `Ramzuna-restored-narrow-website.zip`, not the rejected two-column redesign.

## Layout

- Keep the original stacked homepage teaching, involvement and learning-hub cards on phones. Use three columns on desktop. The blog keeps its existing two-column phone layout (one column below 360px) and three-column desktop layout.
- Separate visual showcase, standard content and practical reading rails. At a 390 CSS-pixel viewport, the teaching/testimonial rail is 304px, standard content is 335px, and the lesson rail is 347px. All rails are centered. At 320px, those widths are 272px, 280px and 288px. Wider screens retain appropriate maximum widths. Full-width section backgrounds and site chrome are preserved.
- Use a shared section-heading treatment and responsive vertical spacing. Keep body copy at 16px. Longer hub headline stays 24px on mobile. Cards have consistent borders, rounded corners and more deliberate spacing, without imposing fixed heights.
- Study/Teach: align the hero, notice, headings, benefits, eligibility/requirements, programme cards, steps and FAQs. Titled benefits use individual inset cards; untitled requirements remain a compact divided checklist. Programme cards are one column on phones, two on tablets and three for structured lessons at desktop widths. Long study cards can expand on demand and remain readable if JS fails. Media-query listener includes the older Safari fallback.
- Tables retain native semantics; wide tables scroll inside their container only when necessary. Lesson/form space is not squeezed into the testimonial rail. Keep 16px form fields, safe-area offsets, dynamic viewport fallback, and native zoom enabled.

## Validation

Used Chromium with an isolated fixture consisting of the actual static homepage teaching markup, actual shared/component CSS, and representative study/teach, table, form and blog markup with approximated Tailwind utility styles. The fixture passed horizontal overflow, phone stacking, showcase/testimonial width matching, wide-table scrolling when needed and 16px form-input checks at 320, 360, 375, 390, 430, 600, 640, 768, 1024 and 1440 CSS px. This is not a rendered full Astro website or a real Safari test. The CSS parser found no top-level syntax errors.

A clean offline npm install failed because the registry packages were not cached; an online install attempt timed out. The current environment also uses Node 22.16.0, below the locked undici package's minimum 22.19.0. Run `npm ci`, `npm run build` and `npm run preview` on a compatible Node version, then check the actual pages on physical iPhones and tablets. The release excludes node_modules and does not change dependencies or site content.

Use the full archive to avoid retaining older conflicting patches. The overlay is relative to `Ramzuna-restored-narrow-website.zip` only.
