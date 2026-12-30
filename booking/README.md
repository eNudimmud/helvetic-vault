# Agenda autonome

## Essai isolé

Depuis la racine du dépôt, sous Linux ou macOS, avec Node 24, Python 3.12 et une base des fuseaux IANA disponible, exécuter les lignes suivantes.

```sh
npm ci
python3 -m venv .venv
.venv/bin/python -m pip install -r booking/requirements.txt
PUBLIC_BOOKING_API=/api BASE_PATH=/helvetic-vault SITE_URL=http://127.0.0.1:8080 npm run build
.venv/bin/python booking/preview.py
```

Ouvrir [l’administration locale](http://127.0.0.1:8080/admin/) avec le mot de passe et le code temporaire affichés dans le terminal privé. Entrée renouvelle le code. Créer une prestation et ses trois libellés, cocher Publier et définir une plage future. Le calendrier démarre vide. Contrôler les délais, marges et rappels. Ouvrir [la réservation locale](http://127.0.0.1:8080/helvetic-vault/fr/rendez-vous/), utiliser des données fictives et confirmer. Appuyer sur Entrée dans le terminal pour lire le message capturé et suivre le lien. Refaire après modification. Ctrl+C supprime la base temporaire. Ce mode reste sur la boucle locale, ne transmet rien par SMTP et ne doit jamais être exposé.

## Choix d’architecture

| Option | Maintien et arbitrage |
| --- | --- |
| Astro statique et module HTTP autonome | Retenu. Pages conserve les URL et le site. Une instance, un agenda, un volume local et deux commandes, sans coût imposé de plateforme. |
| Rendu Astro serveur | Possible avec adaptateur et persistance. Imposerait un second mode d’hébergement au site entier pour peu de routes dynamiques. |
| Module séparé avec PostgreSQL | Adapté à plusieurs instances avec contrainte d’exclusion transactionnelle. Plus d’exploitation pour un seul agenda. Revoir avant d’ajouter des ressources ou des rédacteurs distribués. |
| Migration Next.js intégrale | Imposerait une réécriture de l’interface et du déploiement. Aucun besoin métier propre au calendrier ne l’exige. |
| Vercel Functions | Une base persistante externe et un ordonnanceur seraient requis. Ne jamais stocker SQLite sur le disque temporaire d’une fonction. |

Le moteur est indépendant du rendu Astro. Le schéma décrit un propriétaire et une ressource par instance. Chaque déploiement a ses propres processus, secrets, sauvegardes, base, domaine et identité. La console utilise les gabarits et styles locaux. La marque des messages se règle par environnement. Les slugs de gestion doivent correspondre au frontal. Aucune source privée ni donnée tierce n’est nécessaire.

## Contrat et cohérence

- GET /api/services renvoie les prestations actives, leurs libellés, les minutes et le texte tarifaire. GET /api/slots?service=1 renvoie uniquement des instants ouverts en secondes Unix. Aucune coordonnée du calendrier.
- POST /api/reservations exige JSON, origine autorisée, identifiant aléatoire par demande, consentement et accord avec la prestation affichée. Une répétition identique est idempotente. La réponse distingue l’écriture de la réservation et la mise en file des courriels. Le fichier ICS contient l’heure UTC et un identifiant stable.
- POST /api/manage vérifie la signature, la version et le délai du lien privé. Le lien est transmis dans le fragment du courriel, retiré de la barre d’adresse puis envoyé dans le corps JSON. Il expire au premier des deux termes, 30 jours ou début du rendez-vous. Chaque changement invalide le lien précédent. Un déplacement ne peut changer ni le destinataire ni la prestation. Le propriétaire peut renvoyer un lien. Une annulation reste possible si le type a été retiré.
- Les heures récurrentes sont en Europe/Zurich. Une ouverture spéciale remplace les plages habituelles du jour. Les fermetures déduisent des intervalles, marges comprises. Les règles ne déplacent jamais les rendez-vous existants. La cadence vaut durée plus marge. Les instants ambigus ou absents et intervalles traversant la bascule sont exclus. La console utilise la même vérification que le visiteur.
- SQLite local avec journal WAL, synchronisation complète, transaction BEGIN IMMEDIATE, recalcul des places sous verrou, deux déclencheurs anti-chevauchement et boîte d’envoi dans la même transaction. La base neuve reçoit le schéma v1. Une version supérieure est refusée. Avant toute évolution, sauvegarder et ajouter une migration testée.
- Le worker vérifie les échéances toutes les 15 secondes, ignore les versions obsolètes, traite les rappels futurs et libère un envoi interrompu après cinq minutes. Relances après 1, 2, 4 et 8 minutes puis reprise manuelle. Les messages ont un identifiant stable. Un arrêt après acceptation par le relais et avant écriture du résultat peut produire un doublon. L’acceptation SMTP ne prouve pas la réception en boîte.

## Mise en service sur un hôte indépendant

1. Prévoir un hôte maintenu avec Python 3.12, base des fuseaux à jour, service HTTPS, volume persistant local chiffré et relais SMTP STARTTLS. Créer un compte système sans privilèges. Installer les dépendances verrouillées dans un environnement dédié. Stocker la base et les secrets hors du dépôt et hors de toute racine web.
2. Dans booking, exécuter `python cli.py setup /chemin/prive/identite` avec l’environnement virtuel. Le fichier est créé une seule fois en mode 0600. Enregistrer ADMIN_TOTP dans un authentificateur personnel puis protéger son support de récupération. Fournir SIGNING_KEY, ADMIN_HASH et ADMIN_TOTP littéralement aux deux processus via le gestionnaire de secrets. Ne pas interpréter les dollars du hachage en shell.
3. Définir DB (chemin absolu vers la base), SITE (URL de base publique avec /helvetic-vault, sans langue), ADMIN_ORIGIN (origine HTTPS du service sans chemin), OWNER, SENDER, SMTP_HOST et au besoin SMTP_USER, SMTP_PASSWORD et SMTP_PORT (587 par défaut). BRAND est facultatif. Laisser LOCAL absent. Utiliser deux processus supervisés, `python cli.py serve` et `python cli.py worker`, avec redémarrage sur échec. La console est sous /admin/. BIND vaut 127.0.0.1 et PORT vaut 8080 par défaut.
4. Terminer TLS devant Waitress. Exposer uniquement /admin/, /static/ et /api/. Définir TRUSTED_PROXY à l’adresse exacte du proxy si nécessaire. Le proxy doit réécrire X-Forwarded-For et X-Forwarded-Proto et bloquer tout accès direct au port interne. Vérifier les limites par adresse. Protéger les journaux et ne jamais y inclure les corps, jetons ou champs de formulaires. Session d’une heure, cookie Secure HttpOnly SameSite Strict, TOTP à usage unique, contrôle d’origine et jeton CSRF. Révoquer les sessions lors d’une rotation administrative.
5. Définir les prestations, prix, plages, congés, marges et politiques **avec le propriétaire**. Les valeurs initiales de la console sont des paramètres de démarrage. Aucune plage ni prestation n’est livrée par défaut. Vérifier les adresses et l’acheminement SMTP avec des destinataires de test autorisés. Surveiller le worker, la file, le disque, les rejets et les abus. Prévoir un contrôle supplémentaire au périmètre en cas de spam distribué. Les adresses des visiteurs ne sont pas vérifiées avant la prise de créneau.
6. Avant collecte, documenter le responsable, la localisation et les destinataires réels, les éventuels transferts internationaux, la conservation des messages et copies, les demandes d’accès et les incidents. Valider la notice selon la situation réelle avec le responsable. Le code ne constitue pas une attestation de conformité. Le worker purge les rendez-vous 365 jours après leur fin, les traces après 90 jours et les compteurs expirés. Éviter toute donnée sensible. Le stockage des boîtes de messagerie et la rotation des sauvegardes relèvent de l’exploitant.
7. Après test HTTPS et SMTP, fournir uniquement l’URL publique de l’API, par exemple https://agenda.example.org/api, à PUBLIC_BOOKING_API au build Astro. Sur Pages, utiliser la variable de dépôt du même nom si le workflow la lit. Reconstruire et vérifier les trois langues depuis la véritable origine. Sans cette valeur, les pages présentent le contact manuel. Ne jamais injecter d’identifiant privé dans Astro.

## Sauvegarde et reprise

Exécuter quotidiennement `python cli.py backup /volume/agenda.sqlite /coffre/copie-unique.sqlite` avec une nouvelle destination. Le mécanisme de copie en ligne vérifie l’intégrité et retire les sessions. Conserver une rotation chiffrée séparée et tester périodiquement `python cli.py restore /coffre/copie-unique.sqlite /volume/reprise.sqlite`. Aucun écrasement. Arrêter les écritures avant la bascule, conserver le volume précédent, contrôler la version, les réservations récentes et les envois déjà partis avant de réactiver le worker. Configurer DB sur la nouvelle copie. Une rotation de SIGNING_KEY invalide tous les liens et demande leur réémission.

## Références

[Transactions SQLite](https://sqlite.org/lang_transaction.html) · [Vercel et stockage persistant](https://vercel.com/i/which-platform-should-host-your-docker-app) · [PFPDT, devoir d’informer](https://www.edoeb.admin.ch/fr/devoir-dinformer) · [OWASP, sessions](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · [OWASP, CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
