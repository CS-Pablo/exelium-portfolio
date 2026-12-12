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

Le générateur se trouve dans [scripts/generate-pages.mjs](./scripts/generate-pages.mjs), avec les composants dans [scripts/components.mjs](./scripts/components.mjs). L’apparence est définie dans [styles.css](./styles.css), [enhancements.css](./enhancements.css) et [refresh2027.css](./refresh2027.css), les interactions dans [app.js](./app.js) et [scenes.js](./scenes.js), les illustrations SVG originales dans [illustrations.mjs](./illustrations.mjs).

La seconde version ajoute des filtres de prestations, des descriptions détaillées, des bénéfices et des exemples de besoins, des FAQ et des illustrations animées. Le logo source conserve sa forme ; sa colorimétrie est adaptée par des filtres CSS. Les animations respectent le mouvement réduit du système et peuvent être mises en pause depuis le pied de page.

Pour une prévisualisation HTTP locale, depuis ce dossier, avec Node.js disponible :

```sh
node scripts/serve.mjs
```

Ouvrir ensuite `http://127.0.0.1:4173/`. Le serveur local n’est accessible que depuis cet ordinateur. Le site livré est directement utilisable sur GitHub Pages à la racine du dépôt : aucune installation de dépendances ni commande de build n’est nécessaire pour l’hébergement.

Vérifier les liens, ressources et protections locales :

```sh
node scripts/check-site.mjs
node scripts/check-security.mjs
```

Les scripts utilisent uniquement Node.js et ses modules natifs : aucune installation npm n’est nécessaire. Pour reprendre le projet sur le MacBook, suivre [la note de reprise](./docs/reprise-mac.md).

## Contact et éléments à confirmer

Le formulaire prépare un email avec un lien `mailto:`. Le visiteur doit relire puis envoyer le message depuis sa messagerie ; aucun envoi serveur n’est réalisé par ce formulaire. Une prévisualisation et une copie du texte sont proposées si la messagerie ne s’ouvre pas.

L’email `csauron.exelium@gmail.com`, le nom `EXELIUM CORP.`, le titulaire `EI SAURON CYRIL` et les trois intitulés d’activité sont confirmés par le titulaire. L’adresse et les identifiants administratifs rapprochés des sources le 9 décembre 2026 figurent dans [legal-data.mjs](./legal-data.mjs). Le téléphone `+33 7 51 01 45 94` provient de l’ancienne page Contact et reste **à confirmer**. Avant publication, préciser la zone d’intervention et compléter les éléments ouverts du [relevé juridique](./docs/conformite.md), notamment l’hébergement et le médiateur. Après modification des données, régénérer les pages et actualiser la documentation.

## Illustrations

Le logo est repris du site existant. Les trois photographies suivantes sont enregistrées localement dans [img/](./img/) et utilisées comme **images d’illustration**, sans être présentées comme des réalisations d’Exelium :

- [Carte électronique — informatique](https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=85&fit=crop).
- [Outils de jardinage et terreau — espaces verts](https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&q=85&fit=crop).
- [Maison contemporaine — construction](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85&fit=crop).

La sauvegarde des sources sur la branche Git de refonte est distincte de la publication du site. Les dossiers de travail et archives générées restent exclus du suivi Git ; la copie de la configuration locale Netlify est conservée dans [docs/netlify/_headers](./docs/netlify/_headers). Sa présence ne prouve pas qu’un site Netlify a été déployé.

## Vérifications et déploiement

La troisième version ajoute les scènes métier interactives (bras robot et chantier), la correction du cadrage des images et un filtre doré qui préserve les tons métalliques du logo. Les scènes sont des illustrations conceptuelles, pas des réalisations ni des démonstrations de travaux exécutés.

Consulter [le relevé juridique](./docs/conformite.md) et [le relevé de sécurité](./docs/securite.md). Les protections de la prévisualisation HTTP ne prouvent pas la configuration du futur hébergement. Le dépôt GitHub a été vérifié avec Pages désactivé ; ne pas annoncer un hébergeur de production sans le confirmer.

Les données administratives vérifiées sont centralisées dans [legal-data.mjs](./legal-data.mjs), la page légale est générée par [scripts/legal-page.mjs](./scripts/legal-page.mjs). Une valeur inconnue reste explicitement à compléter ; aucun médiateur, régime de TVA, assurance ou qualification n'est inventé.
