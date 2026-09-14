// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://ella.yuricunha.com',
  // Canonical URLs have no trailing slash, including /docs and /docs/<id>.
  trailingSlash: 'never',
  integrations: [sitemap()],
});