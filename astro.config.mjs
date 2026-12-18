import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from the domain root on Cloudflare Pages, so no base path is needed.
export default defineConfig({
  site: 'https://sonitate.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
