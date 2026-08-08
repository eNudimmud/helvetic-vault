/**
 * JSON destiné à être écrit tel quel dans un <script> (JSON-LD, bloc de données).
 * `JSON.stringify` seul laisse passer `</script>`, `<!--` et les séparateurs de
 * ligne U+2028 / U+2029 : de quoi sortir du script si une chaîne de config ou de
 * traduction en contient un jour. Les échappements \uXXXX restent du JSON valide,
 * `JSON.parse` et les lecteurs de JSON-LD retrouvent la chaîne d'origine.
 */
export function jsonForScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
