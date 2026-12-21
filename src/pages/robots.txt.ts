import type { APIRoute } from 'astro';
import { absolute } from '../i18n/utils';

export const GET: APIRoute = () => {
  const sitemap = absolute(import.meta.env.BASE_URL + 'sitemap.xml');
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`);
};
