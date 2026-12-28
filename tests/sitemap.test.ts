import { describe, expect, it } from 'vitest';
import type { APIContext } from 'astro';
import { GET } from '../src/pages/sitemap.xml';
import { PAGE_KEYS, PATHWAY_KEYS } from '../src/i18n/routes';
import { LANGS } from '../src/i18n/utils';
import { SITE } from '../src/site.config';

const context = {} as APIContext;

async function body(): Promise<string> {
  const response = await GET(context);
  return await (response as Response).text();
}

const locs = (xml: string) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

describe('sitemap.xml', () => {
  it('serves xml', async () => {
    const response = (await GET(context)) as Response;
    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe('application/xml; charset=utf-8');
  });

  it('declares the sitemap and xhtml namespaces', async () => {
    const xml = await body();
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(xml.trimEnd().endsWith('</urlset>')).toBe(true);
  });

  it('lists every page and pathway in every language, once', async () => {
    const urls = locs(await body());
    expect(urls).toHaveLength(LANGS.length * (PAGE_KEYS.length + PATHWAY_KEYS.length));
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('emits absolute urls under the configured origin', async () => {
    for (const url of locs(await body())) {
      expect(url.startsWith(`${SITE.origin}/`)).toBe(true);
      expect(url.endsWith('/')).toBe(true);
    }
  });

  it('includes the localised home page of each language', async () => {
    const urls = locs(await body());
    for (const lang of LANGS) {
      expect(urls).toContain(`${SITE.origin}/${lang}/`);
    }
  });

  it('includes the localised pathway pages', async () => {
    const urls = locs(await body());
    expect(urls).toContain(`${SITE.origin}/fr/accompagnements/decouverte/`);
    expect(urls).toContain(`${SITE.origin}/de/leistungen/betrieb/`);
    expect(urls).toContain(`${SITE.origin}/en/services/enterprise/`);
  });

  it('gives the home pages the highest priority and legal pages the lowest', async () => {
    const xml = await body();
    const entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>[^<]+<\/lastmod>\s*<priority>([^<]+)<\/priority>/g)];
    expect(entries).toHaveLength(locs(xml).length);
    const priorityOf = (url: string) => entries.find((entry) => entry[1] === url)?.[2];
    expect(priorityOf(`${SITE.origin}/fr/`)).toBe('1.0');
    expect(priorityOf(`${SITE.origin}/fr/mentions-legales/`)).toBe('0.3');
    expect(priorityOf(`${SITE.origin}/fr/confidentialite/`)).toBe('0.3');
    expect(priorityOf(`${SITE.origin}/fr/tarifs/`)).toBe('0.8');
  });

  it('dates every entry with today, in ISO form', async () => {
    const xml = await body();
    const today = new Date().toISOString().slice(0, 10);
    const dates = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((match) => match[1]);
    expect(dates).toHaveLength(locs(xml).length);
    expect(new Set(dates)).toEqual(new Set([today]));
  });

  it('cross-links each entry with one hreflang alternate per language', async () => {
    const xml = await body();
    const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
    expect(blocks).toHaveLength(locs(xml).length);
    for (const block of blocks) {
      const links = [...block.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)];
      expect(links).toHaveLength(LANGS.length);
      expect(new Set(links.map((link) => link[1])).size).toBe(LANGS.length);
      for (const link of links) expect(link[2].startsWith(SITE.origin)).toBe(true);
    }
  });

  it('makes each entry its own alternate', async () => {
    const xml = await body();
    const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
    for (const block of blocks) {
      const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
      expect(loc).toBeDefined();
      expect(block).toContain(`href="${loc}"`);
    }
  });
});
