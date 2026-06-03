// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Canonical origin. Needed for absolute canonical/OG/Twitter URLs (BaseLayout)
  // and for the sitemap. Matches the production domain (Cloudflare → host).
  site: 'https://sergei-borja.dev',
});
