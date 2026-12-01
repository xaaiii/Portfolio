// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import { remarkPlaceholders } from './src/lib/remark-placeholders.mjs';

// SITE_URL and BASE_PATH are only needed for GitHub Pages project sites
// (e.g. https://<user>.github.io/<repo>/). Vercel needs neither.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  markdown: {
    // Highlights "[ADD: ...]" placeholders in project write-ups.
    processor: unified({ remarkPlugins: [remarkPlaceholders] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
