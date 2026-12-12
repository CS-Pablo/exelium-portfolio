# Reprendre EXELIUM CORP. sur le MacBook

Note préparée le **12 décembre 2026** pour transférer le portfolio depuis le PC Windows.

## Projet et limites

- Dépôt : <https://github.com/CS-Pablo/exelium-portfolio>.
- Branche de travail : `refonte/trois-activites` ; ne pas repartir de `main`, qui conserve l’ancienne version.
- Le Business OS est un autre projet : il reste local sur le PC et ne fait pas partie de ce dépôt ou du transfert.
- Cette opération sauvegarde le code. Elle ne fusionne aucune branche et ne publie pas le site.

## Récupérer la branche

Git et Node.js doivent être disponibles sur le Mac. Les vérifications du 12 décembre sur Windows utilisent Node.js **v24.22.1** ; le projet ne dépend d’aucun paquet npm.

Dans Terminal, pour une première installation sur le Bureau :

```sh
git --version
node --version
cd "$HOME/Desktop"
git clone --branch refonte/trois-activites https://github.com/CS-Pablo/exelium-portfolio.git
cd exelium-portfolio
git status --short --branch
git rev-parse HEAD
```

Comparer le dernier identifiant avec celui communiqué après la sauvegarde du PC. Si `exelium-portfolio` existe déjà sur le Mac, ne pas l’écraser ni supprimer de modifications : vérifier son état avant de le mettre à jour.

Ouvrir ensuite ce dossier comme projet dans l’éditeur utilisé sur le Mac. La présente note contient le contexte nécessaire pour reprendre le travail.

## Contrôler et afficher le site

Depuis la racine du dépôt :

```sh
node scripts/check-site.mjs
node scripts/check-security.mjs
node scripts/serve.mjs
```

Ouvrir <http://127.0.0.1:4173/>. Le serveur écoute uniquement sur cet ordinateur ; l’arrêter avec `Ctrl+C`. Si le port est déjà utilisé, un autre port peut être choisi sur macOS :

```sh
PORT=4174 node scripts/serve.mjs
```

Ouvrir alors <http://127.0.0.1:4174/>. Préférer cet aperçu HTTP à l’ouverture directe du HTML, dont les règles d’origine varient selon le navigateur.

## État de la refonte à conserver

- Marque : **EXELIUM CORP.**, titulaire **EI SAURON CYRIL**.
- Intitulés : **Exelium Corp - Prestations Informatiques**, **Exelium Corp - Espaces Verts**, **Exelium Corp - Construction**.
- Email confirmé : **csauron.exelium@gmail.com**.
- Navigation entre les trois activités ; univers bleu, vert et blanc/doré ; forme du logo conservée avec recoloration.
- Prestations détaillées, filtres, dialogues, FAQ et contact préparé par `mailto:` : le visiteur envoie lui-même le message depuis sa messagerie.
- Scènes SVG animées : bras robot pour le numérique, chantier avec structure, murs et grue pour la construction. Illustrations conceptuelles et photos d’illustration, sans les présenter comme des réalisations.
- Corrections locales incluses : dimensionnement des icônes de parcours et ciblage de l’illustration SVG dans la section de présentation.

Les contenus sont dans [site-data.js](../site-data.js), les faits administratifs et inconnues dans [legal-data.mjs](../legal-data.mjs). Les pages HTML sont versionnées et utilisables sans génération préalable. Après modification des sources du générateur ou des données :

```sh
node scripts/generate-pages.mjs
node scripts/check-site.mjs
node scripts/check-security.mjs
```

L’apparence utilise les trois fichiers CSS à la racine, dont [refresh2027.css](../refresh2027.css). Les interactions des scènes sont dans [scenes.js](../scenes.js). Ne pas perdre ces fichiers en copiant seulement les anciennes pages.

## Vérifications faites et travail restant

Contrôles exécutés sur le PC le 12 décembre 2026 : **13 pages, 230 liens et ressources internes**, puis **9/9 groupes de contrôles de sécurité** et **37 requêtes HTTP locales**. Ils ne constituent pas une validation du rendu sous Safari ou d’un hébergement en production.

À reprendre sur le Mac :

- Vérifier le chargement des trois feuilles de style et des images du bas de page, sans erreur de console.
- Relire les trois activités sur ordinateur et mobile ; tester la sélection des prestations, les filtres, les dialogues et les liens de navigation.
- Observer le logo doré et les animations du robot et du chantier, puis vérifier leur pause et le réglage de réduction des animations du système.
- Tester la prévisualisation et la copie du contact, avec l’adresse confirmée. Ne pas envoyer de message de test sans demande du titulaire.
- Compléter les éléments ouverts de [conformite.md](./conformite.md) : téléphone, zone d’intervention, direction de publication, hébergeur, médiateur, conservation des données et justificatifs d’activité/assurance selon les prestations réelles. Ne rien remplir par supposition.
- Vérifier la configuration de l’hébergement effectif avant une publication présentée comme finalisée ; les protections HTTP du serveur local ne configurent pas cet hébergement. Voir [securite.md](./securite.md).

## Fichiers générés et configuration Netlify

`dist/` et `exelium-netlify.zip` restent sur le PC et sont ignorés par Git. Ils ne sont pas nécessaires pour modifier le portfolio ou lancer l’aperçu : les pages, styles, scripts et images utiles sont versionnés à la racine et dans `img/`.

Le fichier `_headers` trouvé dans `dist/` a été conservé à l’identique dans [netlify/_headers](./netlify/_headers) pour éviter de perdre cette configuration locale. Il n’est pas appliqué par le serveur d’aperçu. Toute future préparation d’un paquet Netlify devra le placer à la racine des fichiers effectivement livrés, après rapprochement avec [security-policy.mjs](../scripts/security-policy.mjs). Aucun script de génération de l’archive Netlify n’est actuellement versionné ; aucun déploiement n’est confirmé par cette note.
