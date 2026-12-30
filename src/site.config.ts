/**
 * ─────────────────────────────────────────────────────────────
 *  HELVETIC VAULT — configuration centrale
 *  Tout ce qui doit être personnalisé avant mise en ligne est ICI.
 *  Aucun autre fichier ne contient de donnée de contact ou de prix.
 * ─────────────────────────────────────────────────────────────
 */

export const SITE = {
  /** Nom de marque affiché partout */
  name: 'Helvetic Vault',
  /** Domaine final (sert au sitemap, aux balises canonical et hreflang) */
  origin: import.meta.env.SITE || 'https://enudimmud.github.io',

  /** Langue par défaut : la racine "/" redirige vers "/fr/" */
  defaultLang: 'fr' as const,
  langs: ['fr', 'de', 'en'] as const,
} as const;

export const FOUNDER: {
  fullName: string;
  initials: string;
  legalName: Record<Lang, string>;
  address: Record<Lang, string>;
  ide: string;
  vat: string;
  farm: string;
  organicSince: string;
  gardenerSince: string;
} = {
  /** Nom complet affiché sur la page À propos et dans les mentions légales */
  fullName: 'Jean-Daniel',
  initials: 'JD',
  /** Raison sociale / entreprise individuelle inscrite */
  legalName: { fr: 'Jean-Daniel — entreprise individuelle', de: 'Jean-Daniel — Einzelunternehmen', en: 'Jean-Daniel — sole proprietorship' },
  /** Rue + NPA + localité (obligatoire pour l'impressum suisse) */
  address: { fr: 'Dizy, canton de Vaud, Suisse', de: 'Dizy, Kanton Waadt, Schweiz', en: 'Dizy, Canton of Vaud, Switzerland' },
  /** IDE / numéro TVA suisse — laisser vide si pas encore attribué */
  ide: '',
  vat: '',
  /** Nom de la ferme, cité comme preuve de terrain */
  farm: 'la ferme familiale',
  /** Année depuis laquelle le domaine est cultivé en bio. À CORRIGER si besoin. */
  organicSince: '1965',
  /** Année depuis laquelle JD y est maraîcher indépendant. */
  gardenerSince: '2020',
};

export const CONTACT: {
  email: string;
  phone: string;
  responseTime: Record<Lang, string>;
} = {
  email: 'helveticvault@gmail.com',
  /** Format international. Laisser vide pour masquer le bloc téléphone. */
  phone: '',
  /** Réponse annoncée dans le formulaire */
  responseTime: { fr: '48 h ouvrées', de: '48 Arbeitsstunden', en: '48 business hours' },
};

/**
 * Formulaire de contact — v1 sans backend.
 * 1. Laisser vide  → le formulaire ouvre le client mail (mailto:) avec tout pré-rempli.
 * 2. Formspree      → 'https://formspree.io/f/xxxxxxxx'
 * 3. Baserow/n8n    → n'importe quel endpoint acceptant du JSON en POST.
 */
export const FORM: { endpoint: string } = {
  endpoint: '',
};

/** Grille tarifaire — les montants n'apparaissent nulle part ailleurs. */
export const PRICING: {
  currency: string;
  diagnostic: number;
  packMin: number;
  packMid: number;
  packMax: number;
  deposit: number;
  overrunCap: number;
  retainerFrom: number;
} = {
  currency: 'CHF',
  diagnostic: 0,
  packMin: 800,
  packMid: 1200,
  packMax: 1500,
  /** Acompte demandé à la signature du cadrage, en pourcentage. */
  deposit: 50,
  /** Au-delà de ce pourcentage de l'estimation, le chantier s'arrête et le solde est remboursé. */
  overrunCap: 150,
  retainerFrom: 1200,
};

/** Réseaux — laisser vide pour masquer le lien. */
export const SOCIAL: { x: string; linkedin: string; github: string } = {
  x: 'https://x.com/HelveticVault',
  linkedin: '',
  github: '',
};

/** Moteur d'exécution public. Le nom affiché est E*NKI engine ; E-NKI-Engine n'apparaît que dans l'URL GitHub. */
export const ENGINE: { name: string; repo: string; license: string; licenseName: string } = {
  name: 'E*NKI engine',
  repo: 'https://github.com/eNudimmud/E-NKI-Engine',
  license: 'AGPL-3.0',
  licenseName: 'GNU AGPL-3.0',
};

export type Lang = (typeof SITE.langs)[number];
