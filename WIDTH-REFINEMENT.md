# Width refinement update

This refinement responds to feedback that several mobile card sections still felt too wide compared with the testimonial carousel.

## Adjustments made

- **Get Involved page**
  - The three main cards now sit on a narrower inner rail on mobile via `rz-showcase-grid`, instead of using the full available width.

- **Homepage / ProgrammesAndInvolved**
  - The `How We Teach`, `Get Involved`, and `Home Learning Hub` sections now use a narrower `rz-wrap` on mobile and compact tablet widths.
  - This creates more visible background space at the sides, closer to the testimonial section feel.

- **Home Learning Hub heading**
  - The `Learning, opportunities and Palestinian voices` heading is smaller on mobile and constrained to a balanced line length.

## Files changed

- `src/pages/get-involved.astro`
- `src/css/site-layout.css`
- `src/components/sections/ProgrammesAndInvolved.astro`
- `src/components/sections/HomeLearningHub.astro`

## Verification note

A full Astro build could not be completed in this environment because `npm run build` fails during the `prebuild` step with a missing `fflate` package import in `scripts/make-german-pack.mjs`.
