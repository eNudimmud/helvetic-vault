import fr, { type Dict } from './fr';
import de from './de';
import en from './en';
import { CONTACT, SITE, type Lang } from '../site.config';
import { segments, type PageKey, type PathwayKey } from './routes';

export { fill } from './interpolate';

export const DICTS: Record<Lang, Dict> = { fr, de, en };
export const LANGS = SITE.langs as readonly Lang[];

/** Les trois états du journal, dans l'ordre d'affichage. */
export const PROOF_STATES = ['prepared', 'observed', 'verified'] as const;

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

/** Prise de rendez-vous : le lien externe s'il existe, sinon la page contact. */
export function bookingHref(lang: Lang): string {
  return CONTACT.bookingUrl || href(lang, 'contact');
}

/** Questionnaire de qualification, en bas de la page contact. */
export function questionnaireHref(lang: Lang): string {
  return `${href(lang, 'contact')}#questionnaire`;
}

/** `tel:` sans espaces. Chaîne vide si aucun numéro n'est configuré. */
export function telHref(phone: string): string {
  return phone ? 'tel:' + phone.split(' ').join('') : '';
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

export function formatAmount(value: number, currency: string): string {
  return `${currency} ${value.toLocaleString('de-CH')}`;
}
