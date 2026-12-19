// @ts-check
import { defineConfig } from 'astro/config';

// Static build. Cloudflare Workers serves ./dist as static assets (see wrangler.jsonc).
export default defineConfig({
  site: 'https://accsys-astro-test.workers.dev',
  output: 'static',
});
