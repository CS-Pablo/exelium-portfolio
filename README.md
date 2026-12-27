# EXELIUM CORP. — site vitrine

Site statique consacré aux prestations publiques d’EXELIUM CORP., titulaire EI SAURON CYRIL, indépendant du Business OS qui reste local. La refonte 2027 est préparée sur la branche `refonte/2027`.

## Pages et architecture

Le site présente deux offres prêtes et deux activités en retrait, sous une seule entreprise individuelle.

- `index.html` : accueil à deux entrées (informatique, bois de chauffage), formulaire `contact-accueil`.
- `informatique.html` et `bois-de-chauffage.html` : pages « offre prête » (héros, offre, tarif, étapes, preuves, FAQ, contact, barre d’actions collante mobile).
- `espaces-verts.html` et `construction.html` : pages « en retrait » (prestations, étapes, FAQ, contact, sans prix ni barre collante).
- `qui-suis-je.html` : présentation du titulaire ; `mentions-legales.html` et `demande-recue.html` : pages légale et de confirmation.
- Anciennes adresses conservées en redirection : `home.html`, `services.html`, `about.html`, `contact.html`, `web.html`, `development.html`, `security.html`, `consulting.html`.

Le générateur `scripts/generate-pages.mjs` s’appuie sur quatre gabarits dans `scripts/pages/` (`home.mjs`, `offer.mjs`, `secondary.mjs`, `about.mjs`), le gabarit commun `layout.mjs` et les composants partagés de `scripts/components.mjs` (tarif, étapes, preuves, FAQ, formulaire court, section contact, barre collante). Un bloc dont la valeur vaut `null` ou une liste vide n’est pas affiché. L’apparence tient dans `theme.css` (thème sombre, couleur d’accent par activité), le mouvement dans `motion.css`. La police Geist (licence OFL) est servie depuis `fonts/`.

L’accueil raconte l’emblème qui s’ouvre au défilement : `embleme.js` dessine sur un canvas les images `img/e-*.webp`, calculées dans Blender (`rendus/embleme.py`, puis `rendus/rendre.sh` et `rendus/images.sh`, enchaînés par `rendus/service.sh` sur le Home Lab). `l` = paysage, `p` = debout ; `t` = récit, `o`, `g`, `b` = mouvements de repos, `f` = images fixes, aussi utilisées en tête des autres pages. En pause, en mouvement réduit, en économie de données ou sans JavaScript, seules les images fixes s’affichent. `accueil.js` gère l’ambiance et la demande en trois étapes (le formulaire complet s’affiche sans JavaScript), `accueil.css` la mise en page. `img/partage.jpg` est l’image des liens partagés. Le dossier `rendus/` n’est pas publié. `heros.js` rejoue les mêmes boucles en tête des pages Informatique, Bois et Qui suis-je.

### Cinq formulaires Netlify

`contact-accueil`, `contact-informatique`, `contact-bois`, `contact-espaces-verts`, `contact-construction`. Tous sont en POST natif, avec champ piège `website` et limites de longueur, et sont déclarés dans `scripts/contact.mjs`. `contact-accueil` exige `service` (au lieu de `message`) et ajoute le champ `details`. `contact-bois` propose `quantity`, `length` et `delivery` ; son `message` est facultatif.

L’adresse publique du site est définie une seule fois, dans `scripts/pages/layout.mjs` (`siteUrl`) ; `sitemap.xml`, `robots.txt` et les adresses canoniques en découlent à la génération.

## Modifier et prévisualiser

Les textes, prestations, visuels et coordonnées sont centralisés dans [site-data.js](./site-data.js). Après modification, régénérer les pages avec Node.js :

```sh
node scripts/generate-pages.mjs
```

Le générateur se trouve dans [scripts/generate-pages.mjs](./scripts/generate-pages.mjs), les composants dans [scripts/components.mjs](./scripts/components.mjs), l’apparence dans [theme.css](./theme.css) et les interactions dans [app.js](./app.js). Les animations respectent le mouvement réduit du système et peuvent être mises en pause depuis le pied de page. Lancer aussi `node --test tests/` avant tout commit.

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

Les formulaires transmettent les demandes à Netlify Forms. L’aperçu local simule l’envoi et affiche une confirmation sans conserver les champs. Pour recevoir les demandes en ligne, activer la détection dans le tableau de bord Netlify, redéployer la branche avec son build, puis vérifier les cinq formulaires détectés. Les notifications email se configurent séparément dans Netlify. [Configuration Netlify Forms](https://docs.netlify.com/manage/forms/setup/).

L’email `csauron.exelium@gmail.com`, le nom `EXELIUM CORP.`, le titulaire `EI SAURON CYRIL` et les trois intitulés d’activité sont confirmés par le titulaire. L’adresse et les identifiants administratifs rapprochés des sources le 9 décembre 2026 figurent dans [legal-data.mjs](./legal-data.mjs). Le téléphone professionnel a été confirmé par le titulaire. Avant publication, préciser la zone d’intervention et compléter les éléments ouverts du [relevé juridique](./docs/conformite.md), notamment le médiateur et la conservation des données. Après modification des données, régénérer les pages et actualiser la documentation.

## Valeurs à fournir par le titulaire

Aucune valeur factuelle n’est inventée : tant qu’elle vaut `null` (ou une liste vide), le bloc correspondant n’est pas affiché. Les saisir dans [site-data.js](./site-data.js), puis lancer `node scripts/generate-pages.mjs`.

| Valeur | Où la saisir | Forme |
| --- | --- | --- |
| Prix | `sectors.informatique.price`, `sectors.bois.price` | `{ label, amount, unit, note }` (`note` facultatif) ; `null` sinon |
| Délais | `sectors.<activité>.steps[].delay` | texte court, ex. « sous 48 h » ; `null` sinon |
| Réalisations | `sectors.<activité>.proofs` | `[{ title, text }]` (`text` facultatif) |
| Avis clients | `sectors.<activité>.testimonials` | liste, vide tant qu’aucun avis authentique et autorisé n’est fourni (pas encore affichée) |
| Photo « Qui suis-je » | `about.photo` | `{ src, alt }`, ex. `{ src: 'img/portrait.webp', alt: 'Portrait de Cyril Sauron' }` |
| Texte « Qui suis-je » | `about.text` | texte de présentation ; `null` sinon |

Déposer la photo dans [img/](./img/) puis l’ajouter à la liste des fichiers publics de [scripts/build-netlify.mjs](./scripts/build-netlify.mjs), sans quoi elle manquerait dans `dist/`. Ne publier un prix, un délai, un avis ou une réalisation que s’il est réel et autorisé.

## Illustrations

Le logo est repris du site existant. Les photographies sont enregistrées localement dans [img/](./img/). Les trois sources d’origine des cartes d’activité :

- [Carte électronique — informatique](https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=85&fit=crop).
- [Outils de jardinage et terreau — espaces verts](https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&q=85&fit=crop).
- [Maison contemporaine — construction](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85&fit=crop).

La sauvegarde des sources sur la branche Git de refonte est distincte de la publication du site. Les dossiers de travail et archives générées restent exclus du suivi Git ; la copie de la configuration locale Netlify est conservée dans [docs/netlify/_headers](./docs/netlify/_headers). Sa présence ne prouve pas qu’un site Netlify a été déployé.

## Vérifications et déploiement

Les anciennes scènes animées (`scenes.js`) ont été retirées lors de la refonte 2027 : aucune page ne les utilisait plus. Les apparitions au défilement durent au plus 0,3 s et respectent le réglage de réduction des mouvements et le bouton « Animations ».

Consulter [le relevé juridique](./docs/conformite.md) et [le relevé de sécurité](./docs/securite.md). Les protections de la prévisualisation HTTP ne prouvent pas la configuration du futur hébergement. Le dépôt GitHub a été vérifié avec Pages désactivé ; ne pas annoncer un hébergeur de production sans le confirmer.

Les données administratives vérifiées sont centralisées dans [legal-data.mjs](./legal-data.mjs), la page légale est générée par [scripts/legal-page.mjs](./scripts/legal-page.mjs). Une valeur inconnue reste explicitement à compléter ; aucun médiateur, régime de TVA, assurance ou qualification n'est inventé.

Le build de déploiement Netlify se lance avec `node scripts/build-netlify.mjs`. Le dossier `dist/` contient les fichiers publics et les en-têtes HTTP.
