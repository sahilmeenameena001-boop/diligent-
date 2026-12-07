import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const pages = JSON.parse(readFileSync(resolve(import.meta.dirname, 'pages.json'), 'utf-8'));

export default defineConfig({
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p.replace(/\/?index\.html$|\.html$/, '') || 'home', resolve(import.meta.dirname, p)])),
    },
  },
});
