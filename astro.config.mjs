import { defineConfig } from 'astro/config';

// ─────────────────────────────────────────────────────────────
//  site et base sont fournis par l'environnement au moment du
//  build. En production, le workflow GitHub Pages les renseigne
//  automatiquement (y compris le jour ou tu branches un domaine
//  propre). En local, les valeurs par defaut suffisent.
//
//    SITE_URL   ex. https://enudimmud.github.io
//    BASE_PATH  ex. /helvetic-vault  (ou / avec un domaine propre)
// ─────────────────────────────────────────────────────────────

const SITE_URL = process.env.SITE_URL || 'http://localhost:4321';
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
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
