# SEO update

Based on the complete accessibility/search archive. No visual redesign, URL renaming, scholarship changes, application changes, or analytics/tracking additions.

## What changed

- `src/layouts/Base.astro`: a single, server-rendered SEO head with stable canonical URLs, robots directives, Open Graph, X cards and JSON-LD. Existing organisation details are reused, with stable organization and WebSite identifiers. Page-level metadata and breadcrumbs are based on the existing site hierarchy. Course and LearningResource markup describes existing educational content; the Study with Us page lists its three existing structured language course destinations. No guarantee of rich results.
- `src/data/seo.ts`: targeted page titles for resources, lessons, scholarship and cultural content. Visible page headings are unchanged. Existing descriptions are preserved except individual Voices metadata, which includes the work's title and existing excerpt when available.
- `src/data/seo-routes.mjs` and `astro.config.mjs`: a shared trailing-slash canonical convention for static directory URLs. The legacy `/services` page remains available but has `/study-with-us/` as its canonical and is excluded from the sitemap; existing FAQ redirects are also excluded. Search and 404 pages have `noindex, follow`, and are excluded from the sitemap. Robots.txt continues to allow crawling so crawlers can see the indexing directives.
- `BlogPost.astro`: article-specific previews, existing author and publication date metadata, and canonical sharing URLs. No invented publication/modification dates.
- Voices pages: CreativeWork/poetry metadata, existing author and language labels, and individual artwork previews. A screen-reader-only H1 covers the illustrated-header variant. The existing illustrations are shared through `voice-art.json`; missing future illustration IDs have a valid fallback on the listing.
- `public/assets/social`: 46 separate 1200×630 JPEG previews derived from the existing images, fitted without cropping, not fetched by ordinary page rendering. The original page images are unmodified. New content defaults to the existing brand image until a preview mapping is added to `social-images.json`.

## Verification and limitations

Run `node scripts/test-seo.mjs` for route policy and image mapping checks. Run `npm ci`, `npm run build`, then `python3 scripts/audit-built-seo.py` to check rendered metadata, JSON-LD and sitemap consistency. Use a Node version supported by the locked Astro dependencies (at least 22.19 for the current lockfile, or a supported newer LTS). The present environment uses Node 22.16 and offline npm installation fails with ENOTCACHED for zwitch; no full rendered build or native Safari test was possible. The helper passed strict standalone TypeScript checking and the 36 route assertions, 46 preview mappings, all 46 raster dimensions, and existing programme/search tests passed. The built-site audit is supplied but cannot be run against the actual Astro output here.

## After deployment

1. Verify the canonical URLs and sitemap at the public production domain (including whether the host serves trailing-slash directory URLs).
2. In Google Search Console, verify the domain if not already verified, submit `https://ramzunalanguages.org/sitemap-index.xml`, and inspect the home, study, English/French/German course pages, a lesson, blog and poem.
3. Run Google's Rich Results Test and Schema Markup Validator on representative pages. Course and educational metadata do not imply guaranteed rich results. Search Console may take time to show updated metadata; monitor indexing and search performance rather than promising ranking changes.
4. Verify social previews using the platforms' sharing debuggers. Keep descriptions accurate and avoid keyword stuffing. No Search Console account access, verification, submission, or live audit was performed in this update.

Sources for SEO implementation: Google Search Central sitemap and canonical guidance, https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap and https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls ; supported course-list guidance https://developers.google.com/search/docs/appearance/structured-data/course .
