# Sécurité du site vitrine Exelium

Cette revue concerne le code statique du site et son serveur d’aperçu local. Elle ne constitue ni une certification de sécurité ni un test d’intrusion exhaustif. Aucun déploiement n’est réalisé par ces scripts. Le Business OS n’est pas utilisé, chargé ou exposé par le site.

## Architecture et données

Les pages, images, illustrations, feuilles de style et scripts sont livrés localement avec le site. Le navigateur n’a besoin d’aucune dépendance distante, API, police tierce, bibliothèque téléchargée ou outil de mesure d’audience. Les liens ordinaires vers des sources externes ne chargent ces destinations qu’en cas de navigation volontaire.

Le formulaire prépare un lien `mailto:` et un texte à copier, à destination de `csauron.exelium@gmail.com`. Il n’exécute aucun envoi serveur, ne téléverse aucune pièce jointe et n’enregistre pas les champs dans un stockage applicatif. La messagerie du visiteur prend en charge l’envoi si celui-ci le décide ; ses traitements et ceux du destinataire dépassent le périmètre de ce code. La longueur acceptée d’un lien `mailto:` dépend de la messagerie : la copie du texte reste proposée.

Les données visibles du catalogue sont des contenus éditoriaux du dépôt, considérés comme de confiance. Les valeurs manipulées dans les dialogues et la demande de contact sont insérées avec `textContent` ou des nœuds DOM, sans `innerHTML`, `eval` ni exécution de code fourni par un visiteur. Le générateur Node utilise un contexte `vm` uniquement pour lire le catalogue local ; il ne s’exécute pas chez le visiteur et n’accepte pas de contenu réseau ou de formulaire.

## Politique du navigateur

[security-policy.mjs](../scripts/security-policy.mjs) centralise deux exports :

- `securityMeta()` fournit la CSP et `referrer=no-referrer` à placer dans le `head`, avant toute ressource, pour les pages statiques.
- `securityHeaders()` fournit les en-têtes HTTP du serveur local. Cette fonction ne configure pas les en-têtes du futur hébergement GitHub Pages.

La CSP autorise uniquement les scripts, styles, polices et images de l’origine du site, ainsi que les images `data:` utilisées par le CSS. Elle bloque les connexions applicatives, objets embarqués, médias, workers, balise `base` et soumissions de formulaire. Le formulaire JavaScript utilise un lien de navigation `mailto:`, pas une soumission HTTP. Aucun script en ligne, `unsafe-eval` ou CDN n’est autorisé. Les chemins relatifs restent adaptés au site servi dans un sous-dossier GitHub Pages ; aucun domaine de production ni chemin absolu n’est codé dans la politique. L’aperçu HTTP local est la référence de validation ; le comportement de `file://` peut varier suivant les règles d’origine du navigateur.

L’exception `style-src-attr 'unsafe-inline'` est limitée aux attributs de style, notamment aux délais `--reveal-delay` présents dans le HTML statique. Elle n’autorise ni les scripts en ligne ni les blocs `<style>`. Les changements de propriétés via `element.style.setProperty` ne nécessitent pas, à eux seuls, cette exception. Une suppression future des attributs de présentation permettrait d’étudier son retrait. Voir [MDN : style-src-attr](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src-attr).

La protection `frame-ancestors 'none'` est envoyée uniquement comme en-tête HTTP, accompagnée de `X-Frame-Options: DENY` : elle est inopérante en balise meta, comme l’indique [MDN : frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors). Les en-têtes locaux comprennent aussi `nosniff`, `Referrer-Policy: no-referrer`, `Permissions-Policy` refusant caméra, microphone, géolocalisation et paiement, et `Cross-Origin-Resource-Policy: same-origin`.

Une CSP complète les bonnes pratiques ; elle ne remplace ni la maîtrise du contenu ni les vérifications de déploiement. La livraison par en-tête offre davantage de contrôles que la balise meta. Voir [OWASP : Content Security Policy](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html) et [OWASP : HTTP Headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html).

## Serveur d’aperçu local

[serve.mjs](../scripts/serve.mjs) écoute uniquement sur `127.0.0.1`. Il accepte `GET` et `HEAD`, avec un corps vide pour `HEAD`, et refuse les autres méthodes avec le statut `405`. Le serveur expose les pages HTML à la racine, les scripts et styles publics explicitement listés, `robots.txt`, l’icône et les images du dossier `img` possédant une extension autorisée.

Les fichiers cachés, le dépôt Git, la documentation, les scripts de construction, les fichiers Markdown et `node_modules` ne sont pas servis. Le contrôle porte sur le chemin brut puis décodé avant toute normalisation ; les traversées et les séparateurs encodés sont refusés. La destination réelle des liens symboliques ou jonctions est contrôlée : elle doit rester dans la racine et correspondre à un fichier public. Les erreurs ne révèlent pas les chemins du système.

Tous les statuts applicatifs reçoivent les en-têtes de sécurité et `Cache-Control: no-store`. Il n’y a pas de CORS permissif ni d’en-tête HSTS sur cet aperçu HTTP. Ce serveur est un outil local de prévisualisation, sans authentification ni fonction d’administration ; il n’est pas destiné à être exposé sur le réseau. Les fichiers du dépôt et le compte local sont des éléments de confiance.

## Contrôles reproductibles

Depuis la racine du dépôt, avec Node.js, sans installation de dépendances :

```sh
node scripts/check-site.mjs
node scripts/check-security.mjs
```

[check-security.mjs](../scripts/check-security.mjs) utilise uniquement les modules intégrés à Node. Il vérifie la politique et sa présence sur les pages, les ressources locales, l’absence des puits DOM et appels réseau/stockage ciblés dans les scripts navigateur, l’adresse email confirmée, les en-têtes et types MIME, `GET`/`HEAD`, le refus des autres méthodes, les chemins internes et traversées, ainsi qu’une jonction ou un lien symbolique vers un dossier temporaire extérieur. Les essais HTTP utilisent exclusivement l’interface de boucle locale et des ports éphémères. Le dossier temporaire est contrôlé puis supprimé après le test.

Ces contrôles sont des tests de régression ciblés et une inspection de source. Leur réussite ne prouve pas l’absence de toute vulnérabilité, ne remplace pas un navigateur réel et ne couvre pas un système déjà compromis.

## Production non vérifiée

La configuration effective du domaine, les enregistrements DNS, les certificats et redirections TLS, les en-têtes envoyés par l’hébergement, les règles de branche/déploiement et la protection du compte GitHub par authentification à deux facteurs n’ont pas été vérifiés par ces tests locaux.

Avant une mise en ligne autorisée, vérifier ces éléments sur la destination réelle. [GitHub documente l’activation « Enforce HTTPS » dans les paramètres Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https). Cela ne doit pas être présenté comme déjà activé sans constat sur le dépôt. Les balises meta contenues dans les fichiers suivent le déploiement ; les en-têtes HTTP ajoutés par le serveur local ne suivent pas automatiquement. Le domaine ou un intermédiaire HTTP approprié devra être contrôlé si des en-têtes spécifiques sont nécessaires en production.
