import { describe, expect, it } from 'vitest';
import {
  PAGE_KEYS,
  PATHWAY_KEYS,
  PATHWAY_SLUGS,
  ROUTES,
  segments,
  type PageKey,
  type PathwayKey,
} from '../src/i18n/routes';
import { SITE, type Lang } from '../src/site.config';

const LANGS = SITE.langs;

describe('ROUTES', () => {
  it('declares a slug for every language of every page', () => {
    for (const key of PAGE_KEYS) {
      for (const lang of LANGS) {
        expect(typeof ROUTES[key][lang]).toBe('string');
      }
    }
  });

  it('keeps the home slug empty in every language', () => {
    for (const lang of LANGS) {
      expect(ROUTES.home[lang]).toBe('');
    }
  });

  it('exposes keys matching the ROUTES / PATHWAY_SLUGS tables', () => {
    expect(PAGE_KEYS).toEqual(Object.keys(ROUTES));
    expect(PATHWAY_KEYS).toEqual(Object.keys(PATHWAY_SLUGS));
  });

  it('uses url-safe slugs', () => {
    const slugs = [
      ...PAGE_KEYS.flatMap((key) => LANGS.map((lang) => ROUTES[key][lang])),
      ...PATHWAY_KEYS.flatMap((key) => LANGS.map((lang) => PATHWAY_SLUGS[key][lang])),
    ];
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]*$/);
    }
  });

  it('never collides two pages on the same slug within a language', () => {
    for (const lang of LANGS) {
      const slugs = PAGE_KEYS.map((key) => ROUTES[key][lang]);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it('never collides two pathways on the same slug within a language', () => {
    for (const lang of LANGS) {
      const slugs = PATHWAY_KEYS.map((key) => PATHWAY_SLUGS[key][lang]);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });
});

describe('segments', () => {
  it('returns the bare language for the home page', () => {
    expect(segments('fr', 'home')).toBe('fr');
    expect(segments('de', 'home')).toBe('de');
    expect(segments('en', 'home')).toBe('en');
  });

  it('joins language and localised slug', () => {
    expect(segments('fr', 'pricing')).toBe('fr/tarifs');
    expect(segments('de', 'pricing')).toBe('de/preise');
    expect(segments('en', 'legal')).toBe('en/legal-notice');
  });

  it('appends the localised pathway slug', () => {
    expect(segments('fr', 'services', 'discovery')).toBe('fr/accompagnements/decouverte');
    expect(segments('de', 'services', 'web3')).toBe('de/leistungen/agentic-web3');
    expect(segments('en', 'services', 'enterprise')).toBe('en/services/enterprise');
  });

  it('drops the empty home slug even when a pathway is given', () => {
    expect(segments('fr', 'home', 'operations')).toBe('fr/operations');
  });

  it('never produces empty parts, leading or trailing slashes', () => {
    for (const lang of LANGS) {
      const paths = [
        ...PAGE_KEYS.map((key) => segments(lang, key)),
        ...PATHWAY_KEYS.map((pathway) => segments(lang, 'services', pathway)),
      ];
      for (const path of paths) {
        expect(path).not.toMatch(/^\/|\/$|\/\//);
        expect(path.split('/')[0]).toBe(lang);
      }
    }
  });

  it('generates one unique path per page and pathway variant', () => {
    const all = LANGS.flatMap((lang: Lang) => [
      ...PAGE_KEYS.map((key: PageKey) => segments(lang, key)),
      ...PATHWAY_KEYS.map((pathway: PathwayKey) => segments(lang, 'services', pathway)),
    ]);
    expect(new Set(all).size).toBe(all.length);
    expect(all).toHaveLength(LANGS.length * (PAGE_KEYS.length + PATHWAY_KEYS.length));
  });
});
