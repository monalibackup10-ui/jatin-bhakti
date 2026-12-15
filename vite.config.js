import { defineConfig, loadEnv } from 'vite';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export default defineConfig(async ({ mode }) => {
  // the name order (VITE_ORDER, e.g. from .env.groom-first) must be known before the config is read
  process.env.VITE_ORDER ||= loadEnv(mode, process.cwd(), 'VITE_').VITE_ORDER || '';
  const { wedding } = await import('./src/config/wedding.config.js');
  return {
    // Relative asset paths: works on Netlify, Vercel, GitHub Pages sub-paths or any static host.
    base: './',
    plugins: [
      {
        name: 'wedding-meta',
        transformIndexHtml: (html) =>
          html
            .replaceAll('%WEDDING_TITLE%', esc(wedding.site.title))
            .replaceAll('%WEDDING_DESCRIPTION%', esc(wedding.site.description))
            .replaceAll('%WEDDING_URL%', esc(wedding.site.url))
            .replaceAll('%WEDDING_IMAGE%', esc(new URL(wedding.site.shareImage, wedding.site.url).href)),
      },
    ],
    build: { target: 'es2019', assetsInlineLimit: 4096 },
  };
});
