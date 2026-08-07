import { defineConfig } from 'astro/config';

// ─────────────────────────────────────────────────────────────
//  Deux réglages seulement, à ajuster selon l'hébergeur :
//
//  • Domaine propre (helveticvault.ch) sur Netlify / Vercel / Pages
//      site: 'https://helveticvault.ch'   base: '/'
//
//  • GitHub Pages sans domaine propre (…github.io/helvetic-vault)
//      site: 'https://<compte>.github.io'  base: '/helvetic-vault'
//
//  Le reste du site lit ces valeurs automatiquement.
// ─────────────────────────────────────────────────────────────

export default defineConfig({
  site: 'https://helveticvault.ch',
  base: '/',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
