# Helvetic Vault · Suivi de livraison 2027

Base du 30 décembre 2026 — main 2ee4459, PR 5, 6 et 7 intégrées. Les branches historiques sont conservées. Aucun document de suivi à la racine avant ce chantier. Le README initial décrivait une version antérieure.

| Lot | Livrable | État |
| --- | --- | --- |
| P0.1 | Routes, racine FR, sous-chemin, redirections, SEO, CI Pages | publié et vérifié |
| P0.2 | Sélecteur FR / DE / EN, liens profonds, contrôles mobiles | publié et vérifié |
| P1.1 | Étude commerciale sur deux largeurs | intégré |
| P1.2 | DESIGN.md, composition suisse, clavier, contrastes | publié et vérifié |
| P1.3 | Accueil, solutions, accompagnement, souveraineté, contact | publié et vérifié |
| P2.1–2.2 | Académie ouverte, 9 chapitres, exercices, référence Hermes | publié et vérifié |
| P2.3–2.5 | Atelier de compétences et de routines, contrôles, copie et exports | publié et vérifié |
| P3.1–3.2 | Étude de réutilisation et architecture portable | terminé, choix autonome |
| P3.3–3.4 | Réservation publique, agenda privé, règles et exceptions | validé en préproduction locale |
| P3.5–3.6 | Notifications, concurrence, sécurité, confidentialité, sauvegarde | STARTTLS local vérifié, relais de production absent |
| P3.7–3.8 | Isolation, configuration et déploiements indépendants | module isolé et documenté |
| P4.1–4.2 | Recette, accessibilité et découvrabilité | recette CI et contrôle public réussis, lecture assistée manuelle à faire |
| P4.3–4.5 | PR, CI, publication, reprise et vérification réelle | PR 8 fusionnée, site statique publié et vérifié |

## Production vérifiée le 31 décembre 2026

La [PR 8](https://github.com/eNudimmud/helvetic-vault/pull/8) a été fusionnée après la [recette réussie sur 6e2595c](https://github.com/eNudimmud/helvetic-vault/actions/runs/52768447089). Le [déploiement Pages](https://github.com/eNudimmud/helvetic-vault/actions/runs/52768769902) a publié [52a2e3e](https://github.com/eNudimmud/helvetic-vault/commit/52a2e3e0e6c08566a5bc9abac10b710d5d3d4831). Une installation propre de cette révision a reproduit les 59 réponses HTTPS comparées octet par octet. Elles comprennent les 45 pages canoniques, la racine, les trois raccourcis diagnostic, la page 404, le sitemap, robots.txt, llms.txt, les trois cours texte et les trois images de partage.

| Contrôle sur le site publié | Résultat observé |
| --- | --- |
| [Racine](https://enudimmud.github.io/helvetic-vault/) en navigateur de-CH à 360 px | Arrivée sur /fr/. Trois liens de langue visibles dans l’en-tête, contre zéro avant publication. Fermeture du menu au clavier et retour du focus. |
| [FR](https://enudimmud.github.io/helvetic-vault/fr/) → [DE](https://enudimmud.github.io/helvetic-vault/de/) → [EN](https://enudimmud.github.io/helvetic-vault/en/) → FR | Changements de langue et actualisations réussis. Captures de l’accueil examinées à 360 et 1440 px. |
| [Académie](https://enudimmud.github.io/helvetic-vault/fr/academie/) · [Akademie](https://enudimmud.github.io/helvetic-vault/de/akademie/) · [Academy](https://enudimmud.github.io/helvetic-vault/en/academy/) | Neuf chapitres et deux ateliers par langue. 24 copies et 24 téléchargements vérifiés après déploiement. Trois cours TXT et trois fichiers SKILL.md d’exemple également téléchargés. Édition des champs et filtre des échéances contrôlés. |
| [Rendez-vous](https://enudimmud.github.io/helvetic-vault/fr/rendez-vous/) · [Termin](https://enudimmud.github.io/helvetic-vault/de/termin/) · [Booking](https://enudimmud.github.io/helvetic-vault/en/booking/) | Contact manuel dans les trois langues, aucun créneau affiché. Préremplissage du besoin depuis le lien français de planification vérifié sans envoi. |

**Ouverture des réservations en attente.** Le serveur et l’interface propriétaire ont été testés en environnement isolé. La publication Pages ne déploie aucun processus Python. Il reste à choisir l’hôte HTTPS et le relais de messagerie, préparer les sauvegardes chiffrées et l’accès propriétaire, confirmer les prestations et plages réelles, valider les mentions de confidentialité, puis effectuer une recette autorisée sur l’infrastructure cible. Voir [la procédure de mise en service](booking/README.md). Aucun envoi extérieur ni exécution de modèle Hermes dans cette recette.

## Situation initiale

Pages a publié la révision de départ (run 52612449610). Chromium à 360 et 1440 px, locale de-CH, confirme la redirection vers /helvetic-vault/fr/ et la canonical. À 360 px les trois liens de l’en-tête mesurent 0 px. La règle max-width 23rem masque le seul sélecteur en haut de page. Le pied reste accessible. Le raccourci diagnostic a une canonical relative contenant une ancre. Le test de structure seul ne détecte aucun de ces défauts.

## P0

Le sélecteur d’en-tête reste visible, suit les parcours localisés et conserve la rubrique publique ou le domaine du formulaire. Le raccourci diagnostic vise une URL canonique absolue. Le sitemap publie x-default FR et ne prétend plus que chaque page change à chaque build. Les 39 pages canoniques rechargées, raccourcis et variantes de taille passent la recette Chromium sur le sous-chemin Pages.

## P1

Captures FR, DE et contact inspectées à 390 et 1440 px. L’illustration existante et les trois polices restent locales. L’accueil permet de choisir un usage, identifier le responsable, comprendre les étapes, les validations et la réversibilité. Les pages spécialisées conservent les engagements et les conditions tarifaires. Même contrôle navigateur que P0.

## P2

Les neuf chapitres et les deux ateliers sont disponibles sur /fr/academie/, /de/akademie/ et /en/academy/. Le lien partagé #tutoriel reste présent sur l’accueil. Lecture libre, exemples fictifs, exports locaux. Les captures des ateliers et le sommaire ont été inspectés. Chromium a vérifié 24 copies et 24 téléchargements, ainsi que les modifications et le filtre. Un doublon allemand de libellé a été corrigé et la fiche structurée conserve désormais un enregistrement par champ. Les parseurs de Hermes ont accepté les exemples. Aucun modèle, profil personnel ou job réel n’a été lancé.

## P3 · Moteur

Service séparé, agenda privé, configuration, file de notifications et sauvegarde. Huit tests d’intégration réussis. Huit requêtes simultanées sur un créneau donnent une réservation et sept conflits. Préproduction uniquement. Les contrôles de l’interface et du transport SMTP sont décrits ci-dessous.

## P3 · Recette intégrée

Neuf tests serveur, puis Chromium contre Astro et une base temporaire. Réservations FR/DE/EN, exports ICS, changement, annulation, récupération après indisponibilité réseau, connexion, création, modification, annulation et déconnexion du propriétaire réussis. La recette a révélé et corrigé le refus des formulaires de même origine et un format de clé de répétition parfois invalide dans la console. Une variation du prix ou de la durée avant validation exige une nouvelle sélection. Les courriels ont été capturés localement. Waitress a répondu en HTTP local avec et sans proxy déclaré. Aucune identité de production configurée. Voir [la procédure](booking/README.md).

## P4 · Recette

Le build Pages vérifie l’installation verrouillée, les dictionnaires et le HTML final. La recette sur PR sépare le site public sans serveur et le build de préproduction avec le service local.

Astro 7.5.5 et Node 24. Contrôle TypeScript sur 50 fichiers sans erreur ni avertissement. Dictionnaires étendus à 1 089 entrées par langue. Retrait d’un composant non référencé qui importait une frise inexistante. Exemples agricoles réécrits sans minutage, volumes ou rendements imaginés. Questionnaire, erreurs de contact et préparation du brouillon testés en FR, DE et EN. La table des tarifs peut défiler au clavier. Les vérifications axe-core ne relèvent aucune violation sur 38 combinaisons de pages et thèmes et cinq écrans de réservation et d’administration. L’arbre d’accessibilité a été inspecté automatiquement. Une recette manuelle avec lecteur d’écran reste à faire.

Le relais SMTP local avec STARTTLS a refusé la première tentative avec le code 451. La réservation est restée confirmée, la relance a été acceptée, le message de gestion est resté réservé au client et le fichier ICS a été vérifié. Ce test ne mesure pas la délivrabilité en production.

Deux builds publics vérifiés, à la racine et sous /helvetic-vault/. 50 documents HTML dont 45 canoniques. Les contrôles incluent le sitemap, les variantes, les ancres, les images de partage et les données structurées. Trois cours texte à télécharger et 24 liens dans llms.txt. Chromium a testé les trois fichiers texte et trois fiches SKILL.md en complément des 24 exports des ateliers. Audit npm sans avis connu après mise à niveau. Recherche de formats courants de secrets sans correspondance. Aucun fichier d’environnement, clé privée ou volume de données dans les fichiers suivis.
