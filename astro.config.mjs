import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  compressHTML: true,
  redirects: { "/faq-students": "/study-with-us#faq", "/faq": "/get-involved#faq" },
  site: 'https://ramzunalanguages.org',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [mdx(), sitemap()],
});
