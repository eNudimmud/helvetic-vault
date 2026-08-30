/**
 * Interpolation minimale, sans dépendance : partagée entre le rendu statique
 * (`fill` réexporté par i18n/utils) et les scripts client, qui ne doivent pas
 * charger les dictionnaires.
 */

/** Remplace {clé} par sa valeur. Les clés absentes restent visibles pour être repérées. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in values ? String(values[key]) : whole,
  );
}
