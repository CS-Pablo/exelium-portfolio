// Les scripts et feuilles de style restent des fichiers locaux au site.
// L'exception de style ne concerne que les attributs des éléments : les délais
// --reveal-delay du HTML restent permis, sans autoriser de JavaScript en ligne.
const metaPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "style-src-attr 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "worker-src 'none'",
  "media-src 'none'"
].join('; ');

/** À insérer dans <head>, avant les ressources, sur chaque page statique. */
export function securityMeta() {
  return `<meta http-equiv="Content-Security-Policy" content="${metaPolicy}">\n  <meta name="referrer" content="no-referrer">`;
}

/** En-têtes du serveur d'aperçu local ; ils ne configurent pas GitHub Pages. */
export function securityHeaders() {
  return {
    'Content-Security-Policy': `${metaPolicy}; frame-ancestors 'none'`,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'X-Frame-Options': 'DENY',
    'Cross-Origin-Resource-Policy': 'same-origin'
  };
}
