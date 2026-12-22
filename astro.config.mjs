import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:4321');

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'never' },
  // Scripts toujours en fichiers externes : la CSP peut interdire tout script inline.
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap()],
});
