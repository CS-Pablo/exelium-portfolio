/* Contenu public du site. Identité et email confirmés par le titulaire. */
window.EXELIUM_SITE = {
  brand: 'EXELIUM CORP.',
  owner: 'EI SAURON CYRIL',
  email: 'csauron.exelium@gmail.com',
  home: {
    title: 'Deux savoir-faire,<br><em>un interlocuteur.</em>',
    lead: 'Prestations informatiques et bois de chauffage en Ille-et-Vilaine (35) : décrivez votre besoin, je reviens vers vous.',
    entries: [
      { key: 'informatique', audience: 'Pour les professionnels et indépendants', label: 'Informatique', text: 'Logiciels métier, automatisation et sites web adaptés à votre activité.', cta: 'Demander un devis' },
      { key: 'bois', audience: 'Pour chauffer votre maison', label: 'Bois de chauffage', text: 'Bois de chauffage selon disponibilité : quantité, format de bûches et commune à préciser.', cta: 'Commander du bois' }
    ]
  },
  about: { title: 'Qui suis-je', photo: null, text: null, zone: 'Ille-et-Vilaine (35)' },
  /* Engagements écrits : à remplir uniquement par le titulaire. Tant qu'un champ est vide,
     il n'apparaît pas ; si tous sont vides, la section entière est absente.
     responseDelay, proposalDelay : nombre entier de jours ouvrés ; proposalFree : true/false ;
     zones : [{ commune, mode }] (mode : ex. « retrait », « livraison », « sur place »). */
  commitments: {
    responseDelay: null,
    proposalDelay: null,
    proposalFree: null,
    availability: '',
    zones: [],
    ownership: '',
    backup: '',
    maintenanceScope: ''
  },
  sectors: {
    informatique: {
      label: 'Informatique', short: 'Le numérique', icon: 'code', file: 'informatique.html',
      tier: 'ready', cta: 'Demander un devis', price: null,
      steps: [
        { title: 'Vous décrivez votre besoin', text: 'Votre activité, les utilisateurs concernés et ce que vous souhaitez simplifier.', delay: null },
        { title: 'Je vous propose une solution chiffrée', text: 'Une proposition adaptée à votre demande, avant de démarrer.', delay: null },
        { title: 'On construit, vous validez à chaque étape', text: 'Le projet avance par étapes que vous validez.', delay: null }
      ],
      proofs: [], testimonials: [],
      fullName: 'Exelium Corp - Prestations Informatiques',
      seoTitle: 'Logiciels métier et sites web à Rennes | Exelium Corp',
      title: 'Le numérique,<br><em>à votre mesure.</em>',
      description: 'Des outils adaptés à votre métier, des automatismes pensés pour vos usages et des sites web qui donnent une place claire à votre activité.',
      meta: 'Logiciels métier sur mesure, création de sites web, robotique et automates à Rennes et en Ille-et-Vilaine (35). Décrivez votre besoin à Exelium Corp.',
      image: 'img/univers-informatique.jpg', imageAlt: 'Gros plan sur les composants d’une carte électronique',
      imageTitle: 'Vos idées prennent forme.', imageText: 'Logiciels · Automatisation · Web',
      eyebrow: 'Des solutions pensées pour votre activité',
      serviceTitle: 'Moins de contraintes.<br>Plus de possibilités.',
      serviceIntro: 'Partons de votre façon de travailler pour créer les outils dont vous avez besoin.',
      introText: 'Un tableur devenu trop complexe, une tâche répétitive, une idée d’application ou un site à moderniser : votre point de départ peut être très concret. J’en discute avec vous pour distinguer l’essentiel, les contraintes techniques et les évolutions à prévoir.',
      quote: 'Une idée de logiciel, un outil à améliorer ou une tâche à automatiser ?',
      contactHint: 'Expliquez votre activité, les utilisateurs concernés et ce que vous souhaitez simplifier.',
      scope: 'Projets numériques étudiés à distance',
      showcase: {
        eyebrow: 'Des outils qui partent du terrain',
        title: 'Votre métier donne<br>la direction.',
        text: 'Le bon point de départ, c’est votre manière de travailler. Je relie avec vous les usages quotidiens aux fonctionnalités utiles, puis je précise ce qui doit être développé ou adapté.',
        points: ['Comprendre vos méthodes et vos utilisateurs', 'Définir les fonctions et leurs priorités', 'Prévoir la prise en main et les évolutions'],
        photo: 'preparation-logiciel'
      },
      faq: [
        { question: 'Faut-il déjà disposer d’un cahier des charges ?', answer: 'Non. Vous pouvez commencer par décrire votre activité, une difficulté ou une idée. Des exemples de documents, des captures de votre outil actuel ou un parcours utilisateur aident ensuite à préciser le besoin.' },
        { question: 'Peut-on faire évoluer un outil déjà en place ?', answer: 'Oui, le besoin peut porter sur un logiciel ou un site existant. Les possibilités dépendent de son fonctionnement, de sa documentation et des accès disponibles ; le périmètre est précisé après examen.' },
        { question: 'Un site web peut-il accompagner une activité locale ?', answer: 'Un site vitrine peut présenter vos prestations, expliquer votre façon de travailler et proposer des moyens de contact. Les pages, les contenus et les fonctionnalités sont définis selon votre public et vos objectifs.' },
        { question: 'Comment présenter un projet de robotique ou d’automate ?', answer: 'Décrivez la tâche, l’environnement, le matériel existant et les contraintes de fonctionnement. Des photos, schémas ou documents techniques peuvent être transmis par email pour préparer l’étude du projet.' }
      ],
      useCases: [
        { title: 'Retrouver une information sans multiplier les fichiers', text: 'Une activité souhaite réunir ses dossiers, ses contacts et le suivi de ses demandes dans un outil adapté à son organisation.', photo: 'logiciel-metier' },
        { title: 'Étudier une tâche répétitive', text: 'Une opération manuelle revient dans le quotidien d’une entreprise : le projet consiste à examiner ce qui pourrait être automatisé et sous quelles conditions.', photo: 'robotique-industrielle' },
        { title: 'Rendre son offre plus lisible en ligne', text: 'Un professionnel veut présenter ses services sur un site clair, consultable sur mobile, avec un parcours simple pour prendre contact.', photo: 'site-vitrine' }
      ],
      services: [
        {
          id: 'logiciel', icon: 'layers', title: 'Logiciels métier sur mesure', category: 'Logiciels', photo: 'logiciel-metier',
          text: 'Gestion de dossiers, suivi d’activité, informations partagées : un logiciel pensé autour de vos méthodes, de vos utilisateurs et de vos priorités.',
          tags: ['Outils internes', 'Gestion', 'Applications'],
          detail: 'Votre activité a ses habitudes, ses documents et ses étapes de travail. Un logiciel métier peut réunir les informations utiles, structurer le suivi de vos dossiers ou donner à chacun une vue adaptée à son rôle. Je pars de vos usages réels pour définir les fonctions attendues.\n\nLe projet est ensuite précisé selon les appareils utilisés, les données à reprendre et les échanges nécessaires avec vos autres outils. Les priorités, les conditions de mise en place et les besoins de prise en main sont à convenir pour disposer d’un périmètre compréhensible avant le développement.',
          benefits: ['Informations réunies au même endroit', 'Parcours adaptés à vos méthodes', 'Priorités de développement identifiées'],
          includes: ['Analyse des usages et des utilisateurs', 'Définition des écrans et fonctionnalités', 'Reprise de données et connexions à étudier', 'Prise en main et évolutions à convenir'],
          audience: 'Indépendants, artisans, associations et entreprises dont les outils courants ne correspondent plus aux besoins.',
          exemple: 'Exemple de besoin : un artisan souhaite retrouver ses contacts, ses dossiers en cours et les étapes de ses interventions dans un même outil.',
          questions: ['Que souhaitez-vous gérer ou simplifier ?', 'Qui utilisera le logiciel, et sur quels appareils ?', 'Disposez-vous déjà d’un outil ou de données à reprendre ?']
        },
        {
          id: 'automatisation', icon: 'chip', title: 'Robotique & automates', category: 'Automatisation', photo: 'commande-industrielle',
          text: 'Étudier une tâche répétitive, relier un équipement ou concevoir un automatisme : des solutions définies selon votre matériel et son environnement.',
          tags: ['Automates', 'Robotique', 'Automatisation'],
          detail: 'Une tâche répétitive ou une interaction entre plusieurs équipements peut être le point de départ d’un projet d’automatisation. J’examine ce qui déclenche l’action, les informations nécessaires et le résultat attendu, en tenant compte du matériel et de l’environnement dans lequel il fonctionne.\n\nLa robotique et les automates demandent un périmètre technique précis : interfaces, commandes, capteurs éventuels et conditions d’utilisation sont à étudier. Le projet peut concerner un fonctionnement nouveau ou une évolution de l’existant. Les prérequis, les essais et les modalités d’intervention sont définis selon les contraintes propres à votre installation.',
          benefits: ['Tâches et enchaînements clarifiés', 'Prise en compte du matériel existant', 'Contraintes de fonctionnement identifiées'],
          includes: ['Analyse de la tâche à automatiser', 'Étude des échanges entre équipements', 'Définition de la commande et des fonctions', 'Conditions d’essai et de mise en place à convenir'],
          audience: 'Professionnels, ateliers et porteurs de projet ayant un besoin concret de robotique ou d’automatisation.',
          exemple: 'Exemple de besoin : un atelier souhaite étudier le déclenchement d’une action à partir d’une information fournie par un équipement existant.',
          questions: ['Quelle tâche ou quel processus souhaitez-vous automatiser ?', 'Quel matériel ou système est déjà en place ?', 'Quelles contraintes de fonctionnement faut-il prévoir ?']
        },
        {
          id: 'web', icon: 'globe', title: 'Sites web & vitrines', category: 'Web', photo: 'conception-web',
          text: 'Création ou refonte d’un site vitrine, de pages de services ou d’une application web pour présenter votre activité et guider vos visiteurs vers le contact.',
          tags: ['Site vitrine', 'Refonte', 'Application web'],
          detail: 'Un site doit permettre de comprendre ce que vous proposez et comment vous contacter. Je définis les pages, l’organisation des prestations et les contenus qui répondent aux questions de vos visiteurs. Le projet peut prendre la forme d’un site vitrine, d’une refonte ou d’une application web selon les fonctions souhaitées.\n\nL’identité visuelle, la consultation sur mobile et les moyens de contact font partie des sujets à préciser. Je fais aussi le point sur votre nom de domaine, vos textes et vos images pour distinguer les éléments disponibles de ceux à préparer avant la mise en ligne.',
          benefits: ['Offre plus facile à comprendre', 'Parcours de contact clairement défini', 'Présentation adaptée à votre activité'],
          includes: ['Structure des pages et des contenus', 'Présentation visuelle et consultation mobile', 'Fonctionnalités et moyens de contact', 'Domaine, hébergement et mise en ligne à convenir'],
          audience: 'Artisans, indépendants, associations et entreprises qui souhaitent créer ou faire évoluer leur présence en ligne.',
          exemple: 'Exemple de besoin : une entreprise propose plusieurs activités et souhaite les présenter distinctement avec une navigation claire vers chaque prestation.',
          questions: ['S’agit-il d’une création ou d’une refonte ?', 'Quel est l’objectif principal de votre site ?', 'Avez-vous déjà un nom de domaine, des textes ou des visuels ?']
        },
        {
          id: 'evolution', icon: 'sliders', title: 'Évolution & accompagnement', category: 'Accompagnement', photo: 'accompagnement',
          text: 'Adapter un logiciel, corriger une difficulté ou étudier la connexion de vos outils pour faire évoluer votre environnement numérique selon vos besoins.',
          tags: ['Évolutions', 'Intégrations', 'Maintenance'],
          detail: 'Un outil existant peut devenir difficile à utiliser lorsque votre activité évolue. J’échange avec vous sur les problèmes rencontrés, les fonctions manquantes et les manipulations qui prennent de la place dans votre quotidien. L’objectif est de repérer les changements utiles avant d’envisager une adaptation, une connexion ou une reprise plus large.\n\nLes possibilités sont examinées à partir de la solution actuelle, de sa documentation et des accès disponibles. Les corrections, les échanges de données, la maintenance et l’accompagnement peuvent être étudiés séparément. Le périmètre et les conditions de suivi sont définis selon les priorités retenues ensemble.',
          benefits: ['Difficultés concrètes identifiées', 'Évolutions classées par priorité', 'Continuité avec vos usages existants'],
          includes: ['Examen de la solution et des accès', 'Analyse des anomalies ou besoins nouveaux', 'Connexions et échanges de données à étudier', 'Modalités de maintenance à convenir'],
          audience: 'Utilisateurs professionnels d’un logiciel ou d’un site existant qui souhaitent l’adapter à leur activité.',
          exemple: 'Exemple de besoin : une structure utilise déjà un logiciel mais souhaite éviter une ressaisie entre cet outil et un autre service.',
          questions: ['Quel outil utilisez-vous aujourd’hui ?', 'Quelles difficultés rencontrez-vous ?', 'Quelles évolutions sont prioritaires ?']
        }
      ]
    },
    bois: {
      label: 'Bois de chauffage', short: 'Le chauffage', icon: 'flame', file: 'bois-de-chauffage.html', accent: 'wood',
      tier: 'ready', cta: 'Commander du bois', price: null,
      /* Lots réels uniquement : { species, length, unit, dryingStart (AAAA-MM-JJ), quantity,
         humidity: { value, date, method } ou null, availability }. Tableau vide : aucune section. */
      lots: [],
      steps: [
        { title: 'Vous indiquez quantité et commune', text: 'Quantité recherchée, format de bûches et commune de livraison ou de retrait.', delay: null },
        { title: 'Je confirme disponibilité et prix', text: 'Les essences, disponibilités et conditions sont confirmées lors de l’échange.', delay: null },
        { title: 'Retrait ou livraison convenus', text: 'Les modalités de remise sont fixées ensemble avant la suite.', delay: null }
      ],
      proofs: [], testimonials: [],
      fullName: 'Exelium Corp - Bois de chauffage',
      seoTitle: 'Bois de chauffage à Rennes et en Ille-et-Vilaine | Exelium Corp',
      title: 'Du bois pour<br><em>votre hiver.</em>',
      description: 'Bois de chauffage selon disponibilité : indiquez la quantité, le format de bûches et votre commune pour recevoir une proposition adaptée.',
      meta: 'Bois de chauffage à Rennes et en Ille-et-Vilaine (35), selon disponibilité. Indiquez la quantité, la longueur des bûches et votre commune : je confirme le prix.',
      image: 'img/photo-bois-empile-1200.webp', imageAlt: 'Rondins de bois empilés',
      imageTitle: 'Du bois, selon disponibilité.', imageText: 'Quantité · Format · Commune',
      eyebrow: 'Du bois adapté à votre équipement',
      serviceTitle: 'Votre bois de chauffage,<br>selon votre besoin.',
      serviceIntro: 'Quantité, format de bûches et modalités de remise ou de livraison : à préciser ensemble.',
      introText: 'Poêle, insert ou cheminée : le bon bois dépend de votre équipement et de la quantité souhaitée. Indiquez ces éléments et votre commune pour préparer une proposition.',
      quote: 'Du bois de chauffage à commander ? Indiquez la quantité et votre commune.',
      contactHint: 'Indiquez la quantité recherchée, le format de bûches et votre commune. Précisez si vous souhaitez un retrait ou une livraison.',
      scope: 'Interventions en Ille-et-Vilaine (35), conditions à préciser ensemble',
      showcase: {
        eyebrow: 'Du bois, selon vos besoins',
        title: 'Chaque équipement<br>a ses bûches.',
        text: 'Le format de bûches et la quantité dépendent de votre équipement de chauffage. Ces informations permettent de préparer une proposition correspondant à votre usage et aux disponibilités du moment.',
        points: ['Préciser la quantité et le format de bûches', 'Indiquer votre commune', 'Convenir du retrait ou de la livraison'],
        photo: 'bois-empile'
      },
      faq: [
        { question: 'Comment demander du bois de chauffage ?', answer: 'Précisez la quantité, le format de bûches recherché et votre commune. Les essences, disponibilités et modalités de remise ou de livraison sont à confirmer lors de l’échange.' }
      ],
      useCases: [
        { title: 'Préparer la saison de chauffage', text: 'Un foyer souhaite connaître les possibilités de fourniture de bois correspondant au format accepté par son poêle.', photo: 'bois-de-chauffage' }
      ],
      services: [
        {
          id: 'chauffage', icon: 'flame', title: 'Bois de chauffage', category: 'Arbres & bois', photo: 'bois-de-chauffage',
          text: 'Vente de bois de chauffage selon disponibilité : quantité, format de bûches, essences et modalités de remise ou de livraison à préciser ensemble.',
          tags: ['Chauffage', 'Quantités sur demande'],
          detail: 'Votre besoin en bois de chauffage se prépare selon votre équipement, le format de bûches recherché et la quantité souhaitée. Indiquez ces éléments ainsi que votre commune pour demander une proposition correspondant à votre usage et aux disponibilités du moment.\n\nLes essences, les caractéristiques du bois, les longueurs et les quantités proposées sont à confirmer lors de l’échange. Les modalités de remise ou de livraison, l’accès au lieu et les possibilités de déchargement sont également à convenir. Cette préparation permet de vérifier les éléments utiles avant toute décision, sans présumer du stock disponible.',
          benefits: ['Format recherché clairement précisé', 'Disponibilités vérifiées lors de la demande', 'Remise ou livraison préparée'],
          includes: ['Quantité et format de bûches recherchés', 'Essences et caractéristiques à confirmer', 'Disponibilités et proposition à convenir', 'Modalités de remise ou de livraison'],
          audience: 'Particuliers et professionnels recherchant du bois pour un équipement de chauffage adapté.',
          exemple: 'Exemple de besoin : un foyer souhaite connaître les possibilités de fourniture de bois correspondant au format accepté par son poêle.',
          questions: ['Quelle quantité recherchez-vous ?', 'Quel format de bûches convient à votre équipement ?', 'Dans quelle commune se situe votre besoin ?']
        }
      ]
    },
    'espaces-verts': {
      label: 'Espaces verts', short: 'Les extérieurs', icon: 'leaf', file: 'espaces-verts.html',
      tier: 'secondary', cta: 'Demander un devis', price: null,
      steps: [
        { title: 'Vous me parlez de votre projet.', text: 'Votre besoin, vos attentes, le lieu et les contraintes : quelques informations pour bien commencer.', delay: null },
        { title: 'J’en définis les contours.', text: 'Je précise avec vous les prestations, le périmètre et les conditions de réalisation.', delay: null },
        { title: 'Vous décidez sur une base concrète.', text: 'Une proposition adaptée à votre demande, pour convenir de la suite avant de démarrer.', delay: null }
      ],
      proofs: [], testimonials: [],
      fullName: 'Exelium Corp - Espaces Verts',
      seoTitle: 'Élagage et entretien de jardin à Rennes | Exelium Corp',
      title: 'Votre extérieur,<br><em>en pleine vie.</em>',
      description: 'Entretenir, aménager, valoriser. De vos arbres à votre potager, des interventions adaptées à votre terrain et à vos envies.',
      meta: 'Élagage, entretien de jardins, haies et pelouses, enlèvement et revalorisation du bois en Ille-et-Vilaine (35).',
      image: 'img/univers-espaces-verts.jpg', imageAlt: 'Outils de jardinage et terreau, avec une pelle verte',
      imageTitle: 'De l’attention, à chaque saison.', imageText: 'Entretien · Élagage · Aménagement',
      eyebrow: 'Des extérieurs qui vous ressemblent',
      serviceTitle: 'Prenons soin de<br>ce qui vous entoure.',
      serviceIntro: 'Une intervention ponctuelle ou un suivi dans le temps, selon les besoins de votre extérieur.',
      introText: 'Un extérieur demande des interventions différentes selon la saison, son état et l’usage que vous en faites. Arbres, pelouse, haies, bois ou potager : décrivez les espaces concernés pour préparer une demande adaptée à votre terrain.',
      quote: 'Un jardin à entretenir, du bois à valoriser ou un extérieur à repenser ?',
      contactHint: 'Interventions en Ille-et-Vilaine. Précisez la commune, la surface ou les quantités estimées, ainsi que l’accès au terrain.',
      scope: 'Interventions en Ille-et-Vilaine (35), conditions à préciser ensemble',
      showcase: {
        eyebrow: 'Du terrain à la demande',
        title: 'Chaque extérieur<br>a ses besoins.',
        text: 'Un jardin à suivre régulièrement ou un terrain à remettre en état ne se préparent pas de la même façon. La surface, les accès et le résultat souhaité permettent de définir les travaux utiles.',
        points: ['Repérer les espaces et les travaux concernés', 'Préciser la fréquence et les accès', 'Prévoir le devenir du bois et des déchets verts'],
        photo: 'elagage'
      },
      faq: [
        { question: 'Peut-on demander un entretien ponctuel ou régulier ?', answer: 'Les deux besoins peuvent être étudiés. Indiquez les espaces concernés, leur surface approximative et la fréquence souhaitée pour préciser les interventions et les conditions de suivi.' },
        { question: 'L’enlèvement du bois ou des déchets verts est-il compris ?', answer: 'L’enlèvement doit être précisé dans votre demande et dans le périmètre convenu. Le type de matière, le volume, son emplacement et les accès influencent les modalités à prévoir.' },
        { question: 'Quelles informations envoyer pour un premier échange ?', answer: 'La commune, des photos, une estimation de la surface ou des volumes et une description des accès sont utiles. Ces éléments permettent de préparer la discussion sans remplacer l’étude des conditions d’intervention.' }
      ],
      useCases: [
        { title: 'Retrouver un jardin facile à suivre', text: 'Un propriétaire souhaite faire le point sur une pelouse et des haies, puis définir les tâches à effectuer ponctuellement ou au fil des saisons.', photo: 'jardin-entretenu' },
        { title: 'Préparer le devenir du bois', text: 'Après des travaux sur des arbres, un particulier veut faire étudier l’enlèvement du bois présent sur son terrain et les possibilités de revalorisation.', photo: 'bois-empile' },
        { title: 'Redonner une place au potager', text: 'Un jardin dispose d’un espace cultivé à reprendre : le besoin porte sur sa préparation, son entretien et un éventuel suivi.', photo: 'potager' }
      ],
      services: [
        {
          id: 'elagage', icon: 'tree', title: 'Élagage', category: 'Arbres & bois', photo: 'taille-arbre',
          text: 'Des travaux sur vos arbres préparés selon leur emplacement, leur hauteur, les abords et les possibilités d’accès, avec enlèvement du bois à préciser.',
          tags: ['Arbres', 'Taille', 'Étude du terrain'],
          detail: 'Un arbre se situe toujours dans un environnement particulier : jardin, passage, bâtiment voisin ou zone plantée. Votre demande d’élagage est étudiée à partir des arbres concernés, de leur état apparent et du résultat recherché. Des photos et une estimation de la hauteur permettent de préparer le premier échange.\n\nLes conditions d’accès, l’espace disponible et les abords sont ensuite à préciser pour définir l’intervention. Le traitement des branches et du bois peut faire partie de la demande, mais ses modalités doivent être convenues. Le périmètre reste lié à la situation réelle du terrain et des arbres.',
          benefits: ['Demande adaptée à la situation des arbres', 'Accès et abords pris en compte', 'Devenir du bois anticipé'],
          includes: ['Repérage des arbres concernés', 'Définition des travaux souhaités', 'Conditions d’accès et d’intervention', 'Enlèvement du bois à convenir'],
          audience: 'Particuliers et professionnels ayant des arbres à entretenir sur un terrain dont les conditions doivent être étudiées.',
          exemple: 'Exemple de besoin : un propriétaire souhaite faire étudier une intervention sur des arbres proches d’un passage et prévoir le devenir des branches.',
          questions: ['Combien d’arbres sont concernés, et de quelle hauteur environ ?', 'Où sont-ils situés et comment peut-on y accéder ?', 'Souhaitez-vous aussi l’enlèvement du bois ?']
        },
        {
          id: 'bois', icon: 'log', title: 'Enlèvement & revalorisation', category: 'Arbres & bois', photo: 'transport-bois',
          text: 'Bois coupé, branches ou volumes à dégager : une demande d’enlèvement étudiée selon les quantités, l’accès et les possibilités de revalorisation.',
          tags: ['Enlèvement', 'Bois', 'Valorisation'],
          detail: 'Du bois peut rester sur un terrain après une taille, une coupe ou d’anciens travaux. J’examine la nature des éléments à enlever, leur état, leur emplacement et les quantités estimées. Cette description permet de distinguer les besoins de déplacement, de préparation et d’enlèvement.\n\nLes possibilités de revalorisation dépendent du bois et des conditions rencontrées ; elles sont à étudier lors de l’échange. Les accès au terrain, la présence d’autres matières et les modalités de chargement doivent également être précisés. Le périmètre retenu indique ce qui sera enlevé et les conditions d’intervention convenues.',
          benefits: ['Volumes et matières identifiés', 'Accès au terrain anticipés', 'Possibilités de valorisation examinées'],
          includes: ['Description du bois et des quantités', 'Repérage de l’emplacement et des accès', 'Préparation et enlèvement à définir', 'Étude des possibilités de revalorisation'],
          audience: 'Particuliers et professionnels souhaitant faire enlever du bois présent sur un terrain.',
          exemple: 'Exemple de besoin : des branches et du bois déjà coupé occupent une partie d’un jardin ; le propriétaire souhaite examiner leur enlèvement et leur valorisation.',
          questions: ['Quel type de bois souhaitez-vous faire enlever ?', 'Quel volume estimez-vous ?', 'Le bois est-il déjà coupé et accessible ?']
        },
        {
          id: 'entretien', icon: 'grass', title: 'Entretien & suivi', category: 'Entretien', photo: 'tonte',
          text: 'Tonte, taille de haies, débroussaillage et remise en état : des travaux ponctuels ou un suivi défini selon vos espaces et la fréquence souhaitée.',
          tags: ['Pelouses', 'Haies', 'Suivi'],
          detail: 'L’entretien d’un extérieur peut répondre à un besoin ponctuel ou s’inscrire dans un suivi au fil des saisons. Pelouse, haies, zones envahies par la végétation : je fais le point sur les espaces concernés, leur état actuel et les travaux que vous souhaitez confier.\n\nLa surface, l’accessibilité et la fréquence attendue permettent de préciser le périmètre. Tonte, taille, débroussaillage ou remise en état sont à organiser selon les besoins du terrain. Le ramassage et l’enlèvement des déchets verts doivent être explicités pour convenir d’une intervention qui correspond à votre demande.',
          benefits: ['Tâches d’entretien clairement définies', 'Fréquence adaptée au besoin exprimé', 'Déchets verts pris en compte dans le périmètre'],
          includes: ['Tonte et entretien des pelouses', 'Taille de haies à préciser', 'Débroussaillage et remise en état à étudier', 'Fréquence et enlèvement à convenir'],
          audience: 'Particuliers et professionnels souhaitant confier tout ou partie de l’entretien de leurs extérieurs.',
          exemple: 'Exemple de besoin : une personne souhaite faire entretenir sa pelouse et ses haies, puis définir les passages utiles selon la saison.',
          questions: ['Quels espaces faut-il entretenir et sur quelle surface ?', 'Souhaitez-vous une intervention ponctuelle ou régulière ?', 'Faut-il prévoir l’enlèvement des déchets verts ?']
        },
        {
          id: 'potager', icon: 'leaf', title: 'Jardins & potagers', category: 'Aménagement', photo: 'plantation',
          text: 'Préparer ou reprendre un espace cultivé, entretenir un jardin et définir un suivi selon la surface, l’état du sol et votre projet.',
          tags: ['Potager', 'Jardin', 'Entretien'],
          detail: 'Un potager ou un espace de jardin peut nécessiter une préparation initiale, une reprise après une période sans entretien ou des interventions régulières. J’échange avec vous sur l’usage souhaité, la surface disponible et l’état actuel de l’espace pour identifier les travaux à envisager.\n\nLe projet peut porter sur la préparation, le désherbage, l’entretien des zones cultivées ou un suivi à définir ensemble. Les accès, les éléments déjà présents et vos attentes donnent le cadre de la demande. Les fournitures éventuelles, les tâches retenues et les modalités de suivi sont précisées avant l’intervention.',
          benefits: ['Projet de jardin clarifié', 'Travaux adaptés à l’état de départ', 'Suivi organisé selon vos attentes'],
          includes: ['Repérage de l’espace et de son état', 'Préparation et reprise à définir', 'Entretien des zones cultivées', 'Fournitures et suivi à convenir'],
          audience: 'Particuliers et professionnels disposant d’un jardin ou d’un potager à préparer, reprendre ou entretenir.',
          exemple: 'Exemple de besoin : un espace de potager n’est plus entretenu et son propriétaire souhaite préparer sa reprise avant de définir un suivi.',
          questions: ['Quel est votre projet pour cet espace ?', 'Quelle est la surface concernée ?', 'Quel entretien ou suivi souhaitez-vous ?']
        }
      ]
    },
    construction: {
      label: 'Construction', short: 'Le bâti', icon: 'building', file: 'construction.html',
      tier: 'secondary', cta: 'Demander un devis', price: null,
      steps: [
        { title: 'Vous me parlez de votre projet.', text: 'Votre besoin, vos attentes, le lieu et les contraintes : quelques informations pour bien commencer.', delay: null },
        { title: 'J’en définis les contours.', text: 'Je précise avec vous les prestations, le périmètre et les conditions de réalisation.', delay: null },
        { title: 'Vous décidez sur une base concrète.', text: 'Une proposition adaptée à votre demande, pour convenir de la suite avant de démarrer.', delay: null }
      ],
      proofs: [], testimonials: [],
      fullName: 'Exelium Corp - Construction',
      seoTitle: 'Maçonnerie, petit et gros œuvre à Rennes | Exelium Corp',
      title: 'Vos projets,<br><em>pierre après pierre.</em>',
      description: 'Du petit au gros œuvre, donnons une base concrète à vos projets. Chaque intervention est étudiée et chiffrée selon votre besoin.',
      meta: 'Petit œuvre, gros œuvre et maçonneries en Ille-et-Vilaine (35). Présentez votre projet ; toutes les prestations de construction sont sur devis uniquement.',
      image: 'img/univers-construction.jpg', imageAlt: 'Maison contemporaine avec terrasse et jardin à la tombée du jour',
      imageTitle: 'Un projet bien défini, dès le départ.', imageText: 'Petit œuvre · Gros œuvre · Sur devis',
      eyebrow: 'Construire commence par bien se comprendre',
      serviceTitle: 'Du premier échange<br>au projet concret.',
      serviceIntro: 'Petit et gros œuvre, sur devis uniquement. Le périmètre et les conditions sont définis après étude de votre projet.',
      introText: 'Travaux ponctuels, projet portant sur le bâti ou maçonneries extérieures : décrivez ce que vous souhaitez réaliser et l’état de l’existant. Le lieu, les dimensions et les documents disponibles servent à préparer l’étude avant de définir une proposition.',
      quote: 'Des travaux en tête ? Commençons par en définir les contours.',
      contactHint: 'Indiquez le lieu, la nature des travaux et les dimensions. Mentionnez vos plans ou photos si vous en disposez.',
      scope: 'Toutes les prestations sont sur devis uniquement',
      showcase: {
        eyebrow: 'Bien définir avant de réaliser',
        title: 'Le projet prend forme<br>dans les détails.',
        text: 'Un chantier commence par des informations concrètes : l’existant, les dimensions, l’usage attendu et les contraintes du lieu. Ces éléments permettent de préciser les travaux à étudier et les conditions de leur réalisation.',
        points: ['Comprendre l’existant et votre objectif', 'Identifier les documents et prérequis', 'Définir le périmètre sur devis uniquement'],
        photo: 'plans-construction'
      },
      faq: [
        { question: 'Les prestations de construction sont-elles sur devis ?', answer: 'Oui. Toutes les prestations de construction sont sur devis uniquement. Le périmètre, les conditions et les éléments nécessaires à l’intervention sont précisés selon le projet.' },
        { question: 'Que faut-il fournir pour présenter un projet ?', answer: 'Indiquez le lieu, la nature des travaux, les dimensions approximatives et l’état de l’existant. Les photos, croquis, plans ou études déjà disponibles peuvent être transmis par email.' },
        { question: 'Peut-on demander plusieurs types de travaux ensemble ?', answer: 'Vous pouvez présenter l’ensemble de votre besoin. Les différents ouvrages et leurs liens sont ensuite examinés pour préciser le périmètre de la demande et les étapes à prévoir.' },
        { question: 'Le formulaire permet-il de démarrer directement un chantier ?', answer: 'Le formulaire transmet une demande de contact. L’étude du projet, les documents nécessaires et la définition du devis précèdent tout accord sur les travaux.' }
      ],
      useCases: [
        { title: 'Préciser des travaux sur l’existant', text: 'Un propriétaire a identifié des reprises ou des aménagements à réaliser et souhaite en définir le périmètre à partir de la situation actuelle.', photo: 'renovation' },
        { title: 'Présenter un projet portant sur le bâti', text: 'Un porteur de projet rassemble ses plans et ses informations sur le terrain pour discuter des travaux de gros œuvre envisagés.', photo: 'gros-oeuvre' },
        { title: 'Étudier un ouvrage extérieur', text: 'Un projet de maçonnerie doit s’intégrer à des extérieurs existants ; les dimensions, les accès et les usages restent à préciser.', photo: 'pavage' }
      ],
      services: [
        {
          id: 'petit-oeuvre', icon: 'ruler', title: 'Petit œuvre', category: 'Travaux', photo: 'travaux-finition',
          text: 'Travaux ponctuels, reprises et aménagements : une intervention définie selon l’existant, l’usage attendu et les contraintes du lieu, sur devis uniquement.',
          tags: ['Travaux', 'Aménagement', 'Sur devis'],
          detail: 'Un besoin de travaux peut partir d’un élément à reprendre, d’un espace à adapter ou d’un aménagement à créer. J’échange avec vous sur ce qui existe aujourd’hui, ce que vous souhaitez obtenir et les difficultés éventuelles du lieu pour préciser la nature de la demande.\n\nLes dimensions, les supports, les matériaux envisagés et les accès permettent ensuite de déterminer le périmètre à étudier. Les préparations nécessaires et l’organisation de l’intervention doivent être convenues. Chaque prestation de petit œuvre est sur devis uniquement, avec des travaux et des conditions définis avant tout engagement.',
          benefits: ['Besoin relié à l’état de l’existant', 'Travaux et préparations identifiés', 'Périmètre défini sur devis'],
          includes: ['Examen des travaux et de l’existant', 'Dimensions et matériaux à préciser', 'Préparations et accès à définir', 'Conditions d’intervention sur devis'],
          audience: 'Particuliers et professionnels ayant des travaux ponctuels ou un aménagement à faire étudier.',
          exemple: 'Exemple de besoin : un propriétaire souhaite faire reprendre un élément existant et définir les travaux adaptés à son nouvel usage.',
          questions: ['Quels travaux souhaitez-vous réaliser ?', 'Dans quel état se trouve l’existant ?', 'Quelles sont les dimensions et les contraintes d’accès ?']
        },
        {
          id: 'gros-oeuvre', icon: 'building', title: 'Gros œuvre', category: 'Structure', photo: 'structure-beton',
          text: 'Des projets portant sur le bâti examinés selon leur nature, le terrain, les plans disponibles et les prérequis techniques, sur devis uniquement.',
          tags: ['Construction', 'Étude du projet', 'Sur devis'],
          detail: 'Un projet de gros œuvre demande de comprendre l’ensemble de la situation avant de définir les travaux. La nature du bâtiment ou de l’ouvrage, le terrain, l’existant et l’objectif recherché donnent le cadre de l’échange. Les plans et études déjà disponibles sont utiles pour préciser votre demande.\n\nLa faisabilité, les prérequis techniques, les documents nécessaires et les étapes doivent être examinés selon le projet. Les accès et les conditions d’organisation du chantier font également partie des points à convenir. Toutes les prestations de gros œuvre sont sur devis uniquement, après définition du périmètre envisagé.',
          benefits: ['Projet replacé dans son contexte', 'Prérequis et documents repérés', 'Étapes et périmètre à convenir'],
          includes: ['Présentation du bâti et de l’objectif', 'Examen des plans et informations disponibles', 'Prérequis techniques et étapes à préciser', 'Définition des travaux sur devis'],
          audience: 'Particuliers et professionnels qui préparent un projet de construction ou des travaux portant sur le bâti.',
          exemple: 'Exemple de besoin : un porteur de projet dispose de plans et souhaite faire étudier le périmètre de gros œuvre correspondant à son projet.',
          questions: ['Quelle est la nature du projet et où se situe-t-il ?', 'Disposez-vous de plans ou d’études ?', 'Quelles sont les contraintes connues et les étapes déjà engagées ?']
        },
        {
          id: 'maconneries', icon: 'wall', title: 'Maçonneries & extérieurs', category: 'Extérieurs', photo: 'pose-briques',
          text: 'Création ou reprise d’ouvrages maçonnés et aménagements extérieurs, avec usage, dimensions et contraintes du terrain à définir sur devis uniquement.',
          tags: ['Maçonnerie', 'Extérieurs', 'Sur devis'],
          detail: 'Les travaux de maçonnerie extérieure peuvent accompagner un nouvel aménagement ou concerner la reprise d’un ouvrage existant. Votre besoin est étudié à partir de son emplacement, de son usage et de ses dimensions. Les éléments voisins et la manière dont vous utilisez cet espace aident à préciser le projet.\n\nL’état des supports, le terrain, les matériaux souhaités et les conditions d’accès sont à examiner avant de définir les travaux. Des photos, un croquis ou des plans peuvent préparer la discussion. La préparation, le périmètre de réalisation et les modalités d’intervention sont convenus sur devis uniquement.',
          benefits: ['Ouvrage pensé selon son usage', 'Existant et abords pris en compte', 'Conditions précisées avant les travaux'],
          includes: ['Définition de l’ouvrage ou de la reprise', 'Étude des dimensions et du terrain', 'Supports et matériaux à convenir', 'Préparation et réalisation sur devis'],
          audience: 'Particuliers et professionnels ayant un projet d’ouvrage maçonné ou d’aménagement extérieur.',
          exemple: 'Exemple de besoin : une entreprise souhaite faire étudier un ouvrage extérieur à intégrer à ses accès existants et préparer un devis à partir d’un croquis.',
          questions: ['Quel ouvrage souhaitez-vous créer ou reprendre ?', 'Quelles sont ses dimensions approximatives ?', 'Avez-vous des photos ou un croquis à partager par email ?']
        }
      ]
    }
  }
};
