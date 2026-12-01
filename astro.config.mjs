// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = 'https://clayovenmurfreesboro.com';
const BUILD_DATE = new Date().toISOString();

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: false,
  image: { responsiveStyles: false },
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|privacy)\/?$/.test(page),
      serialize(item) {
        item.lastmod = BUILD_DATE;
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
