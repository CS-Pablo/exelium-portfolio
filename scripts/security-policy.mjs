const metaPolicy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "style-src-attr 'none'",
  "img-src 'self'",
  "font-src 'none'",
  "connect-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "worker-src 'none'",
  "media-src 'none'"
].join('; ');

/** À insérer dans <head>, avant les ressources, sur chaque page statique. */
export function securityMeta({ allowContact = false } = {}) {
  const formAction = allowContact ? "'self'" : "'none'";
  return `<meta http-equiv="Content-Security-Policy" content="${metaPolicy}; form-action ${formAction}">\n  <meta name="referrer" content="no-referrer">`;
}

/** En-têtes du serveur d'aperçu local ; ils ne configurent pas GitHub Pages. */
export function securityHeaders() {
  return {
    'Content-Security-Policy': `${metaPolicy}; form-action 'self'; frame-ancestors 'none'`,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'X-Frame-Options': 'DENY',
    'Cross-Origin-Resource-Policy': 'same-origin',
    'Cross-Origin-Opener-Policy': 'same-origin'
  };
}
