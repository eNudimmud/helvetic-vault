import fr, { type Dict } from './fr';
import de from './de';
import en from './en';
import { SITE, type Lang } from '../site.config';
import { segments, type PageKey, type PathwayKey } from './routes';

export const DICTS: Record<Lang, Dict> = { fr, de, en };
export const LANGS = SITE.langs as readonly Lang[];

export function t(lang: Lang): Dict {
  return DICTS[lang] ?? DICTS[SITE.defaultLang];
}

const BASE = import.meta.env.BASE_URL || '/';

/** URL interne prête à l'emploi, base et slash finaux inclus. */
export function href(lang: Lang, key: PageKey, pathway?: PathwayKey): string {
  const path = segments(lang, key, pathway);
  return `${BASE.replace(/\/+$/, '')}/${path}/`.replace(/\/{2,}/g, '/');
}

/** URL absolue, pour canonical / hreflang / OpenGraph. */
export function absolute(pathname: string): string {
  return `${SITE.origin.replace(/\/+$/, '')}${pathname}`;
}

/** Liste complète des variantes de langue d'une même page. */
export function alternates(key: PageKey, pathway?: PathwayKey) {
  return LANGS.map((lang) => ({
    lang,
    htmlLang: DICTS[lang].htmlLang,
    label: DICTS[lang].label,
    url: href(lang, key, pathway),
  }));
}

/** Remplace {clé} par sa valeur. Les clés absentes restent visibles pour être repérées. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in values ? String(values[key]) : whole,
  );
}

export function formatAmount(value: number, currency: string): string {
  return `${currency} ${value.toLocaleString('de-CH')}`;
}
