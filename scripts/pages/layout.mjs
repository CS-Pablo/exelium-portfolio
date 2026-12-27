import { legalData } from '../../legal-data.mjs';

/** Adresse publique : seul endroit à changer avec un nom de domaine. */
export const siteUrl = 'https://exe-porfolio.netlify.app/';
/** Adresse propre d'une page (Netlify retire « .html »). */
export const pageUrl = file => siteUrl + file.replace(/^index\.html$/, '').replace(/\.html$/, '');

export const esc = (text) => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
  leaf: '<path d="M20 3C10 2 3 6 4 13c1 7 13 9 16-10Z"/><path d="M3 21 15 9M9 15v-5m0 5h5"/>',
  building: '<path d="M4 21V5l10-2v18M14 9h6v12M2 21h20M8 7v1m2 3v1m-2 3v1m9-3v1m0 3v1"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8l10-5Zm-9 10 9 5 9-5M3 18l9 5 9-5"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v5m6-5v5M9 18v5m6-5v5M1 9h5m-5 6h5m12-6h5m-5 6h5"/><rect x="10" y="10" width="4" height="4" rx=".5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  sliders: '<path d="M4 3v7m0 4v7m8-18v11m0 4v3m8-18v3m0 4v11M1 10h6m2 4h6m2-8h6"/>',
  tree: '<path d="m12 2-6 7h3l-5 7h6v6h4v-6h6l-5-7h3l-6-7Z"/>',
  log: '<path d="m5 7 11-4c3-1 6 9 3 10L8 18"/><ellipse cx="6" cy="13" rx="4" ry="6" transform="rotate(-20 6 13)"/><path d="m8 8 9-3M10 15l7-3"/>',
  flame: '<path d="M13 2c1 6-5 6-3 11 2 0 4-2 4-4 5 3 6 6 4 10-3 5-13 3-13-3 0-5 5-7 8-14Z"/>',
  grass: '<path d="M3 21h18M7 21C7 12 3 9 3 9s9 2 9 12m0 0c0-11 5-18 5-18s-1 11-1 18m0 0c0-6 5-9 5-9v9"/>',
  wall: '<path d="M3 4h18v16H3zM3 9h18M3 15h18M9 4v5m6 0v6m-6 0v5"/>',
  ruler: '<path d="m3 17 14-14 4 4L7 21l-4-4Zm9-9 2 2m-5 1 2 2m-5 1 2 2"/>',
  phone: '<path d="m8 3-4 1c-3 5 11 19 16 16l1-4-5-2-2 2-6-6 2-2-2-5Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>'
};
export function icon(name, className = '') { return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.layers}</svg>`; }

const navLinks = [
  ['informatique.html', 'Informatique', 'informatique'],
  ['bois-de-chauffage.html', 'Bois de chauffage', 'bois'],
  ['qui-suis-je.html', 'Qui suis-je', 'qui-suis-je'],
  ['index.html#contact', 'Contact', 'contact'],
];

/** Gabarit commun : <head>, en-tête, pied de page. `body` est le contenu de <main>. */
export function layout({ key, file, title, description, body, jsonLd = '', styles = [], scripts = [], image = '' }) {
  const brand = 'EXELIUM CORP.';
  const owner = 'EI SAURON CYRIL';
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#000712">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${pageUrl(file)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">${image ? `
  <meta property="og:image" content="${siteUrl}${esc(image)}">
  <meta name="twitter:card" content="summary_large_image">` : ''}
  <link rel="icon" href="img/logo.png" type="image/png">
  <link rel="stylesheet" href="theme.css">
  <link rel="stylesheet" href="motion.css">${styles.map(f => `\n  <link rel="stylesheet" href="${esc(f)}">`).join('')}
  <script src="site-data.js" defer></script>
  <script src="app.js" defer></script>
  <script src="motion.js" defer></script>${scripts.map(f => `\n  <script src="${esc(f)}" defer></script>`).join('')}${jsonLd}
</head>
<body data-sector="${esc(key)}">
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <div class="reading-progress" aria-hidden="true"></div>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="${brand} — Accueil"><img class="brand-logo" src="img/logo.png" width="48" height="48" alt=""><span>${brand}<small>${owner}</small></span></a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Ouvrir le menu">${icon('menu')}</button>
      <nav id="main-nav" class="main-nav" aria-label="Navigation principale">
        ${navLinks.map(([href, label, id]) => `<a href="${href}"${key === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
      </nav>
      ${legalData.contact.phoneConfirmedByOwner ? `<a class="header-phone" href="tel:${esc(legalData.contact.phoneHref)}" aria-label="Appeler le ${esc(legalData.contact.phone)}">${icon('phone')}<span>${esc(legalData.contact.phone)}</span></a>` : ''}
    </div>
  </header>
  <main id="contenu">
    ${body}
  </main>
  <footer class="site-footer"><div class="container footer-top"><a class="brand" href="index.html"><img class="brand-logo" src="img/logo.png" alt="" width="42" height="42"><span>${brand}<small>${owner}</small></span></a><p>Informatique et bois de chauffage.<br>Ille-et-Vilaine (35).</p><a class="text-link" href="#contenu">Retour en haut</a></div><div class="container footer-bottom"><p>© <span data-year>2026</span> ${brand} · ${owner}<span class="footer-identity">${esc(legalData.owner.legalForm)} · SIRET ${esc(legalData.owner.headOfficeSiret)}</span></p><nav aria-label="Informations du site"><button id="motion-toggle" class="motion-toggle" type="button" aria-pressed="false">Animations : actives</button><a href="mentions-legales.html">Informations légales & confidentialité</a><a href="mailto:${legalData.contact.email}">Contact</a></nav></div></footer>
</body>
</html>`;
}
