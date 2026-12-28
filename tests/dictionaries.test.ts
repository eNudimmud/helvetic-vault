import { describe, expect, it } from 'vitest';
import fr from '../src/i18n/fr';
import de from '../src/i18n/de';
import en from '../src/i18n/en';
import { DICTS, LANGS } from '../src/i18n/utils';
import { PAGE_KEYS, PATHWAY_KEYS } from '../src/i18n/routes';

/** Empreinte de structure : chemin + type de chaque feuille, indépendante des valeurs. */
function shape(value: unknown, path = '', out: string[] = []): string[] {
  if (Array.isArray(value)) {
    out.push(`${path}[]:${value.length}`);
    value.forEach((item, index) => shape(item, `${path}[${index}]`, out));
  } else if (value && typeof value === 'object') {
    Object.keys(value as Record<string, unknown>)
      .sort()
      .forEach((key) => shape((value as Record<string, unknown>)[key], `${path}.${key}`, out));
  } else {
    out.push(`${path}:${typeof value}`);
  }
  return out;
}

function leaves(value: unknown, path = '', out: [string, string][] = []): [string, string][] {
  if (typeof value === 'string') {
    out.push([path, value]);
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => leaves(item, `${path}[${index}]`, out));
  } else if (value && typeof value === 'object') {
    Object.entries(value as Record<string, unknown>).forEach(([key, item]) =>
      leaves(item, `${path}.${key}`, out),
    );
  }
  return out;
}

const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();

const translations = [
  ['de', de],
  ['en', en],
] as const;

describe('dictionary structure', () => {
  it.each(translations)('%s mirrors the fr structure exactly', (_name, dict) => {
    expect(shape(dict)).toEqual(shape(fr));
  });

  it.each(Object.entries(DICTS))('%s contains no blank string', (_lang, dict) => {
    const blanks = leaves(dict)
      .filter(([, value]) => !value.trim())
      .map(([path]) => path);
    expect(blanks).toEqual([]);
  });

  it.each(translations)('%s uses the same placeholders as fr on every string', (_name, dict) => {
    const reference = new Map(leaves(fr));
    for (const [path, value] of leaves(dict)) {
      expect(placeholders(value)).toEqual(placeholders(reference.get(path) ?? ''));
    }
  });
});

describe('dictionary identity', () => {
  it('tags each dictionary with its own language code', () => {
    for (const lang of LANGS) {
      expect(DICTS[lang].code).toBe(lang);
    }
  });

  it('declares a valid html lang tag and a non-empty label', () => {
    for (const lang of LANGS) {
      expect(DICTS[lang].htmlLang).toMatch(/^[a-z]{2}(-[A-Z]{2})?$/);
      expect(DICTS[lang].htmlLang.startsWith(lang)).toBe(true);
      expect(DICTS[lang].label.trim().length).toBeGreaterThan(0);
    }
  });

  it('uses a distinct label and html lang per language', () => {
    const labels = LANGS.map((lang) => DICTS[lang].label);
    const htmlLangs = LANGS.map((lang) => DICTS[lang].htmlLang);
    expect(new Set(labels).size).toBe(LANGS.length);
    expect(new Set(htmlLangs).size).toBe(LANGS.length);
  });
});

describe('dictionary coverage of the routes', () => {
  it('provides seo title and description for every page key', () => {
    for (const lang of LANGS) {
      const seo = DICTS[lang].seo as Record<string, { title: string; description: string }>;
      expect(Object.keys(seo).sort()).toEqual([...PAGE_KEYS].sort());
      for (const key of PAGE_KEYS) {
        expect(seo[key].title.trim().length).toBeGreaterThan(0);
        expect(seo[key].description.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('describes every pathway key', () => {
    for (const lang of LANGS) {
      const pathways = DICTS[lang].pathways as Record<string, { name: string; promise: string; for: string }>;
      expect(Object.keys(pathways).sort()).toEqual([...PATHWAY_KEYS].sort());
      for (const key of PATHWAY_KEYS) {
        expect(pathways[key].name.trim().length).toBeGreaterThan(0);
        expect(pathways[key].promise.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
