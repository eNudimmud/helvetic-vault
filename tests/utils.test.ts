import { afterEach, describe, expect, it, vi } from 'vitest';
import { DICTS, LANGS, absolute, alternates, fill, formatAmount, href, t } from '../src/i18n/utils';
import { PAGE_KEYS, PATHWAY_KEYS } from '../src/i18n/routes';
import { SITE, type Lang } from '../src/site.config';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('t / DICTS', () => {
  it('returns the dictionary of the requested language', () => {
    expect(t('fr').code).toBe('fr');
    expect(t('de').code).toBe('de');
    expect(t('en').code).toBe('en');
  });

  it('falls back to the default language for an unknown code', () => {
    expect(t('it' as Lang)).toBe(DICTS[SITE.defaultLang]);
  });

  it('exposes exactly the configured languages', () => {
    expect(LANGS).toEqual(SITE.langs);
    expect(Object.keys(DICTS)).toEqual([...SITE.langs]);
  });
});

describe('href', () => {
  it('builds a rooted url with a trailing slash', () => {
    expect(href('fr', 'home')).toBe('/fr/');
    expect(href('de', 'pricing')).toBe('/de/preise/');
    expect(href('en', 'services', 'operations')).toBe('/en/services/operations/');
  });

  it('never emits duplicate slashes for any page', () => {
    for (const lang of LANGS) {
      for (const key of PAGE_KEYS) {
        const url = href(lang, key);
        expect(url).toMatch(/^\/[^/].*\/$/);
        expect(url).not.toMatch(/\/\//);
      }
    }
  });

  it('prefixes the configured base path', async () => {
    vi.stubEnv('BASE_URL', '/helvetic-vault/');
    vi.resetModules();
    const fresh = await import('../src/i18n/utils');
    expect(fresh.href('fr', 'home')).toBe('/helvetic-vault/fr/');
    expect(fresh.href('en', 'contact')).toBe('/helvetic-vault/en/contact/');
  });

  it('falls back to the root when no base path is set', async () => {
    vi.stubEnv('BASE_URL', '');
    vi.resetModules();
    const fresh = await import('../src/i18n/utils');
    expect(fresh.href('fr', 'contact')).toBe('/fr/contact/');
  });

  it('tolerates a base path without a trailing slash', async () => {
    vi.stubEnv('BASE_URL', '/sub');
    vi.resetModules();
    const fresh = await import('../src/i18n/utils');
    expect(fresh.href('de', 'about')).toBe('/sub/de/ueber-uns/');
  });
});

describe('absolute', () => {
  it('prefixes the site origin', () => {
    expect(absolute('/fr/')).toBe(`${SITE.origin}/fr/`);
  });

  it('does not double the slash between origin and pathname', () => {
    expect(absolute('/fr/tarifs/')).not.toMatch(/[^:]\/\//);
  });

  it('strips trailing slashes from the origin', async () => {
    vi.doMock('../src/site.config', async () => {
      const actual = await vi.importActual<typeof import('../src/site.config')>('../src/site.config');
      return { ...actual, SITE: { ...actual.SITE, origin: 'https://example.ch//' } };
    });
    vi.resetModules();
    const fresh = await import('../src/i18n/utils');
    expect(fresh.absolute('/fr/')).toBe('https://example.ch/fr/');
    vi.doUnmock('../src/site.config');
  });
});

describe('alternates', () => {
  it('returns one entry per language, in configuration order', () => {
    const variants = alternates('pricing');
    expect(variants.map((variant) => variant.lang)).toEqual([...LANGS]);
  });

  it('carries the html lang, label and localised url of each variant', () => {
    expect(alternates('pricing')).toEqual([
      { lang: 'fr', htmlLang: DICTS.fr.htmlLang, label: DICTS.fr.label, url: '/fr/tarifs/' },
      { lang: 'de', htmlLang: DICTS.de.htmlLang, label: DICTS.de.label, url: '/de/preise/' },
      { lang: 'en', htmlLang: DICTS.en.htmlLang, label: DICTS.en.label, url: '/en/pricing/' },
    ]);
  });

  it('keeps the pathway across all languages', () => {
    const variants = alternates('services', 'web3');
    expect(variants.map((variant) => variant.url)).toEqual([
      '/fr/accompagnements/agentique-web3/',
      '/de/leistungen/agentic-web3/',
      '/en/services/agentic-web3/',
    ]);
  });

  it('produces distinct urls for every page and pathway', () => {
    const urls = [
      ...PAGE_KEYS.flatMap((key) => alternates(key).map((variant) => variant.url)),
      ...PATHWAY_KEYS.flatMap((pathway) =>
        alternates('services', pathway).map((variant) => variant.url),
      ),
    ];
    expect(new Set(urls).size).toBe(urls.length);
  });
});

describe('fill', () => {
  it('replaces a placeholder by its value', () => {
    expect(fill('Dès {amount}.', { amount: 'CHF 800' })).toBe('Dès CHF 800.');
  });

  it('replaces every occurrence of the same placeholder', () => {
    expect(fill('{a} et {a}', { a: 'x' })).toBe('x et x');
  });

  it('stringifies numbers, including zero', () => {
    expect(fill('{n} jours', { n: 0 })).toBe('0 jours');
  });

  it('leaves unknown placeholders visible', () => {
    expect(fill('{known} / {unknown}', { known: 'ok' })).toBe('ok / {unknown}');
  });

  it('ignores malformed or non-word braces', () => {
    expect(fill('{ spaced } {}', { spaced: 'no' })).toBe('{ spaced } {}');
  });

  it('returns templates without placeholders untouched', () => {
    expect(fill('rien à remplacer', { a: '1' })).toBe('rien à remplacer');
  });

  it('does not re-expand a value that looks like a placeholder', () => {
    expect(fill('{a}', { a: '{b}' })).toBe('{b}');
  });
});

describe('formatAmount', () => {
  it('prefixes the currency and groups thousands the Swiss way', () => {
    expect(formatAmount(1200, 'CHF')).toBe(`CHF ${(1200).toLocaleString('de-CH')}`);
    expect(formatAmount(1200, 'CHF')).toMatch(/^CHF 1.200$/);
  });

  it('leaves amounts below a thousand ungrouped', () => {
    expect(formatAmount(800, 'CHF')).toBe('CHF 800');
    expect(formatAmount(0, 'CHF')).toBe('CHF 0');
  });

  it('honours the given currency', () => {
    expect(formatAmount(50, 'EUR')).toBe('EUR 50');
  });
});
