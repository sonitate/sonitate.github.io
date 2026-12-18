import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// User site on GitHub Pages: served from the domain root, so no `base` needed.
export default defineConfig({
  site: 'https://sonitate.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
