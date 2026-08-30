# Helvetic Vault — site d'accompagnement PME

Site statique trilingue (FR / DE / EN) construit avec **Astro 5**, sans backend, sans framework UI, sans dépendance CSS. Une seule dépendance npm : `astro`.

---

## 1. Démarrer

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # génère dist/
npm run preview    # sert dist/ en local
```

Depuis Termux, `npm install && npm run build` fonctionne tel quel (Node 22.12+, requis par Astro 7).
Si tu ne veux rien construire sur le téléphone : pousse le dépôt sur GitHub et laisse le workflow `.github/workflows/deploy.yml` faire le build (§4).

---

## 2. Ce qu'il faut personnaliser avant mise en ligne

**Tout est dans `src/site.config.ts`.** Aucun autre fichier ne contient de coordonnées, de prix ou de nom.

| Champ | Où | Remarque |
|---|---|---|
| `SITE.origin` | site.config.ts | domaine final, sert au canonical / hreflang / sitemap |
| `FOUNDER.fullName`, `legalName`, `address` | site.config.ts | obligatoire pour les mentions légales suisses |
| `FOUNDER.ide`, `vat` | site.config.ts | laisser vide tant que l'IDE n'est pas attribué : la page affiche « — » et une phrase d'attente |
| `CONTACT.email`, `phone`, `bookingUrl` | site.config.ts | `bookingUrl` vide → tous les CTA renvoient vers la page contact |
| `FORM.endpoint` | site.config.ts | vide → le formulaire ouvre `mailto:` pré-rempli (voir §3) |
| `PRICING.*` | site.config.ts | les montants sont injectés dans les textes des trois langues |
| `SOCIAL.*` | site.config.ts | un champ vide masque le lien |

Ensuite, à faire aussi :

- `astro.config.mjs` → `site` et `base` selon l'hébergeur (commentaires dans le fichier).
- `public/robots.txt` → remplacer le domaine dans la ligne `Sitemap:`.
- Relire les traductions DE et EN des pages **Tarifs**, **Mentions légales** et **Protection des données** avant publication (§6).

---

## 3. Formulaire de contact

Trois modes, sans changer une ligne de code :

1. **`FORM.endpoint` vide (défaut).** Le formulaire valide les champs, construit un message complet et ouvre l'application de messagerie. Aucun service tiers, aucune donnée qui transite ailleurs. Fonctionne immédiatement.
2. **Formspree.** Créer un formulaire, coller l'URL `https://formspree.io/f/xxxxxxxx` dans `FORM.endpoint`. Envoi en `POST` JSON, sans rechargement.
3. **Endpoint maison** (n8n, Baserow, worker). N'importe quelle URL **en `https://`** qui accepte du JSON en `POST` — une URL en `http://` ou dans un autre schéma est ignorée et le formulaire retombe sur `mailto:`. Charge utile envoyée :

```json
{ "name": "", "org": "", "email": "", "phone": "", "pathway": "discovery",
  "pathwayName": "Découverte", "message": "", "consent": true, "subject": "" }
```

Un champ piège (`website`) bloque les robots basiques. Il est masqué et, s'il est rempli, l'envoi est abandonné côté navigateur.

---

## 4. Déploiement

### GitHub Pages (recommandé si tu travailles depuis le mobile)

1. Pousser le dépôt sur GitHub, branche `main`.
2. `Settings → Pages → Source : GitHub Actions`.
3. Le workflow fourni construit et publie à chaque push.
4. Sans domaine propre, adapter `astro.config.mjs` :
   ```js
   site: 'https://<compte>.github.io',
   base: '/<nom-du-depot>',
   ```
   Avec un domaine propre (`helveticvault.ch`), garder `base: '/'` et ajouter un fichier `public/CNAME` contenant le domaine.

### Netlify / Vercel

Build command `npm run build`, dossier publié `dist`. Rien d'autre à configurer.

---

## 5. Structure

```
src/
  site.config.ts            ← le seul fichier à éditer pour la mise en service
  i18n/
    routes.ts               ← slugs localisés (/fr/tarifs, /de/preise, /en/pricing)
    fr.ts  de.ts  en.ts     ← 100 % du texte du site, structure strictement identique
    utils.ts                ← URLs, hreflang, interpolation {clé}
  lib/serialize.ts          ← JSON échappé pour les blocs <script> (JSON-LD, données)
  layouts/Base.astro        ← head, SEO, hreflang, JSON-LD, header, footer
  components/
    Ledger.astro            ← journal préparé / observé / vérifié
    Header · Footer · LangSwitcher · Faq
    pages/                  ← corps de chaque page
  pages/
    [...path].astro         ← génère les 8 pages × 3 langues + 4 parcours × 3 langues
    index.astro             ← "/" → "/fr/"
    404.astro               ← trilingue
    sitemap.xml.ts          ← sitemap avec alternances hreflang, sans dépendance
```

Ajouter une page : une clé dans `ROUTES` (routes.ts), le contenu dans les trois dictionnaires, un composant dans `components/pages/`, une ligne dans `[...path].astro`. Le menu, le footer, le sitemap et les hreflang se mettent à jour seuls.

---

## 6. Contrôle des traductions

Un script vérifie que les trois dictionnaires ont exactement la même structure — utile après chaque ajout de texte :

```bash
node --experimental-strip-types scripts/check-i18n.ts
```

Il échoue si une clé manque ou est en trop dans `de.ts` ou `en.ts`, et signale les chaînes vides.

---

## 7. Choix techniques, et pourquoi

- **Polices auto-hébergées** via `@fontsource-variable` : Bricolage Grotesque en display, Inter en lecture. Aucune requête vers un serveur tiers, donc rien à déclarer côté RGPD, contrairement à Google Fonts. En cas de souci d'installation, commenter les deux imports en tête de `src/layouts/Base.astro` : le site retombe sur les polices système et reste lisible.
- **Le journal interactif fonctionne sans JavaScript.** Trois boutons radio masqués pilotent l'affichage en CSS pur : navigation au clavier native, aucun script à charger, aucun scintillement au premier rendu.
- **Aucun cookie, aucun traceur.** La page « Protection des données » peut donc dire la vérité sans bandeau de consentement.
- **CSS écrit à la main**, ~700 lignes, chargé en une fois. Pas de framework, donc pas de purge, pas de build CSS, pas de dérive de version.
- **Pas de wallet, pas de token, pas de crypto visible.** Le rail on-chain est un domaine de compétence évoqué dans le parcours Web3, jamais un élément d'interface.
- **En-têtes de sécurité** dans `public/_headers` (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS). Lu par Netlify et Cloudflare Pages ; GitHub Pages ne sait pas servir d'en-têtes, le fichier y est inerte. Pas de `Content-Security-Policy` : Astro insère un script module en ligne, une politique stricte casserait le menu mobile. Si tu passes sur un hébergeur à en-têtes, ajoute-la avec `script-src 'self' 'unsafe-inline'` et, si `FORM.endpoint` est rempli, son origine dans `connect-src`.
- **Accessibilité** : lien d'évitement, focus visible, `prefers-reduced-motion` respecté, accordéons `<details>` natifs, formulaire avec erreurs liées par `aria-describedby`, questionnaire utilisable au clavier.
- **Une seule animation** : la révélation en cascade des trois états du journal, au chargement du héros. Elle raconte la méthode. Rien d'autre ne bouge.
