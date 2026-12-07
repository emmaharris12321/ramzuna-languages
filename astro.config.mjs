import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { canonicalPath, inSitemap } from './src/data/seo-routes.mjs';

export default defineConfig({
  compressHTML: true,
  redirects: { "/faq-students": "/study-with-us#faq", "/faq": "/get-involved#faq" },
  site: 'https://ramzunalanguages.org',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [mdx(), sitemap({
    filter: (page) => inSitemap(new URL(page).pathname),
    serialize: (item) => ({ ...item, url: new URL(canonicalPath(new URL(item.url).pathname), item.url).href }),
  })],
});
