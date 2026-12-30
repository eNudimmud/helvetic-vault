const fr = {
  code: 'fr',
  label: 'Français',
  htmlLang: 'fr-CH',

  nav: {
    services: 'Accompagnements',
    engine: 'E*NKI engine',
    method: 'Méthode',
    pricing: 'Tarifs',
    about: 'À propos',
    contact: 'Contact',
    cta: 'Prendre rendez-vous',
    menu: 'Menu',
    close: 'Fermer',
    skip: 'Aller au contenu',
    language: 'Langue',
  },

  hero: {
    eyebrow: 'Automatisation agentique · PME suisses',
    title: 'Vos tâches répétitives, automatisées. Votre métier, toujours entre vos mains.',
    lede: "J'installe des agents IA qui exécutent votre administratif, vos commandes et votre suivi client. Chaque livrable est vérifié et signé par un humain avant d'arriver chez vous.",
    ctaPrimary: 'Prendre rendez-vous',
    ctaSecondary: 'Je ne sais pas par où commencer',
    note: 'Diagnostic offert · 45 minutes · sans engagement',
    ledgerTitle: "Trois exemples, tirés de la même exploitation",
    ledgerCaption: "Ces trois exemples agricoles illustrent la différence entre une action proposée, son exécution et la vérification humaine.",
  },

  ledger: {
    legend: 'Choisir un exemple',
    scenarios: [
      {
        tab: 'Commandes',
        title: 'Jeudi 06.08 · paniers du jour',
        meta: '38 paniers',
        gain: 'Gain estimé : 4 h 20 par semaine',
        rows: [
          {
            state: 'prepared',
            time: '07:12',
            label: 'Préparé',
            text: '38 paniers composés à partir des récoltes du jour, 2 substitutions proposées (fenouil → blettes).',
          },
          {
            state: 'observed',
            time: '07:14',
            label: 'Observé',
            text: "38 bons imprimés, 4 e-mails clients envoyés, 1 échec de livraison d'e-mail signalé.",
          },
          {
            state: 'verified',
            time: '08:03',
            label: 'Vérifié',
            text: 'Contrôlé et signé — substitution refusée pour 1 client allergique, corrigée à la main.',
          },
        ],
      },
      {
        tab: 'Facturation',
        title: 'Vendredi 31.07 · clôture du mois',
        meta: '52 factures',
        gain: 'Gain estimé : 6 h par mois',
        rows: [
          {
            state: 'prepared',
            time: '06:40',
            label: 'Préparé',
            text: '52 factures préparées depuis les bons de livraison, 3 écarts de quantité signalés.',
          },
          {
            state: 'observed',
            time: '06:44',
            label: 'Observé',
            text: '49 factures envoyées, 3 mises en attente, 1 adresse e-mail invalide.',
          },
          {
            state: 'verified',
            time: '09:15',
            label: 'Vérifié',
            text: 'Contrôlé et signé — 2 écarts confirmés côté client, 1 corrigé avant envoi.',
          },
        ],
      },
      {
        tab: 'Relances',
        title: 'Lundi 04.08 · impayés',
        meta: '7 dossiers',
        gain: 'Gain estimé : 2 h par mois',
        rows: [
          {
            state: 'prepared',
            time: '08:05',
            label: 'Préparé',
            text: "7 relances rédigées, ton adapté à l'ancienneté du retard. Aucune envoyée.",
          },
          {
            state: 'observed',
            time: '08:31',
            label: 'Observé',
            text: '5 relances envoyées après votre validation, 2 écartées à votre demande.',
          },
          {
            state: 'verified',
            time: '08:34',
            label: 'Vérifié',
            text: 'Contrôlé et signé — 1 client en litige retiré de la liste avant envoi.',
          },
        ],
      },
    ],
  },

  proof: {
    prepared: {
      label: 'Préparé',
      short: "Ce que l'agent propose",
      text: "Avant toute action, l'agent écrit ce qu'il compte faire. Vous pouvez le lire, le refuser, le modifier.",
    },
    observed: {
      label: 'Observé',
      short: "Ce qui s'est réellement passé",
      text: "Chaque action exécutée est journalisée avec son horodatage et son résultat, y compris les échecs. Rien n'est effacé.",
    },
    verified: {
      label: 'Vérifié',
      short: 'Ce qu\'un humain a signé',
      text: 'Un livrable ne part chez vous qu\'après contrôle humain. Si je ne peux pas le vérifier, je ne le livre pas.',
    },
  },

  trust: [
    { value: '3', label: "métiers pratiqués de l'intérieur : plans, terre, code" },
    { value: 'CHF 0', label: 'le diagnostic et son compte rendu écrit, sans engagement' },
    { value: '48 h', label: 'délai de réponse, tenu même en pleine saison' },
    { value: '1', label: 'humain nommé qui signe chaque livrable' },
  ],

  intro: {
    eyebrow: "D'où je viens",
    title: 'Trois métiers, la même paperasse.',
    body: [
      "J'ai commencé par les plans. Diplôme d'assistant architecte, et le temps de voir de l'intérieur ce qui remplit vraiment la semaine d'un bureau : soumissions, métrés, devis, procès-verbaux de chantier, relances. Tout cela est facturé — et c'est précisément le problème. Ce sont des heures d'architecte, payées au tarif d'un architecte, pour un travail qui n'en demande pas.",
      "Puis la terre. Je suis maraîcher indépendant depuis {gardener}, sur un domaine vaudois cultivé en bio depuis {since}. J'y produis, j'y livre, j'y facture, et j'y affronte les mêmes imprévus que n'importe quelle petite structure suisse.",
      "Et le code en parallèle : back-end, intégrations, agents autonomes. Les premiers agents que j'ai mis en production tournent sur mes propres cultures. Si un automatisme casse, c'est ma récolte et mes clients qui trinquent. Ça change la façon de construire.",
      "Trois mondes sans rien en commun — sauf les heures passées à produire des documents au lieu de faire le métier. C'est exactement là que je travaille.",
    ],
    docsTitle: 'Les mêmes pièces, sous trois noms',
    docsNote: "Ce que j'automatise, ce ne sont pas des « processus ». Ce sont ces documents-là, un par un.",
    docs: [
      {
        trade: "Bureau d'architectes",
        items: [
          "Soumissions et comparatifs d'offres",
          'Métrés et devis',
          'Procès-verbaux de chantier',
          'Décomptes, situations et relances',
        ],
      },
      {
        trade: 'Fiduciaire, cabinet',
        items: [
          'Pièces entrantes à classer et à saisir',
          'Rapprochements bancaires',
          'Décomptes TVA',
          'Relances et préparation de bouclement',
        ],
      },
      {
        trade: 'Exploitation, commerce',
        items: [
          'Commandes reçues sur trois canaux',
          'Bons de livraison',
          'Traçabilité et contrôles',
          'Facturation et impayés',
        ],
      },
    ],
  },

  diagnostic: {
    eyebrow: 'Le point de départ',
    title: 'Le diagnostic est offert, et il produit quelque chose que vous gardez.',
    lede: "Quarante-cinq minutes d'entretien, puis un compte rendu écrit sous trois jours. Il est à vous, que l'on travaille ensemble ou non.",
    items: [
      {
        title: 'Ce que votre paperasse vous coûte',
        text: "Chaque tâche répétitive comptée en heures par an, puis convertie en francs à votre taux horaire. C'est votre point de comparaison, pas mon devis.",
      },
      {
        title: 'Ce qui est automatisable',
        text: 'La liste, classée par gain réel et par difficulté. Pas la plus spectaculaire : la plus rentable.',
      },
      {
        title: "Ce qui ne l'est pas, et pourquoi",
        text: "Un prestataire qui trouve tout automatisable n'est pas crédible. Certaines choses doivent rester entre vos mains, et je vous dis lesquelles.",
      },
      {
        title: 'Le premier chantier, chiffré',
        text: 'Un seul processus, sa durée, son forfait, et ce qui en est explicitement exclu.',
      },
    ],
    cta: 'Réserver 45 minutes',
    note: "Aucune obligation de suite. Si votre projet ne tient pas debout, je vous le dis là, gratuitement.",
  },

  engine: {
    eyebrow: 'E*NKI engine',
    title: 'Le moteur souverain, public et auditable, derrière chaque mandat.',
    lede: "E*NKI engine orchestre vos agents dans un périmètre écrit. Le code est public sur GitHub, sous licence GNU AGPL-3.0 : vous pouvez le lire, le faire auditer et le reprendre. Aucune boîte noire, aucun format captif.",
    repoCta: 'Voir le code sur GitHub',
    pageCta: 'Découvrir E*NKI engine',
    repoNote: 'Licence {license} · dépôt public · aucune inscription pour consulter',
    commercial: "Une licence commerciale est disponible pour toute exploitation en service fermé.",
    transparencyTitle: 'Transparence totale',
    transparencyLede: "Une garantie que l'on ne peut pas vérifier n'est pas une garantie. Le moteur est publié pour que vous, votre informaticien ou un auditeur puissiez le contrôler.",
    transparency: [
      {
        title: 'Code public, 100 % auditable',
        text: "Le dépôt GitHub contient le moteur, les garde-fous et la documentation. Rien n'est dissimulé derrière un binaire fermé.",
      },
      {
        title: 'Réversibilité réelle',
        text: "Configuration, journaux et code restent lisibles hors de l'outil. Vous pouvez reprendre l'instance, la confier à un autre prestataire ou revenir en arrière.",
      },
      {
        title: 'Pas de format captif',
        text: "Les notes, le périmètre et les traces sont des fichiers standard. Le jour où vous arrêtez, vous conservez ce qui vous appartient.",
      },
      {
        title: 'Licence GNU AGPL-3.0',
        text: "L'usage ouvert est couvert par l'AGPL-3.0. Une exploitation en service fermé ou commercial hors de ce cadre demande une licence commerciale dédiée.",
      },
    ],
    sovereigntyTitle: 'Souveraineté suisse et francophone',
    sovereigntyLede: "E*NKI engine est pensé pour les PME et les indépendants en Suisse et dans l'espace francophone, Europe et EEE, dans le cadre de la nLPD et du RGPD.",
    sovereignty: [
      {
        title: 'Résidence au choix',
        text: "Les données peuvent rester en Suisse, dans l'EEE, ou en local chez vous. Le transfert hors de ce cadre est refusé, sauf autorisation écrite.",
      },
      {
        title: 'Auto-hébergement Docker',
        text: "Chaque client peut déployer son instance en Docker, en mode single-tenant : un moteur, un dossier, aucun mélange avec un autre client.",
      },
      {
        title: 'Passerelle hybride',
        text: "Les données restent chez vous ; seuls les traitements convenus transitent par la passerelle. Le choix se fait au cadrage, pas après coup.",
      },
      {
        title: 'nLPD et RGPD',
        text: "Le moteur applique la validation humaine sur les décisions individuelles automatisées, conformément à l'art. 21 nLPD et à l'art. 22 RGPD.",
      },
    ],
    safeguardsTitle: 'Garde-fous et sécurité par design',
    safeguardsLede: "Les contrôles ne sont pas des consignes d'exploitation. Ils sont dans le moteur, avant toute exécution.",
    safeguards: [
      {
        title: 'Isolation multi-tenant stricte',
        text: "Chaque instance porte son identifiant dans la session, le journal, le registre d'outils et les relais. Un croisement de dossiers est une erreur, pas un avertissement.",
      },
      {
        title: 'Action Firewall',
        text: "Un pare-feu d'actions déterministe contrôle chaque appel d'outil avant exécution. Ce qui sort du périmètre est refusé, sans exception négociable par l'agent.",
      },
      {
        title: 'Validation humaine fail-closed',
        text: "Aucune action critique ne part sans validation explicite d'une personne nommée. En cas de doute, le moteur s'arrête : il ne suppose jamais un accord.",
      },
      {
        title: 'Protection contre l\'injection de prompt',
        text: "Le spotlighting sépare les instructions de confiance des contenus externes. Un document ou un e-mail ne peut pas se faire passer pour une consigne du moteur.",
      },
      {
        title: 'Journal d\'audit chaîné',
        text: "Le journal est append-only et vérifiable. Chaque ligne porte l'empreinte de la précédente ; une suppression ou une modification rompt la chaîne.",
      },
    ],
    guaranteesTitle: 'Les garanties, dans le code',
    guarantees: [
      {
        title: 'Rien ne part sans signature',
        code: 'proposition → périmètre → travail interne → signature → envoi',
        text: "Le moteur sépare ce qui se prépare de ce qui sort. Une automatisation ne peut pas produire d'envoi tant qu'un humain nommé n'a pas signé. Ce n'est pas une consigne qu'on peut oublier : c'est l'ordre des opérations.",
      },
      {
        title: 'Votre contrat prime sur l\'outil',
        code: 'périmètre effectif = votre périmètre ∩ celui de la brique',
        text: "Chaque brique déclare ce dont elle a besoin. Le moteur croise cette déclaration avec le périmètre que vous avez signé et ne retient que l'intersection. Une brique ne peut jamais s'accorder plus de droits que votre contrat.",
      },
      {
        title: 'Rien ne sort de votre dossier',
        code: 'un seul point de passage pour toute lecture et toute écriture',
        text: "Les remontées de répertoire, les chemins absolus et les liens symboliques sont refusés. Le journal et le bouton d'arrêt sont hors de portée des automatisations elles-mêmes.",
      },
      {
        title: 'Le journal est chaîné',
        code: "chaque ligne porte l'empreinte de la précédente",
        text: "Supprimer ou modifier une ligne rompt la chaîne, et la vérification le signale immédiatement. Les échecs y figurent au même titre que les succès : un journal sans échec est un journal truqué.",
      },
    ],
    onboardingTitle: 'Onboarding guidé, sans fichiers techniques',
    onboardingLede: "Dès le premier lancement, E*NKI engine embarque son propre persona d'accueil. Il se présente, puis vous guide en sept étapes pour configurer l'instance complète.",
    onboarding: [
      { title: 'Entreprise', text: "Nom, secteur, taille d'équipe et pays : le cadre de votre instance." },
      { title: 'Cas d\'usage', text: 'Les missions à automatiser, classées selon votre métier réel.' },
      { title: 'Autonomie et validation', text: 'Ce que l\'agent peut préparer seul, et ce qui exige votre accord.' },
      { title: 'Résidence et cadre légal', text: 'Suisse, EEE ou local, avec nLPD, RGPD, ou les deux.' },
      { title: 'Connecteurs', text: 'Les outils à relier, avec le moindre privilège pour chaque accès.' },
      { title: 'Persona sur mesure', text: 'Nom, ton, langue et limites de l\'agent qui travaillera pour vous.' },
      { title: 'Budget et arrêt', text: 'Plafonds d\'usage, personne signataire et contact du bouton d\'arrêt.' },
    ],
    standardsTitle: 'Standards ouverts',
    standardsLede: "E*NKI engine s'appuie sur les standards d'interopérabilité en vigueur fin 2026, pour que vos outils et vos prestataires puissent s'y brancher sans enfermement.",
    standards: [
      {
        title: 'MCP, manifeste épinglé',
        text: "Les outils sont déclarés par tenant. Le manifeste est épinglé par empreinte SHA-256 : un connecteur modifié ne passe pas inaperçu.",
      },
      {
        title: 'A2A v1.0.0',
        text: "Chaque instance publie une Agent Card conforme à A2A v1.0.0, pour que d'autres agents puissent la découvrir sans protocole maison.",
      },
      {
        title: 'Agent Skills',
        text: "Les briques métier suivent le format Agent Skills : découverte, puis activation, avec un chargement progressif.",
      },
    ],
    ownTitle: 'Ce que vous possédez',
    own: [
      'La configuration de votre instance : périmètre, sources de données, réglages',
      'Le journal complet de tout ce qui a été préparé, exécuté et validé',
      'Le code d\'E*NKI engine et des briques, sous licence GNU AGPL-3.0',
      'Aucun format propriétaire, aucune licence captive, aucune dépendance à moi',
    ],
    stackTitle: 'Ce qui tourne, et où',
    stackLede: "Je combine E*NKI engine, des agents IA et une base de connaissances que vos équipes peuvent reprendre.",
    stack: [
      {
        name: 'E*NKI engine',
        role: 'le moteur',
        text: "Le code que j'ai écrit : périmètre, Action Firewall, validation humaine, journal chaîné. Licence GNU AGPL-3.0, dépôt public, remis avec le mandat.",
      },
      {
        name: 'Hermes Agent — Nous Research',
        role: "la coordination des agents",
        text: "Hermes répartit le travail entre agents spécialisés, réutilise les procédures validées et reprend le suivi à l’échéance. Je développe les connexions à vos outils et choisis avec vous les modèles adaptés à chaque mission.",
      },
      {
        name: 'Obsidian',
        role: 'la mémoire de votre instance',
        text: "Vos notes et les conclusions de l'agent sont des fichiers texte sur votre disque, lisibles avec n'importe quel éditeur. Gratuit pour un usage professionnel. Le jour où vous arrêtez tout, vous gardez les fichiers.",
      },
    ],
    deployTitle: 'Deux modes, et ce qui sort dans chacun',
    deployLede: "On peut combiner les deux modes en séparant les tâches et les accès. Le choix du modèle et les données transmises sont définis pour chaque étape.",
    deploy: [
      {
        name: 'Tout en local',
        flow: "Traitement sur votre infrastructure",
        text: "Le modèle fonctionne sur votre matériel. Pour un fonctionnement entièrement local, nous vérifions aussi le stockage, les sauvegardes, les connexions des outils et les services auxiliaires. L'instance Docker single-tenant reste chez vous.",
      },
      {
        name: 'Mode hybride',
        flow: "Données chez vous, traitements convenus",
        text: "La passerelle hybride laisse les données dans votre périmètre. Le fournisseur du modèle ne reçoit que ce qui a été autorisé pour l'étape concernée.",
      },
    ],
    limitsTitle: "Ce que ça ne fait pas encore",
    limitsLede: "Un prestataire qui n'a que des forces n'est pas crédible. Voici l'état réel, aujourd'hui.",
    limits: [
      "Les briques lisent des fichiers, pas encore tous vos logiciels métier. Chaque connexion réelle est développée au cadrage, une par une.",
      "La signature porte un nom de personne, pas encore une clé cryptographique personnelle. Le journal est vérifiable ; l'identité du signataire repose sur votre organisation.",
      "Helvetic Vault installe et exploite E*NKI engine dans le cadre d'un mandat, avec un périmètre écrit. L'onboarding guidé évite d'éditer des fichiers techniques ; il ne remplace pas le cadrage.",
    ],
    why: "Pourquoi rendre tout ça public ? Parce qu'une garantie qu'on ne peut pas vérifier n'est pas une garantie. Si vous hésitez entre deux prestataires, demandez à voir le code de l'autre.",
  },

  services: {
    eyebrow: 'Accompagnements',
    title: "Quel accompagnement vous convient ?",
    lede: "Vous pouvez commencer par une tâche, relier plusieurs métiers ou construire un système sur mesure. Ces parcours servent de points de départ.",
    cta: 'Voir le parcours',
    deliverablesTitle: 'Ce que vous recevez',
    examplesTitle: 'Exemples concrets',
    allCta: 'Trouver mon parcours en 3 minutes',
  },

  pathways: {
    discovery: {
      name: 'Découverte',
      for: "Indépendants et petites équipes",
      promise: "Déléguer une première mission à l’IA.",
      lede: "On identifie un résultat utile, les outils à relier et les décisions que vous souhaitez garder.",
      fears: [
        {
          q: 'Est-ce que je vais perdre le contrôle de mon entreprise ?',
          a: "Non. L'agent n'a le droit de rien décider. Il prépare, il exécute ce que vous avez autorisé, et il s'arrête dès qu'il sort du cadre. Les mots de passe et les accès restent à vous.",
        },
        {
          q: 'Est-ce que ça va remplacer mes employés ?',
          a: "Vous choisissez ce que vous déléguez. Les agents peuvent prendre en charge une mission complète, et vos collaborateurs gardent la main sur les décisions et les exceptions que vous leur réservez.",
        },
        {
          q: 'Je n\'y comprends rien à l\'informatique.',
          a: "C'est la situation normale de la majorité de mes clients. Vous n'avez rien à apprendre : vous recevez le résultat par e-mail ou dans l'outil que vous utilisez déjà. Tout ce qui est technique reste de mon côté.",
        },
        {
          q: 'Combien ça va me coûter, vraiment ?',
          a: "Le diagnostic est offert. Ensuite, un chantier est un forfait annoncé à l'avance, pas un compteur qui tourne. Si je me trompe dans mon estimation, c'est mon problème, pas votre facture.",
        },
      ],
      deliverables: [
        "Un objectif et des indicateurs définis avec vous",
        "Une première mission automatisée de bout en bout",
        'Une page de mode d\'emploi en français simple, sans jargon',
        'Un bouton d\'arrêt : vous coupez tout, seul, en une action',
      ],
      examples: [
        "Repérer les prospects pertinents et préparer une prise de contact adaptée",
        "Décliner un visuel validé dans les formats de votre campagne",
        "Rassembler les informations utiles avant chaque rendez-vous",
        "Transformer les décisions d’une réunion en tâches et suivre les échéances",
      ],
    },
    operations: {
      name: 'Opérations',
      for: "Création · vente · terrain · gestion · service client",
      promise: "Relier vos équipes et vos outils, de la demande au résultat.",
      lede: "Vous avez déjà des outils et des habitudes. L'enjeu n'est pas de tout remplacer, c'est de brancher l'automatisation entre les outils existants sans interrompre l'activité.",
      fears: [
        {
          q: 'Et mes données clients ?',
          a: "Traitement conforme à la nLPD suisse et au RGPD. Hébergement en Suisse ou dans l'UE selon votre exigence, minimisation des données, contrat de sous-traitance signé, registre des traitements fourni. Les données sensibles ne sortent pas du périmètre convenu.",
        },
        {
          q: 'Est-ce que ça va interrompre mon activité ?',
          a: "La mise en service se fait en parallèle de votre processus actuel : pendant deux à quatre semaines, l'ancien et le nouveau tournent ensemble et on compare les résultats. On ne bascule que quand les chiffres concordent.",
        },
        {
          q: 'Est-ce que je deviens dépendant de vous ?',
          a: "Le code, les configurations et la documentation vous appartiennent et vous sont remis. Pas de format propriétaire, pas de licence captive. Vous pouvez reprendre le mandat en interne ou le confier à quelqu'un d'autre à tout moment.",
        },
        {
          q: 'Et si l\'agent se trompe devant un client ?',
          a: "Rien de client-facing ne part sans validation, sauf si vous le décidez explicitement après une période d'observation. Par défaut, l'agent rédige et un humain envoie.",
        },
      ],
      deliverables: [
        "Automatisation de 2 à 4 processus choisis avec vos équipes",
        "Connexion à vos logiciels existants",
        'Registre des traitements et documentation de conformité nLPD / RGPD',
        'Tableau de bord mensuel préparé / observé / vérifié',
      ],
      examples: [
        "Vente · qualifier les prospects, préparer les offres et suivre les réponses",
        "Communication · du brief à la production des images et vidéos, avec validation avant diffusion",
        "Chantiers · recalculer le planning après un retard de livraison et prévenir les équipes concernées",
        "Veille · croiser les sources et attribuer les actions à mener",
        "Service client · retrouver le contexte, préparer la réponse et suivre la résolution",
      ],
    },
    web3: {
      name: 'Agentique & Web3',
      for: 'Startup blockchain · DAO · protocole · Crypto Valley',
      promise: 'Des agents autonomes que vous pouvez auditer, et un cadre réglementaire tenable.',
      lede: "Vous n'avez pas besoin qu'on vous explique ce qu'est un agent. Vous avez besoin que quelqu'un le rende vérifiable, surveillé et défendable devant un régulateur ou un investisseur.",
      fears: [
        {
          q: 'Comment on tient la compliance suisse ?',
          a: "Cartographie des obligations applicables (FINMA, LBA, LPD révisée), documentation des décisions automatisées et piste d'audit exploitable. Je ne suis pas votre avocat : je produis les éléments techniques dont votre conseil juridique a besoin, sous une forme utilisable.",
        },
        {
          q: 'Et la sécurité des smart contracts ?',
          a: 'Revue de code, surveillance des invariants en production et alertes sur comportement anormal. Participation active aux plateformes de contests publics — les rapports sont fournis en référence sur demande.',
        },
        {
          q: 'Notre réputation supporte mal un incident.',
          a: "C'est exactement l'argument pour la traçabilité : quand un incident arrive, la différence entre une crise et un incident maîtrisé, c'est la capacité à montrer une chronologie horodatée de ce qui a été proposé, exécuté et validé.",
        },
        {
          q: 'Vous poussez un token ou un protocole maison ?',
          a: "Non. Aucune intégration de token, aucun wallet à connecter, aucun placement. Vous payez une prestation en francs suisses, avec une facture.",
        },
      ],
      deliverables: [
        'Agents autonomes sous mandat : périmètre, limites de dépense, arrêt d\'urgence',
        'Revue de sécurité et surveillance d\'invariants en production',
        'Piste d\'audit horodatée exploitable en revue réglementaire',
        'Rails de paiement machine-to-machine (x402, standards d\'identité agentique) quand le cas d\'usage le justifie',
      ],
      examples: [
        'Surveillance continue d\'un protocole avec escalade humaine sur seuil',
        'Agent de veille réglementaire et de préparation de rapports',
        'Automatisation d\'opérations de trésorerie sous double validation',
        'Documentation technique de conformité pour due diligence',
      ],
    },
    enterprise: {
      name: 'Entreprise',
      for: "Plusieurs équipes, sites ou systèmes",
      promise: "Déployer ce qui fonctionne à l’échelle de l’entreprise.",
      lede: "On mesure les résultats sur un premier service. Chaque équipe peut ensuite reprendre le processus avec ses propres outils, accès et règles de validation.",
      fears: [
        {
          q: 'Notre système historique ne s\'intègre à rien.',
          a: "Audit préalable avant tout engagement. Quand l'API n'existe pas, on passe par des fichiers, des exports planifiés ou une couche intermédiaire. On ne touche pas au cœur du système historique.",
        },
        {
          q: 'Le ROI est flou.',
          a: "On mesure avant : volume, temps passé, taux d'erreur du processus actuel. On mesure après, sur les mêmes indicateurs. Le premier chantier est délibérément petit pour que le chiffre soit défendable devant votre direction.",
        },
        {
          q: 'Qui est responsable si ça dérape ?',
          a: "Un cadre de gouvernance écrit : périmètre d'action de l'agent, seuils d'escalade, journal consultable, et un validateur humain nommé de chaque côté. Les changements majeurs passent par une validation explicite avant déploiement.",
        },
        {
          q: 'Notre service informatique va-t-il perdre la main ?',
          a: "L'inverse : votre équipe reçoit le code, la documentation et l'accès aux journaux. L'objectif du mandat est qu'elle puisse le reprendre.",
        },
      ],
      deliverables: [
        'Audit préalable : processus, volumes, systèmes, risques',
        'Phasage en chantiers courts, chacun avec son indicateur de réussite',
        'Cadre de gouvernance écrit (périmètre, seuils, escalade, journal)',
        'Transfert de compétences vers votre équipe interne',
      ],
      examples: [
        'Rapprochement automatique entre commandes, livraisons et facturation',
        'Extraction et structuration de documents entrants (PDF, e-mails, formulaires)',
        'Tableau de bord consolidé multi-services',
        'Préparation de reporting réglementaire ou qualité',
      ],
    },
  },

  method: {
    eyebrow: 'Notre méthode',
    title: "Vous pouvez vérifier chaque étape.",
    lede: "Nous définissons le résultat attendu et la façon de le mesurer. Vous voyez ce que l’agent prépare, ce qu’il fait et ce qui nécessite une validation.",
    stepsTitle: 'Le déroulé, du premier appel à la mise en service',
    steps: [
      {
        title: 'Diagnostic',
        duration: '45 min · offert',
        text: "On définit le résultat recherché et les contraintes. Je vous remets un bilan écrit sous trois jours, même si vous ne poursuivez pas.",
      },
      {
        title: 'Cadrage',
        duration: '1 semaine',
        text: "Nous choisissons une première mission et les indicateurs utiles, comme les rendez-vous obtenus, les créations validées ou les délais tenus. Les autorisations sont écrites avant le développement.",
      },
      {
        title: 'Construction',
        duration: '2 à 4 semaines',
        text: "L'automatisation est construite et tourne en parallèle de votre processus actuel. Vous recevez les journaux dès le premier jour, y compris les erreurs.",
      },
      {
        title: 'Bascule',
        duration: 'quand les chiffres concordent',
        text: "On ne bascule que si les résultats de l'agent et ceux de l'humain concordent sur une période convenue. Sinon on corrige, ou on renonce.",
      },
      {
        title: 'Exploitation',
        duration: 'mandat mensuel, optionnel',
        text: "Surveillance, ajustements et rapport mensuel. Résiliable avec 30 jours de préavis, sans pénalité, avec remise complète du code et de la documentation.",
      },
    ],
    guaranteeTitle: 'Les quatre garanties, écrites au contrat',
    guarantees: [
      {
        title: 'Un humain signe',
        text: "Aucun livrable ne part sans qu'une personne nommée l'ait relu et validé. Cette personne, c'est moi.",
      },
      {
        title: 'Journal intégral',
        text: "Les échecs sont journalisés comme les succès. Un journal qui ne contient que des réussites est un journal truqué.",
      },
      {
        title: 'Arrêt immédiat',
        text: 'Vous pouvez couper l\'agent en une action, sans passer par moi, à tout moment.',
      },
      {
        title: 'Réversibilité',
        text: 'Code, configuration et documentation vous appartiennent. Vous pouvez repartir avec, ou revenir en arrière.',
      },
    ],
    ledgerTitle: "Comment lire un journal d’activité ?",
  },

  responsibilities: {
    eyebrow: 'Le partage des rôles',
    title: 'Ce qui reste de votre côté.',
    lede: "Une automatisation honnête dit aussi ce qu'elle ne prend pas en charge. Ces quatre points restent chez vous, et c'est volontaire.",
    items: [
      {
        title: 'Vos sauvegardes',
        text: "Je travaille sur vos systèmes, je ne les remplace pas. Vos sauvegardes restent votre filet de sécurité, et je vérifie qu'elles existent avant de commencer.",
      },
      {
        title: 'Les accès',
        text: 'Les identifiants et les droits restent à vous. Vous me donnez ce qui est nécessaire, vous le reprenez quand vous le décidez.',
      },
      {
        title: 'La décision de bascule',
        text: "Je vous montre les chiffres du fonctionnement en parallèle. C'est vous qui décidez de basculer, ou de renoncer.",
      },
      {
        title: 'Un validateur nommé',
        text: "Une personne chez vous suit le dossier et peut dire non. Sans elle, un projet d'automatisation dérive, quelle que soit sa qualité technique.",
      },
    ],
  },

  dasa: {
    eyebrow: 'Le cadre de diagnostic',
    title: 'Avant d\'automatiser, on nomme le vrai problème.',
    lede: 'Ce cadre ne remplace pas la méthode — il la précise. Il vient du podcast Koerner Office (Ryan Schuetter, août 2026) et il dit ce que notre diagnostic gratuit cherche déjà à faire.',
    letters: [
      {
        letter: 'D',
        title: 'Diagnoser',
        text: 'Identifier le vrai problème, pas le symptôme. Une tâche répétitive n\'est pas un problème : le problème est souvent ce qu\'elle casse ailleurs, ou ce qu\'elle empêche de voir.',
      },
      {
        letter: 'A',
        title: 'Articuler',
        text: 'Mettre le problème en mots clairs pour la personne qui le vit. Ce qui arrive ici, c\'est le moment où le client recommence à parler avec sa propre voix — pas avec le vocabulaire de l\'outil qu\'il a installé.',
      },
      {
        letter: 'S',
        title: 'Systématiser',
        text: 'Transformer une décision ad hoc en procédure récurrente, avant d\'automatiser. Si tu automates le chaos, tu scales le chaos. Le système vient avant l\'IA — pas après.',
      },
      {
        letter: 'A',
        title: 'Automatiser / IA',
        text: 'Implémenter l\'outil sur un système propre. Ici on arrive enfin à l\'IA, aux scripts, aux connecteurs. Mais seulement si les trois lettres avant ont été faites — sinon on reconstruit.',
      },
    ],
    note: 'Le diagnostic gratuit (45 min) est le premier pas de ce cadre. On fait D et A ensemble, en visio ou sur place, avant de décider si S et le dernier A valent la peine pour vous.',
  },

  pricing: {
    eyebrow: 'Tarifs',
    title: 'Des forfaits annoncés à l\'avance. Pas d\'abonnement logiciel caché.',
    lede: "Je vends de la prestation, pas des licences. Vous ne payez pas un logiciel de plus : vous payez un processus qui tourne, et il vous appartient.",
    unit: 'CHF',
    tiers: [
      {
        name: 'Diagnostic',
        price: 'Offert',
        meta: '45 minutes · visio ou sur place',
        text: "Un état des lieux de vos tâches répétitives, chiffré en heures par mois, avec la liste de ce qui est automatisable et de ce qui ne l'est pas.",
        includes: [
          'Entretien de 45 minutes',
          'Compte rendu écrit sous 3 jours',
          'Estimation de temps et de coût',
          'Aucune obligation de suite',
        ],
        cta: 'Réserver le diagnostic',
        featured: false,
      },
      {
        name: 'Chantier',
        price: '{min} – {max}',
        meta: 'forfait · 2 à 4 semaines',
        text: "Un processus automatisé de bout en bout, mis en service et documenté. Le prix dépend du nombre de systèmes à connecter, pas du temps que j'y passe.",
        includes: [
          'Cadrage écrit avant démarrage',
          'Construction et mise en service',
          'Période de fonctionnement en parallèle',
          'Documentation et remise du code',
          '30 jours de correction incluse',
        ],
        cta: 'Discuter d\'un chantier',
        featured: true,
      },
      {
        name: 'Mandat',
        price: 'dès {retainer}',
        meta: 'par mois · résiliable à 30 jours',
        text: "Exploitation et surveillance de ce qui tourne, ajustements au fil de l'eau, rapport mensuel préparé / observé / vérifié.",
        includes: [
          'Surveillance et alertes',
          'Ajustements inclus dans un volume convenu',
          'Rapport mensuel signé',
          'Priorité sur les incidents',
          'Résiliation à 30 jours, sans pénalité',
        ],
        cta: 'Parler d\'un mandat',
        featured: false,
      },
      {
        name: 'Audit & conformité',
        price: 'Sur devis',
        meta: 'web3 · entreprise · secteurs réglementés',
        text: 'Revue de sécurité, surveillance en production, documentation exploitable en revue réglementaire ou en due diligence.',
        includes: [
          'Revue de code et de périmètre',
          'Surveillance d\'invariants',
          'Piste d\'audit horodatée',
          'Documentation pour conseil juridique',
        ],
        cta: 'Demander un devis',
        featured: false,
      },
    ],
    scaleTitle: 'Comment le forfait est calculé',
    scaleLede: "Le prix dépend de ce qu'il y a à connecter, pas des heures que j'y passe. Vous pouvez situer votre cas avant même de m'appeler.",
    scaleHead: { level: 'Cas', condition: 'Ce qui le caractérise', price: 'Forfait' },
    scale: [
      { level: 'Simple', condition: 'Une source, une destination, données déjà en ordre', price: '{simple}' },
      { level: 'Standard', condition: 'Deux systèmes à connecter, données déjà en ordre', price: '{standard}' },
      {
        level: 'Complexe',
        condition: "Deux systèmes, plus de l'extraction depuis des documents libres (PDF, e-mails, photos)",
        price: '{complex}',
      },
      {
        level: 'Au-delà',
        condition: "Trois systèmes ou plus, ou données à remettre en ordre d'abord",
        price: 'Deux chantiers',
      },
    ],
    rulesTitle: 'Trois règles qui vous protègent autant que moi',
    rules: [
      {
        title: 'Un chantier, un processus',
        text: "Le périmètre tient en une phrase, sans « et ». « Les commandes arrivent dans une liste unique chaque matin » est un chantier. Y ajouter les bons de livraison et les factures en fait trois. C'est ce découpage qui permet d'annoncer un prix ferme.",
      },
      {
        title: 'Acompte de {deposit} % au cadrage',
        text: "Le solde à la mise en service. Rien n'est facturé tant que le périmètre n'est pas écrit et signé.",
      },
      {
        title: 'Plafond de dépassement à {cap} %',
        text: "Si je me suis trompé de plus de moitié dans mon estimation, j'arrête : je livre ce qui fonctionne, je documente le reste et je vous rembourse au prorata. Vous ne financez pas mes erreurs d'appréciation.",
      },
    ],
    notesTitle: 'Ce qui est toujours vrai',
    notes: [
      'Montants en francs suisses, hors TVA le cas échéant.',
      "Le forfait est annoncé avant le démarrage et ne bouge pas tant que le périmètre ne bouge pas. Toute demande ajoutée en cours de route fait l'objet d'un avenant chiffré, jamais d'une facture surprise.",
      'Aucun frais de licence, aucun abonnement logiciel imposé de mon côté.',
      'Les coûts tiers éventuels (hébergement, API) sont listés séparément et facturés à prix coûtant.',
      'Le code et les données vous appartiennent, dès le premier livrable.',
    ],
  },

  about: {
    eyebrow: 'À propos',
    title: "Trois métiers, un éditeur de code, et une règle : ne jamais livrer ce que je ne peux pas vérifier.",
    founderTitle: 'Qui vous répond',
    founderBody: [
      "Je suis diplômé assistant architecte. C'est là que j'ai vu de l'intérieur ce que représentent les soumissions, les métrés, les procès-verbaux et les relances dans la semaine d'un bureau. Ce travail est facturé, et il est facturé cher : ce sont des heures d'architecte consacrées à de la production de documents. C'est pour ça que je sais de quoi je parle en arrivant chez un bureau, un cabinet ou une fiduciaire.",
      "Je suis aussi maraîcher indépendant depuis {gardener}, sur un domaine vaudois cultivé en bio depuis {since}. J'y produis, j'y livre, j'y facture, et j'y affronte les mêmes imprévus que n'importe quelle petite structure suisse.",
      "Et je développe : back-end, intégrations, systèmes autonomes, sécurité on-chain. Autodidacte, en production, avec des utilisateurs réels — dont moi-même.",
      "Ces trois positions ne sont pas un argument marketing, c'est une méthode de travail. Je teste sur mes propres cultures avant de proposer quoi que ce soit à un client. Ce qui ne survit pas à une semaine de récolte ne sort pas d'ici.",
    ],
    agentTitle: 'E*NKI engine',
    agentBody: [
      "E*NKI engine est le moteur d'exécution que j'ai construit et que j'utilise pour les mandats. Il prépare, il exécute dans un périmètre défini, il journalise tout. Le code est public, sous licence GNU AGPL-3.0.",
      "Ce n'est pas votre interlocuteur. Helvetic Vault conduit un mandat, pas une licence captive. Un agent ne signe pas un livrable : je le signe.",
    ],
    governanceTitle: 'Gouvernance',
    governance: [
      {
        title: 'Périmètre écrit',
        text: "Ce que l'agent a le droit de faire est écrit avant le démarrage. Tout ce qui n'y figure pas déclenche une escalade vers un humain.",
      },
      {
        title: 'Validation des changements majeurs',
        text: "Les modifications structurelles passent par une validation humaine explicite. Les corrections mineures sont journalisées et rapportées.",
      },
      {
        title: 'Traçabilité intégrale',
        text: "Journal horodaté, échecs compris, consultable par vous à tout moment pendant la durée du mandat.",
      },
      {
        title: 'Pas de conflit d\'intérêt',
        text: "Je ne revends pas de licence, je ne touche pas de commission d'éditeur, je ne place aucun actif financier. Ma rémunération vient uniquement de la prestation.",
      },
    ],
    ethicsTitle: 'Ce que je ne fais pas',
    ethics: [
      'Automatiser une suppression de poste présentée comme un gain d\'efficacité.',
      'Livrer un système que je ne peux pas expliquer à son utilisateur final.',
      'Faire écrire par un agent un message qui prétend venir d\'un humain.',
      'Sortir des données personnelles du périmètre convenu, quelle que soit la raison technique.',
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: "Parlons de votre projet.",
    lede: "Décrivez votre idée librement ou laissez-vous guider par cinq questions.",
    directTitle: 'Ou directement',
    directText: 'Si vous savez déjà ce que vous voulez, écrivez-moi.',
    emailLabel: 'E-mail',
    phoneLabel: 'Téléphone',
    bookLabel: 'Réserver un créneau',
    availability: "Diagnostic offert toute l’année. Nous confirmons ensemble la date de démarrage avant tout engagement.",
    responsePrefix: 'Réponse sous',
  },

  qualifier: {
    title: 'Questionnaire de qualification',
    step: 'Question',
    of: 'sur',
    next: 'Suivant',
    back: 'Précédent',
    restart: 'Recommencer',
    resultEyebrow: 'Parcours recommandé',
    resultLead: 'D\'après vos réponses, voici le point de départ le plus adapté.',
    seePathway: 'Voir ce parcours en détail',
    continue: 'Continuer vers le formulaire',
    open: {
      legend: 'Deux questions, dans vos mots',
      optional: "Facultatif — mais c'est ce qui rend ma réponse utile plutôt que générique.",
      blockerLabel: "Qu'est-ce qui vous bloque aujourd'hui ?",
      blockerPlaceholder: "Pas le temps d'apprendre, peur de perdre le contrôle, budget flou, une mauvaise expérience…",
      triedLabel: "Qu'avez-vous déjà essayé ?",
      triedPlaceholder: 'Un logiciel abandonné, un prestataire, un tableur qui a grossi, rien du tout…',
    },
    questions: [
      {
        id: 'org',
        legend: 'Votre structure, aujourd\'hui',
        options: [
          { value: 'artisan', label: "Indépendant ou équipe de moins de 5 personnes" },
          { value: 'service', label: "Équipe de 5 à 19 personnes" },
          { value: 'web3', label: 'Startup blockchain, DAO ou protocole' },
          { value: 'sme', label: "Entreprise de 20 personnes ou plus" },
        ],
      },
      {
        id: 'goal',
        legend: "Quel résultat recherchez-vous en priorité ?",
        options: [
          { value: 'admin', label: 'Administratif : commandes, factures, saisie, paperasse' },
          { value: 'clients', label: 'Relation client : devis, relances, réservations, support' },
          { value: 'agent', label: "Automatisation Web3 et opérations sur blockchain" },
          { value: 'process', label: 'Processus internes entre plusieurs outils ou services' },
        ],
      },
      {
        id: 'level',
        legend: 'Votre expérience avec l\'IA',
        options: [
          { value: 'none', label: 'Aucune — je n\'ai jamais utilisé ce type d\'outil' },
          { value: 'some', label: 'J\'utilise quelques outils, sans rien avoir automatisé' },
          { value: 'building', label: 'Nous développons déjà en interne' },
        ],
      },
      {
        id: 'data',
        legend: 'Vos contraintes sur les données',
        options: [
          { value: 'standard', label: 'Rien de particulièrement sensible' },
          { value: 'sensitive', label: 'Données clients ou de santé — nLPD / RGPD à respecter strictement' },
          { value: 'regulated', label: 'Secteur réglementé — FINMA, LBA, ou équivalent' },
        ],
      },
      {
        id: 'horizon',
        legend: 'Votre échéance',
        options: [
          { value: 'now', label: 'C\'est urgent, dans le mois' },
          { value: 'quarter', label: 'Ce trimestre' },
          { value: 'explore', label: 'J\'explore, sans date' },
        ],
      },
    ],
  },

  form: {
    title: 'Écrivez-moi',
    lede: 'Vos réponses au questionnaire sont reprises automatiquement dans le message.',
    name: 'Nom',
    org: 'Entreprise ou exploitation',
    email: 'E-mail',
    phone: 'Téléphone (facultatif)',
    message: 'Votre situation en quelques lignes',
    messagePlaceholder: "Le résultat que vous visez, vos outils actuels, ce qui vous freine…",
    pathway: 'Parcours',
    consent:
      "J'accepte que ces informations soient utilisées pour me recontacter. Elles ne sont ni revendues, ni utilisées à d'autres fins.",
    humanNote: 'Je lis chaque réponse moi-même. Aucune réponse automatique, aucun agent qui répond à ma place.',
    submit: 'Envoyer le message',
    sending: 'Envoi en cours…',
    successTitle: 'Message envoyé',
    successText: 'Vous recevez une réponse sous {time}. Si rien n\'arrive, vérifiez vos indésirables puis écrivez directement à {email}.',
    errorTitle: 'L\'envoi a échoué',
    errorText: 'Le formulaire n\'a pas pu joindre le serveur. Écrivez directement à {email} — le message est conservé ci-dessous, vous pouvez le copier.',
    mailtoButton: "Ouvrir ma messagerie",
    mailtoReady: "Brouillon prêt à envoyer",
    mailtoNotice: "Validez l’envoi dans votre messagerie. Si elle ne s’ouvre pas, copiez votre texte et écrivez à {email}.",
    required: 'Champ obligatoire',
    invalidEmail: 'Adresse e-mail incomplète',
    consentRequired: 'Merci de cocher cette case pour pouvoir vous répondre.',
  },

  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Ce qu\'on me demande avant de signer.',
    items: [
      {
        q: 'Est-ce que je dois changer mes outils actuels ?',
        a: "Presque jamais. L'automatisation se branche entre vos outils existants. Remplacer un outil qui fonctionne est le meilleur moyen de bloquer un projet pendant six mois.",
      },
      {
        q: 'Combien de temps avant de voir un résultat concret ?',
        a: "Le diagnostic dure 45 minutes. Vous recevez le bilan écrit sous trois jours. Pour un premier essai en parallèle de votre activité, comptez généralement deux à quatre semaines selon les outils à connecter.",
      },
      {
        q: 'Que se passe-t-il si vous n\'êtes plus disponible ?',
        a: "Le code, la configuration et la documentation sont chez vous dès le premier livrable, dans des formats standard. Un autre développeur peut reprendre le dossier sans moi.",
      },
      {
        q: 'Puis-je lire le code d\'E*NKI engine ?',
        a: "Oui. E*NKI engine est public sur GitHub, sous licence GNU AGPL-3.0. Vous pouvez l'auditer, le faire auditer et le reprendre. Une licence commerciale est disponible pour une exploitation en service fermé.",
      },
      {
        q: 'Travaillez-vous en dehors de la Suisse romande ?',
        a: "Oui, à distance dans toute la Suisse et l'UE. Les déplacements sur site sont limités à la Suisse romande et à l'arc lémanique, sauf mandat le justifiant.",
      },
      {
        q: 'Utilisez-vous mes données pour entraîner des modèles ?',
        a: "Non. Vos données servent à exécuter votre mandat, rien d'autre. Les traitements, les hébergements et les éventuels sous-traitants sont listés dans un registre qui vous est remis.",
      },
      {
        q: 'Quelle est la plus petite structure que vous acceptez ?',
        a: "Une personne seule. Le premier client d'Helvetic Vault est une exploitation maraîchère : si le gain de temps est réel, la taille n'a pas d'importance.",
      },
      {
        q: 'Facturez-vous en crypto ?',
        a: "Non. Facture en francs suisses, paiement bancaire. Les technologies on-chain sont un domaine de compétence technique, pas un moyen de paiement imposé.",
      },
      {
        q: 'Et si mon projet n\'est pas faisable ?',
        a: "Je le dis au diagnostic, gratuitement. Un mandat lancé sur un périmètre bancal coûte plus cher aux deux parties qu'un refus honnête.",
      },
    ],
  },

  cta: {
    title: 'Le diagnostic est offert et il ne vous engage à rien.',
    text: "En 45 minutes, nous définissons le résultat recherché. Sous trois jours, vous recevez un bilan écrit des gains à vérifier et des coûts à prévoir.",
    primary: 'Prendre rendez-vous',
    secondary: 'Passer le questionnaire',
  },

  footer: {
    tagline: "Votre IA. Vos règles.",
    nav: 'Navigation',
    legalNav: 'Informations légales',
    contactNav: 'Contact',
    languageNav: 'Langue',
    rights: 'Tous droits réservés.',
    builtWith: 'Site statique, sans traceur publicitaire ni cookie de mesure.',
  },

  legal: {
    title: 'Mentions légales',
    updated: 'Dernière mise à jour',
    sections: [
      {
        h: 'Éditeur du site',
        p: "Le présent site est édité par {legalName}, {address}. Contact : {email}.",
      },
      {
        h: 'Inscription',
        p: "Numéro d'identification des entreprises (IDE) : {ide}. Numéro de TVA : {vat}. En l'absence de numéro affiché, l'inscription est en cours et l'information sera publiée dès attribution.",
      },
      {
        h: 'Hébergement',
        p: "Le site est hébergé sous forme de fichiers statiques. Le nom de l'hébergeur et son pays d'implantation sont communiqués sur simple demande à {email}.",
      },
      {
        h: 'Propriété intellectuelle',
        p: "Les textes, la structure et la charte graphique de ce site sont la propriété de l'éditeur. Toute reproduction intégrale sans autorisation écrite est interdite. Les livrables produits dans le cadre d'un mandat client appartiennent au client, conformément au contrat de prestation.",
      },
      {
        h: 'Nature des prestations',
        p: "Les prestations proposées relèvent du mandat au sens des articles 394 et suivants du Code des obligations : l'éditeur s'engage à exécuter les travaux convenus avec diligence, sans garantie d'un résultat déterminé. Le périmètre exact, les limites de responsabilité et la propriété des livrables sont fixés par le contrat signé avec le client, qui prévaut sur le contenu de ce site.",
      },
      {
        h: 'Responsabilité',
        p: "Les informations publiées ici sont fournies à titre indicatif et ne constituent ni un conseil juridique, ni un conseil financier, ni une garantie de résultat. L'éditeur décline toute responsabilité quant à l'usage qui en serait fait sans mandat formalisé.",
      },
      {
        h: 'Droit applicable',
        p: "Le présent site et les prestations qui en découlent sont soumis au droit suisse. Le for juridique est celui du siège de l'éditeur, sous réserve des dispositions impératives applicables aux consommateurs.",
      },
    ],
  },

  privacy: {
    title: 'Protection des données',
    updated: 'Dernière mise à jour',
    lede: "Ce document décrit ce qui est collecté par ce site, pourquoi, et ce que vous pouvez exiger. Il s'applique à la Loi fédérale suisse sur la protection des données (nLPD) et au Règlement général sur la protection des données (RGPD) lorsque celui-ci est applicable.",
    sections: [
      {
        h: 'Responsable du traitement',
        p: '{legalName}, {address}. Toute demande relative à vos données : {email}.',
      },
      {
        h: 'Ce que le site collecte',
        p: "Aucun cookie de mesure d’audience ni traceur publicitaire. La réservation, lorsqu’elle est active, utilise votre nom, votre e-mail, le besoin facultatif, la langue et le créneau pour gérer les rendez-vous et envoyer les notifications. Les prestataires concernés sont l’hébergeur et le transporteur de courriel. Les réservations sont supprimées au bout de 365 jours après le rendez-vous. Les traces techniques minimales sont conservées 90 jours. Ne partagez pas votre lien de gestion.",
      },
      {
        h: 'Données du formulaire',
        p: "Nom, entreprise, adresse e-mail, téléphone facultatif, réponses au questionnaire et contenu de votre message. Finalité unique : vous recontacter et préparer l'entretien. Base légale : votre consentement, retirable à tout moment.",
      },
      {
        h: 'Durée de conservation',
        p: 'Douze mois en l\'absence de suite donnée, puis suppression. En cas de mandat, la durée légale de conservation des documents commerciaux suisses s\'applique.',
      },
      {
        h: 'Transmission à des tiers',
        p: "Aucune revente, aucune cession à des fins publicitaires. Les prestataires techniques éventuellement utilisés pour la réception du formulaire ou l'hébergement agissent comme sous-traitants et sont listés sur demande.",
      },
      {
        h: 'Vos droits',
        p: "Accès, rectification, effacement, opposition et portabilité. Une demande envoyée à {email} reçoit une réponse dans les trente jours. Vous pouvez également saisir le Préposé fédéral à la protection des données et à la transparence (PFPDT), ou l'autorité de contrôle de votre pays de résidence dans l'UE.",
      },
      {
        h: 'Données traitées dans le cadre d\'un mandat',
        p: "Elles font l'objet d'un contrat de sous-traitance distinct, avec périmètre, localisation d'hébergement, durées et mesures de sécurité écrites. Ces données ne sont jamais utilisées pour entraîner des modèles.",
      },
    ],
  },

  notFound: {
    title: 'Page introuvable',
    text: "Cette adresse ne correspond à aucune page. Le contenu a peut-être été déplacé, ou le lien est incomplet.",
    cta: 'Retour à l\'accueil',
  },

  seo: {
    booking: {"title": "Rendez-vous · Diagnostic IA en Suisse", "description": "Planifier un premier échange de 45 minutes, déplacer un rendez-vous ou contacter Jean-Daniel."},
    academy: {title: "Académie IA · Créer un skill et programmer une routine", description: "Neuf exercices libres pour apprendre à utiliser un agent IA, créer, tester et installer une compétence dans Hermes et planifier sa journée."},
    home: {
      title: "Agents IA sur mesure pour entreprises suisses",
      description: "Votre IA. Vos règles. E*NKI engine, moteur public sous GNU AGPL-3.0, automatise votre activité en local, dans le cloud ou en mode hybride.",
    },
    services: {
      title: 'Nos accompagnements — quatre parcours',
      description:
        "Découverte, Opérations, Agentique & Web3, Entreprise : quatre parcours d'automatisation adaptés à votre taille et à votre secteur.",
    },
    method: {
      title: 'Notre méthode — préparé, observé, vérifié',
      description:
        "Notre standard de confiance : vous voyez ce que l'agent a proposé, ce qu'il a fait, et qui l'a validé. Journal intégral, arrêt immédiat, réversibilité.",
    },
    engine: {
      title: 'E*NKI engine — code public, GNU AGPL-3.0',
      description:
        "E*NKI engine est le moteur souverain d'Helvetic Vault : code public et auditable, résidence Suisse ou EEE, Action Firewall, validation humaine fail-closed et journal chaîné.",
    },
    pricing: {
      title: 'Tarifs — diagnostic offert, forfaits transparents',
      description:
        'Diagnostic offert, chantier au forfait, mandat mensuel résiliable à 30 jours. Aucun abonnement logiciel imposé, code et données vous appartenant.',
    },
    about: {
      title: 'À propos — maraîcher bio et développeur',
      description:
        "Un maraîcher bio du Canton de Vaud qui développe des agents IA sur E*NKI engine, testés sur sa propre exploitation avant d'être proposés à ses clients.",
    },
    contact: {
      title: "Contact — votre projet d’automatisation IA",
      description: "Décrivez votre projet librement ou en cinq questions. Premier entretien de 45 minutes offert, sans engagement.",
    },
    legal: { title: 'Mentions légales', description: 'Mentions légales du site Helvetic Vault.' },
    privacy: {
      title: 'Protection des données',
      description: 'Traitement des données personnelles conforme à la nLPD suisse et au RGPD.',
    },
  },
};

export default fr;
export type Dict = typeof fr;
