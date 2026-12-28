import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { SITE, WEDDING } from './src/config/site';

const esc = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Fills the page title / description / favicon monogram in index.html from weddingConfig.ts. */
const weddingHtml = {
  name: 'wedding-html',
  transformIndexHtml: (html: string) =>
    html
      .replace(/%WEDDING_TITLE%/g, esc(SITE.title))
      .replace(/%WEDDING_DESCRIPTION%/g, esc(SITE.description))
      .replace(/%WEDDING_MONOGRAM%/g, encodeURIComponent(esc(WEDDING.couple.monogram.replace(/\s/g, '')))),
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), weddingHtml],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
