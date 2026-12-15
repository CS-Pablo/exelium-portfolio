# Refonte 2027 — design et parcours visiteur

Date : 15 décembre 2026 · Branche : `refonte/2027` (partie de `maj/legal-2027`, PR #2 non fusionnée)

## Intention

Le titulaire trouve le site « vieillot » et veut attirer une nouvelle clientèle. Le problème principal n'est pas la couleur : le visiteur ne comprend pas vite ce qui est proposé, à qui, à quel prix et avec quelle preuve. Le site doit vendre **les offres que le titulaire est prêt à assurer aujourd'hui** : l'informatique (entreprises) et le bois de chauffage (particuliers). Les espaces verts et la construction restent présentés, mais en retrait, car freinés par la trésorerie.

## Constat (site actuel)

- L'accueil `index.html` est une copie de la page Informatique ; les trois activités utilisent un gabarit identique (accroche, cartes, exemples, FAQ, formulaire).
- Formulations prudentes et vagues (« à préciser ensemble », « étudié selon le contexte ») partout.
- Aucune preuve : pas de réalisations, de visage, d'avis ni de prix indicatif ; toutes les photos viennent de banques d'images.

## Objectifs

1. Un vrai accueil : une phrase sur ce que fait EXELIUM CORP., deux grandes portes d'entrée — « Entreprise : outils numériques » et « Particulier : bois de chauffage » — et un accès plus discret aux espaces verts et à la construction.
2. Une page par offre prête, construite pour convertir : bénéfice concret, prix indicatif quand il est fourni, déroulé en 3 étapes avec délais, vraies photos ou captures, bouton d'action toujours visible (« Demander un devis » / « Commander du bois »).
3. Une page « Qui suis-je » : visage, parcours, zone Ille-et-Vilaine.
4. Un style plus clair et lumineux, grands titres, moins de texte. Le thème sombre peut subsister pour l'informatique.
5. Des formulaires courts (3–4 champs) adaptés à l'offre.

## Non-objectifs

- Pas de paiement ni de commande en ligne : le formulaire reste une demande de contact.
- Pas de CMS, de framework ni de dépendance npm.
- Pas de prospection active des espaces verts / construction sur le site.

## Anti-objectifs (échec même si « ça marche »)

- Inventer un prix, un délai, un avis, une réalisation, une assurance ou une qualification. Un champ non fourni n'est **pas affiché** (pas de valeur par défaut).
- Promettre une capacité que le titulaire n'a pas (crainte exprimée de décrocher des chantiers hors capacité).
- Casser les acquis : mentions légales générées, contrôles `check-site` / `check-security`, CSP sans script en ligne, Netlify Forms, mouvement réduit, accessibilité clavier, anciennes adresses en redirection.

## Contraintes

- Base existante conservée : générateur Node natif (`scripts/generate-pages.mjs`, `components.mjs`), données dans `site-data.js`, build `scripts/build-netlify.mjs`, hébergement Netlify.
- Tout contenu factuel nouveau (prix, délais, photos réelles, texte « Qui suis-je », avis) doit être fourni par le titulaire. En attendant : emplacements prévus, masqués s'ils sont vides, et photos de banque d'images actuelles conservées comme repli.
- Zone : Ille-et-Vilaine (35). Médiateur toujours à désigner (bandeau légal inchangé).

## Approches considérées

| Approche | Compromis | Décision |
| --- | --- | --- |
| A. Retoucher le style seul (couleurs, typo) | Rapide, mais garde le parcours flou et l'accueil-doublon : ne répond pas à « nouvelle clientèle ». | Écartée |
| B. Refaire gabarits + parcours sur la base Node existante | Garde les acquis légaux, sécurité et Netlify ; demande de réécrire modèles, CSS et textes. | **Retenue** (validée par le titulaire) |
| C. Repartir d'un framework (Astro, Next…) | Moderne, mais ajoute des dépendances, casse les contrôles existants et le déploiement simple, pour un gain faible sur un site de quelques pages. | Écartée |

## Ce qui est décidé

- Arborescence : `/` accueil (nouveau) · `/informatique` · `/bois-de-chauffage` (nouvelle page dédiée, extraite des espaces verts) · `/espaces-verts` · `/construction` (en retrait) · `/qui-suis-je` · `/mentions-legales`.
- Accueil : en-tête court, deux grandes cartes d'entrée, bandeau « autres activités », bloc confiance (Qui suis-je + zone), contact.
- Gabarit « offre prête » : héros orienté bénéfice + bouton ; « ce que vous obtenez » ; prix indicatif (si fourni) ; 3 étapes avec délais (si fournis) ; preuves (photos/captures réelles si fournies) ; FAQ courte ; formulaire court ; barre d'action collante sur mobile (Appeler / Devis).
- Gabarit « activité en retrait » pour espaces verts et construction : page simplifiée, même style, formulaire court, sans mise en avant sur l'accueil.
- Style : fond clair par défaut, une couleur d'accent par activité (bleu informatique, brun-bois chauffage, vert espaces verts, doré construction), titres grands, sections aérées, moins de texte par section.

## Laissé au constructeur

- Choix précis de la typographie (polices locales uniquement, CSP `self`), des tailles et des espacements.
- Réduction des trois feuilles CSS actuelles en une feuille cohérente.
- Sort des scènes animées (`scenes.js`, illustrations SVG) : à garder seulement si elles servent le nouveau style.
- Champs exacts de chaque formulaire (3–4), dans la limite de ce que justifie la politique de confidentialité.

## Éléments attendus du titulaire

Prix indicatifs (stère de bois, « à partir de » informatique), délais habituels, photos réelles (bois, chantiers, captures d'écran du Business OS si diffusables), photo et texte « Qui suis-je », avis clients éventuels.
