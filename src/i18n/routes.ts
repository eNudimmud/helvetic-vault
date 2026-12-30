import type { Lang } from '../site.config';

/** Clés de page → slug localisé. Le home a un slug vide. */
export const ROUTES = {
  home: { fr: '', de: '', en: '' },
  booking: { fr: 'rendez-vous', de: 'termin', en: 'booking' },
  academy: { fr: 'academie', de: 'akademie', en: 'academy' },
  services: { fr: 'accompagnements', de: 'leistungen', en: 'services' },
  method: { fr: 'methode', de: 'methode', en: 'method' },
  engine: { fr: 'moteur', de: 'maschine', en: 'engine' },
  pricing: { fr: 'tarifs', de: 'preise', en: 'pricing' },
  about: { fr: 'a-propos', de: 'ueber-uns', en: 'about' },
  contact: { fr: 'contact', de: 'kontakt', en: 'contact' },
  legal: { fr: 'mentions-legales', de: 'impressum', en: 'legal-notice' },
  privacy: { fr: 'confidentialite', de: 'datenschutz', en: 'privacy' },
} as const;

export type PageKey = keyof typeof ROUTES;
export const PAGE_KEYS = Object.keys(ROUTES) as PageKey[];

/** Les 4 parcours (personas du brief §3). */
export const PATHWAY_SLUGS = {
  discovery: { fr: 'decouverte', de: 'entdeckung', en: 'discovery' },
  operations: { fr: 'operations', de: 'betrieb', en: 'operations' },
  web3: { fr: 'agentique-web3', de: 'agentic-web3', en: 'agentic-web3' },
  enterprise: { fr: 'entreprise', de: 'unternehmen', en: 'enterprise' },
} as const;

export type PathwayKey = keyof typeof PATHWAY_SLUGS;
export const PATHWAY_KEYS = Object.keys(PATHWAY_SLUGS) as PathwayKey[];

/** Chemin interne sans base ni slash initial : "fr", "fr/tarifs", "fr/accompagnements/decouverte". */
export function segments(lang: Lang, key: PageKey, pathway?: PathwayKey): string {
  const parts = [lang as string];
  const slug = ROUTES[key][lang];
  if (slug) parts.push(slug);
  if (pathway) parts.push(PATHWAY_SLUGS[pathway][lang]);
  return parts.join('/');
}
