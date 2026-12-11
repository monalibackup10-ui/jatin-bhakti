import { defineConfig } from 'vite';
import { wedding } from './src/config/wedding.config.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export default defineConfig({
  // Relative asset paths: works on Netlify, Vercel, GitHub Pages sub-paths or any static host.
  base: './',
  plugins: [
    {
      name: 'wedding-meta',
      transformIndexHtml: (html) =>
        html.replaceAll('%WEDDING_TITLE%', esc(wedding.site.title)).replaceAll('%WEDDING_DESCRIPTION%', esc(wedding.site.description)),
    },
  ],
  build: { target: 'es2019', assetsInlineLimit: 4096 },
});
