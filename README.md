# Helvetic Vault

[Français](https://enudimmud.github.io/helvetic-vault/fr/) · [Deutsch](https://enudimmud.github.io/helvetic-vault/de/) · [English](https://enudimmud.github.io/helvetic-vault/en/)

Site Astro 7 statique, Académie sans compte et agenda autonome optionnel. Les pages et les deux ateliers fonctionnent sans serveur applicatif. Seul le module de réservation nécessite un serveur persistant.

## Développement

Utiliser Node 24 et npm, depuis la racine.

```sh
npm ci
npm run dev
```

Le site local s’ouvre sur [localhost:4321](http://localhost:4321/). La racine va vers le français, indépendamment de la langue du navigateur. Pour reproduire la publication, conserver le chemin du projet.

```sh
export SITE_URL=https://enudimmud.github.io BASE_PATH=/helvetic-vault
npm run check
node scripts/check-i18n.ts
npm run build
python3 scripts/check-pages.py
npm run preview
```

Avec un domaine dédié, utiliser son origine dans SITE_URL et / dans BASE_PATH, tant pour le build que pour le contrôle. L’artefact public est uniquement dist/. Les polices et les illustrations sont locales. Les versions transitoires de css-select et css-what sont épinglées sous svgo pour corriger les avis npm. Réévaluer ces deux overrides à la prochaine mise à jour de svgo.

## Où intervenir

| Sujet | Fichiers |
| --- | --- |
| Marque, contact, montants, conditions, liens | [Configuration](src/site.config.ts), valeurs interpolées dans les pages |
| Textes et navigation | [Dictionnaires](src/i18n/), [routes](src/i18n/routes.ts), [génération des pages](src/pages/%5B...path%5D.astro), en-tête et pied dans src/components |
| Présentation | [Règles visuelles](DESIGN.md), [styles](src/styles/global.css), composants Astro |
| Académie | [Cours, ateliers et génération déterministe](src/academy/), [page](src/components/pages/Academy.astro), [référence Hermes](WORK_HANDOFF.md) |
| Découvrabilité | [Métadonnées](src/layouts/Base.astro), [sitemap](src/pages/sitemap.xml.ts), [robots](src/pages/robots.txt.ts), [index de lecture](src/pages/llms.txt.ts) |
| Rendez-vous | [Interface publique](src/booking.ts), [installation, exploitation et reprise](booking/README.md) |

La page Académie et les fichiers fr/academy.txt, de/academy.txt et en/academy.txt partagent les mêmes chapitres. Le fichier llms.txt est un index de liens inspiré de la [proposition](https://llmstxt.org/). Il n’assure aucune indexation. Les ateliers préparent des fichiers localement. Aucune connexion à un modèle ou à un profil Hermes n’est établie.

## Contact et réservation

Le questionnaire facultatif prépare une demande que la personne peut modifier. Lorsque FORM.endpoint est vide, la validation ouvre un brouillon dans le client de messagerie. La personne doit encore l’envoyer. Un point de réception HTTPS autorisé peut recevoir les champs en JSON par POST. Il lui incombe de valider les entrées, limiter les requêtes et appliquer les règles de conservation. Ne jamais mettre de secret dans la configuration publique.

En l’absence de PUBLIC_BOOKING_API, la page de rendez-vous propose une prise de contact directe dans les trois langues. Pour évaluer l’agenda complet, suivre [l’essai isolé](booking/README.md#essai-isolé). Les créneaux d’essai et les messages restent locaux. Aucun accès, tarif ou horaire de production n’est fourni. Les paramètres du contact sont indépendants du calendrier.

## Recette reproductible

Avec le build Pages ci-dessus, Python 3.12, OpenSSL, une base de fuseaux IANA et Chromium, exécuter depuis la racine dans un environnement dédié.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r booking/requirements.txt playwright==1.56.0 aiosmtpd==1.4.6
python -m playwright install chromium
python -m unittest discover -s booking -v
python scripts/mail_transport.py
python scripts/browser.py
python scripts/academy.py
python scripts/accessibility.py
PUBLIC_BOOKING_API=/api npm run build
python scripts/booking.py
npm run build
```

Le dernier build rétablit la configuration statique si la variable n’est pas exportée. Le script SMTP crée un certificat temporaire et un serveur sur la boucle locale. Les scripts navigateur lancent leur propre serveur, utilisent CHROME si défini et placent les captures dans le dossier parent ou dans CAPTURES. Pour la vérification facultative du format avec les sources Hermes, voir [la reprise](WORK_HANDOFF.md). La CI vérifie le navigateur sans ces sources externes. Les contrôles axe et l’arbre d’accessibilité ne remplacent pas une lecture avec VoiceOver ou NVDA.

## Publication et retour arrière

1. Pousser une branche, ouvrir une PR et attendre la [recette](.github/workflows/verify.yml). Vérifier que le dernier SHA correspond au code testé et que main n’a pas divergé.
2. Après fusion, [le workflow Pages](.github/workflows/deploy.yml) obtient l’origine et la base depuis GitHub Pages, reconstruit, valide et publie dist/. Les changements limités à la documentation, au service Python et au workflow de recette ne republient pas les pages. Une exécution manuelle est possible après modification de la variable publique.
3. Contrôler la racine et les trois langues, les liens profonds après rechargement, le menu mobile, la production des fichiers de l’Académie, le contact et l’état du calendrier. Comparer les URL du sitemap et les balises canoniques au domaine publié.
4. Pour annuler une fusion, créer une branche depuis main à jour, exécuter `git revert -m 1 SHA_DE_FUSION` pour le commit de fusion visé, examiner les changements et passer par une PR testée. Ne jamais réécrire main. La version antérieure au chantier est 2ee4459. Pour désactiver uniquement la prise de rendez-vous, retirer PUBLIC_BOOKING_API puis republier. Prévoir une solution de contact pour les réservations existantes. Préserver la base, les sauvegardes et les tâches d’envoi. Leur restauration suit la procédure du service.

[Suivi](STATUS.md) · [Dernier point de reprise](CHECKPOINT.json) · [Transmission](WORK_HANDOFF.md)
