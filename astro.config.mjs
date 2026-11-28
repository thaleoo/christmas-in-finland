// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: change SITE_URL / BASE_PATH if your repository has another name.
// Example: https://mrnova-code.github.io/christmas-in-finland/
const SITE_URL = process.env.SITE_URL ?? 'https://mrnova-code.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/christmas-in-finland';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  build: { inlineStylesheets: 'always' },
});
