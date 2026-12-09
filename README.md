# EXELIUM CORP. — site vitrine

Site statique consacré aux prestations publiques d’EXELIUM CORP., titulaire EI SAURON CYRIL, indépendant du Business OS qui reste local. La refonte est préparée sur la branche `refonte/trois-activites`.

## Trois activités

- **Exelium Corp - Prestations Informatiques** : logiciels métier, robotique et automates, sites web et accompagnement, dans un univers bleu.
- **Exelium Corp - Espaces Verts** : élagage, bois, entretien, jardins et maçonneries extérieures, dans un univers vert.
- **Exelium Corp - Construction** : petit et gros œuvre, sur devis uniquement, dans un univers blanc et doré.

La navigation relie les pages de chaque activité. Les anciennes adresses du site sont conservées sous forme de pages de redirection.

## Modifier et prévisualiser

Les textes, prestations, visuels et coordonnées sont centralisés dans [site-data.js](./site-data.js). Après modification, régénérer les pages avec Node.js :

```sh
node scripts/generate-pages.mjs
```

Le générateur se trouve dans [scripts/generate-pages.mjs](./scripts/generate-pages.mjs), avec les composants dans [scripts/components.mjs](./scripts/components.mjs). L’apparence est définie dans [styles.css](./styles.css) et [enhancements.css](./enhancements.css), les interactions dans [app.js](./app.js), les illustrations SVG originales dans [illustrations.mjs](./illustrations.mjs).

La seconde version ajoute des filtres de prestations, des descriptions détaillées, des bénéfices et des exemples de besoins, des FAQ et des illustrations animées. Le logo source conserve sa forme ; sa colorimétrie est adaptée par des filtres CSS. Les animations respectent le mouvement réduit du système et peuvent être mises en pause depuis le pied de page.

Pour une prévisualisation HTTP locale, depuis ce dossier, avec Node.js disponible :

```sh
node scripts/serve.mjs
```

Ouvrir ensuite `http://127.0.0.1:4173/`. Le serveur local n’est accessible que depuis cet ordinateur. Le site livré est directement utilisable sur GitHub Pages à la racine du dépôt : aucune installation de dépendances ni commande de build n’est nécessaire pour l’hébergement.

Vérifier les liens et ressources internes avec `node scripts/check-site.mjs`.

## Contact et éléments à confirmer

Le formulaire prépare un email avec un lien `mailto:`. Le visiteur doit relire puis envoyer le message depuis sa messagerie ; aucun envoi serveur n’est réalisé par ce formulaire. Une prévisualisation et une copie du texte sont proposées si la messagerie ne s’ouvre pas.

L’email `csauron.exelium@gmail.com`, le nom `EXELIUM CORP.`, le titulaire `EI SAURON CYRIL` et les trois intitulés d’activité sont confirmés par le titulaire. Le téléphone `+33 7 51 01 45 94` provient de l’ancienne page Contact et reste **à confirmer**. Avant publication, préciser la zone d’intervention, l’adresse et les identifiants administratifs applicables, puis compléter les informations d’hébergement dans [mentions-legales.html](./mentions-legales.html). Après modification des coordonnées, actualiser aussi cette page et la documentation.

## Illustrations

Le logo est repris du site existant. Les trois photographies suivantes sont enregistrées localement dans [img/](./img/) et utilisées comme **images d’illustration**, sans être présentées comme des réalisations d’Exelium :

- [Carte électronique — informatique](https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=85&fit=crop).
- [Outils de jardinage et terreau — espaces verts](https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&q=85&fit=crop).
- [Maison contemporaine — construction](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85&fit=crop).

Cette préparation reste locale : aucun dépôt externe n’a été publié par ce travail.

## Vérifications et déploiement

La troisième version ajoute les scènes métier interactives (bras robot et chantier), la correction du cadrage des images et un filtre doré qui préserve les tons métalliques du logo. Les scènes sont des illustrations conceptuelles, pas des réalisations ni des démonstrations de travaux exécutés.

Consulter [le relevé juridique](./docs/conformite.md) et [le relevé de sécurité](./docs/securite.md). Les protections de la prévisualisation HTTP ne prouvent pas la configuration du futur hébergement. Le dépôt GitHub a été vérifié avec Pages désactivé ; ne pas annoncer un hébergeur de production sans le confirmer.

Les données administratives vérifiées sont centralisées dans [legal-data.mjs](./legal-data.mjs), la page légale est générée par [scripts/legal-page.mjs](./scripts/legal-page.mjs). Une valeur inconnue reste explicitement à compléter ; aucun médiateur, régime de TVA, assurance ou qualification n'est inventé.
