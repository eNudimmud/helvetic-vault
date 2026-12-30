import type { APIRoute } from 'astro';
import { absolute, alternates } from '../i18n/utils';
import { PAGE_KEYS, PATHWAY_KEYS, type PageKey, type PathwayKey } from '../i18n/routes';

type Entry = { key: PageKey; pathway?: PathwayKey };

const entries: Entry[] = [
  ...PAGE_KEYS.map((key) => ({ key })),
  ...PATHWAY_KEYS.map((pathway) => ({ key: 'services' as PageKey, pathway })),
];

const priority = (key: PageKey) => (key === 'home' ? '1.0' : key === 'legal' || key === 'privacy' ? '0.3' : '0.8');

export const GET: APIRoute = () => {


  const urls = entries
    .flatMap((entry) => {
      const variants = alternates(entry.key, entry.pathway);
      return variants.map((variant) => {
        const links = variants
          .map((other) => `    <xhtml:link rel="alternate" hreflang="${other.htmlLang}" href="${absolute(other.url)}"/>`)
          .join('\n');
        return [
          '  <url>',
          `    <loc>${absolute(variant.url)}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(variants.find(v => v.lang === "fr")!.url)}"/>`,
          `    <priority>${priority(entry.key)}</priority>`,
          links,
          '  </url>',
        ].join('\n');
      });
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
