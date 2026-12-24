// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Vercel sets this to the production domain at build time
  site: `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'localhost:4321'}`,
  vite: {
    plugins: [tailwindcss()]
  }
});