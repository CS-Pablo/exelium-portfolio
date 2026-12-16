# Sécurité du site vitrine Exelium

Cette revue concerne le code statique du site et son serveur d’aperçu local. Elle ne constitue ni une certification de sécurité ni un test d’intrusion exhaustif. Aucun déploiement n’est réalisé par ces scripts. Le Business OS n’est pas utilisé, chargé ou exposé par le site.

## Architecture et données

Les pages, images, feuille de style unique (`theme.css`) et scripts sont livrés localement avec le site, produits par le générateur Node à partir de gabarits (`scripts/pages/`) et de composants partagés (`scripts/components.mjs`). Le navigateur n’a besoin d’aucune dépendance distante, API, police tierce, bibliothèque téléchargée ou outil de mesure d’audience. Les liens ordinaires vers des sources externes ne chargent ces destinations qu’en cas de navigation volontaire.

Les formulaires font un POST natif vers leur page de confirmation de même origine. Netlify Forms doit être activé sur le projet pour détecter les cinq formulaires (`contact-accueil`, `contact-informatique`, `contact-bois`, `contact-espaces-verts`, `contact-construction`) et recevoir leurs demandes. Chaque formulaire inclut un champ piège (`website`), des limites de longueur et s’appuie sur le filtre anti-spam de Netlify. Les données ne figurent ni dans l’URL ni dans la confirmation. Aucune clé secrète ou pièce jointe n’est utilisée. [Configuration Netlify Forms](https://docs.netlify.com/manage/forms/setup/) · [Filtres anti-spam](https://docs.netlify.com/manage/forms/spam-filters/).

Les données visibles du catalogue sont des contenus éditoriaux du dépôt, considérés comme de confiance. Les valeurs manipulées dans les dialogues et la demande de contact sont insérées avec `textContent` ou des nœuds DOM, sans `innerHTML`, `eval` ni exécution de code fourni par un visiteur. Le générateur Node utilise un contexte `vm` uniquement pour lire le catalogue local ; il ne s’exécute pas chez le visiteur et n’accepte pas de contenu réseau ou de formulaire.

## Politique du navigateur

[security-policy.mjs](../scripts/security-policy.mjs) centralise deux exports :

- `securityMeta()` fournit la CSP et `referrer=no-referrer` à placer dans le `head`, avant toute ressource, pour les pages statiques.
- `securityHeaders()` fournit les en-têtes HTTP du serveur local. La construction Netlify utilise cette même fonction pour générer le fichier `_headers`.

Par défaut, la CSP bloque toutes les ressources. Elle autorise les scripts, les styles et les images servis par l’origine du site. Les styles en ligne, les URL `data:` et les connexions applicatives sont bloqués. La soumission native vers la même origine est permise sur les pages qui hébergent un formulaire. Les animations modifient seulement des propriétés CSS autorisées via les API du navigateur.

La protection `frame-ancestors 'none'` est envoyée uniquement comme en-tête HTTP, accompagnée de `X-Frame-Options: DENY` : elle est inopérante en balise meta, comme l’indique [MDN : frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors). Les en-têtes locaux comprennent aussi `nosniff`, `Referrer-Policy: no-referrer`, `Permissions-Policy` refusant caméra, microphone, géolocalisation et paiement, et `Cross-Origin-Resource-Policy: same-origin`.

Une CSP complète les bonnes pratiques ; elle ne remplace ni la maîtrise du contenu ni les vérifications de déploiement. La livraison par en-tête offre davantage de contrôles que la balise meta. Voir [OWASP : Content Security Policy](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html) et [OWASP : HTTP Headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html).

## Serveur d’aperçu local

[serve.mjs](../scripts/serve.mjs) écoute uniquement sur `127.0.0.1`. Il accepte `GET` et `HEAD`. La commande de prévisualisation simule aussi un POST local vers la confirmation. Elle limite et contrôle le flux, puis jette les champs. Les autres méthodes ou destinations restent refusées. Le serveur expose les pages HTML à la racine, les scripts et styles publics explicitement listés, `robots.txt`, l’icône et les images du dossier `img` possédant une extension autorisée.

Les fichiers cachés, le dépôt Git, la documentation, les scripts de construction, les fichiers Markdown et `node_modules` ne sont pas servis. Le contrôle porte sur le chemin brut puis décodé avant toute normalisation ; les traversées et les séparateurs encodés sont refusés. La destination réelle des liens symboliques ou jonctions est contrôlée : elle doit rester dans la racine et correspondre à un fichier public. Les erreurs ne révèlent pas les chemins du système.

Tous les statuts applicatifs reçoivent les en-têtes de sécurité et `Cache-Control: no-store`. Il n’y a pas de CORS permissif ni d’en-tête HSTS sur cet aperçu HTTP. Ce serveur est un outil local de prévisualisation, sans authentification ni fonction d’administration ; il n’est pas destiné à être exposé sur le réseau. Les fichiers du dépôt et le compte local sont des éléments de confiance.

La barre d’actions collante mobile est retirée de l’ordre de tabulation quand elle est masquée (attribut `inert` posé par `app.js` avec la classe `is-hidden`).

## Contrôles reproductibles

Depuis la racine du dépôt, avec Node.js, sans installation de dépendances :

```sh
node scripts/check-site.mjs
node scripts/check-security.mjs
node --test tests/
```

[check-security.mjs](../scripts/check-security.mjs) utilise uniquement les modules intégrés à Node. Il vérifie la politique et sa présence sur les pages, les ressources locales, l’absence des puits DOM et appels réseau/stockage ciblés dans les scripts navigateur, l’adresse email confirmée, les en-têtes et types MIME, `GET`/`HEAD`, le refus des autres méthodes, les chemins internes et traversées, ainsi qu’une jonction ou un lien symbolique vers un dossier temporaire extérieur. Les essais HTTP utilisent exclusivement l’interface de boucle locale et des ports éphémères. Le dossier temporaire est contrôlé puis supprimé après le test.

Ces contrôles sont des tests de régression ciblés et une inspection de source. Leur réussite ne prouve pas l’absence de toute vulnérabilité, ne remplace pas un navigateur réel et ne couvre pas un système déjà compromis.

## Revue du 12 décembre 2026

- **GitHub.** Gitleaks 8.30.1 a inspecté les modifications de l’historique accessible des deux branches publiques et 117 versions distinctes de fichiers historiques. Aucun secret n’a été détecté. La revue porte sur le contenu Git accessible, sans accès aux alertes privées, secrets Actions, comptes ou paramètres Netlify.
- **Site public.** La réponse HTTPS de `exe-porfolio.netlify.app` indique Netlify et HSTS. La version servie lors du contrôle ne fournit pas de CSP, de protection contre l’intégration en iframe, de `nosniff`, ni de politique explicite de référent et de permissions. La refonte locale prépare ces protections pour un déploiement ultérieur.
- **Paquet Netlify.** `node scripts/build-netlify.mjs` produit `dist/` à partir de la liste des fichiers publics et écrit `_headers` à sa racine. Les réglages de build figurent dans `netlify.toml`. Vérifier les en-têtes réellement servis après mise en ligne. [Documentation Netlify](https://docs.netlify.com/manage/routing/headers/).
