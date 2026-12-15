import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { servicesSection, showcaseSection, examplesSection, faqSection, heroVisual } from './components.mjs';
import { brandFilters } from './brand.mjs';
import { securityMeta } from './security-policy.mjs';
import { legalData } from '../legal-data.mjs';
import { legalPage } from './legal-page.mjs';
import { contactConfirmation, contactSuccessPath, fieldLimits, honeypotField } from './contact.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'site-data.js'), 'utf8'), sandbox);
const site = sandbox.window.EXELIUM_SITE;
const escape = (text) => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
function icon(name, className = '') { return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.layers}</svg>`; }
function localBusinessJsonLd(key) {
  if (key !== 'espaces-verts') return '';
  const o = legalData.owner;
  const data = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness',
    name: site.sectors[key].fullName, legalName: o.displayName, description: site.sectors[key].meta,
    url: 'https://exe-porfolio.netlify.app/espaces-verts', image: 'https://exe-porfolio.netlify.app/img/univers-espaces-verts.jpg',
    email: legalData.contact.email, telephone: legalData.contact.phoneHref,
    address: { '@type': 'PostalAddress', streetAddress: '53 quai de la Prévalaye', postalCode: '35000', addressLocality: 'Rennes', addressCountry: 'FR' },
    areaServed: { '@type': 'AdministrativeArea', name: 'Ille-et-Vilaine' },
    identifier: { '@type': 'PropertyValue', propertyID: 'SIRET', value: o.headOfficeSiret }
  };
  return `\n  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}
function page(key, home = false) {
  const sector = site.sectors[key];
  const title = home ? `${site.brand} — Informatique, espaces verts & construction` : sector.fullName;
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="${key === 'construction' ? '#17191d' : key === 'espaces-verts' ? '#112d23' : '#0b1c2d'}">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(home ? 'EXELIUM CORP. — EI SAURON CYRIL. Informatique, espaces verts et construction : découvrez les prestations et échangeons sur votre projet.' : sector.meta)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(sector.meta)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <link rel="icon" href="img/logo.png" type="image/png">
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="enhancements.css">
  <link rel="stylesheet" href="refresh2027.css">
  <script src="site-data.js" defer></script>
  <script src="app.js" defer></script>
  <script src="scenes.js" defer></script>${home ? '' : localBusinessJsonLd(key)}
</head>
<body data-sector="${key}">
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <div class="reading-progress" aria-hidden="true"></div>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="${site.brand} — Accueil"><img class="brand-logo" src="img/logo.png" width="48" height="48" alt=""><span>${site.brand}<small>${site.owner}</small></span></a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Ouvrir le menu">${icon('menu')}</button>
      <nav id="main-nav" class="main-nav" aria-label="Navigation principale">
        <a href="#prestations">Nos prestations</a><a href="#approche">Notre approche</a><a href="#contact">Contact</a>
      </nav>
    </div>
  </header>
  <div class="sector-navigation">
    <nav class="container sector-links" aria-label="Choisir une activité">
      ${Object.entries(site.sectors).map(([id,s]) => `<a href="${s.file}" class="sector-link sector-${id}"${key === id ? ' aria-current="page"' : ''}>${icon(s.icon)}<span>${s.label}</span><span class="sector-indicator" aria-hidden="true"></span></a>`).join('')}
    </nav>
  </div>
  <main id="contenu">
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero-ambience" aria-hidden="true"><span class="ambient-orb orb-one"></span><span class="ambient-orb orb-two"></span><div class="hero-grid"></div></div>
      <div class="hero-copy">
        <p class="activity-name"><span class="eyebrow-line" aria-hidden="true"></span>${sector.fullName}</p>
        <h1 id="hero-title">${sector.title}</h1>
        <p class="hero-description">${sector.description}</p>
        <div class="hero-actions"><a class="button button-primary" href="#contact">Parlons de votre projet</a><a class="text-link" href="#prestations">Découvrir les prestations</a></div>
        <div class="hero-note">${icon('check')}<span>${key === 'construction' ? 'Sur devis uniquement' : 'Un besoin précis. Une proposition adaptée.'}</span></div>
      </div>
      ${heroVisual(key)}
    </section>
    <div class="intro-band"><div class="container intro-band-inner"><p><strong>Trois savoir-faire.</strong> Une même envie de bien faire.</p><span>Informatique <i aria-hidden="true">/</i> Espaces verts <i aria-hidden="true">/</i> Construction</span></div></div>
    ${showcaseSection(sector, icon)}
    ${servicesSection(sector,icon)}
    ${examplesSection(sector)}
    <section id="approche" class="approach-section section-pad" aria-labelledby="approach-title">
      <div class="container approach-layout"><div class="approach-copy" data-reveal><p class="eyebrow">Du dialogue à l’action</p><h2 id="approach-title">Un projet clair,<br>ça commence<br><em>par un échange.</em></h2><p>Un logiciel, un jardin, un chantier : chaque projet a ses particularités. Prenons le temps de comprendre les vôtres.</p><a class="text-link" href="#contact">Faisons le point sur votre besoin</a></div>
        <div class="steps"><article class="step" data-reveal><span class="step-symbol">${icon('mail')}</span><div><h3>Vous nous parlez de votre projet.</h3><p>Votre besoin, vos attentes, le lieu et les contraintes : quelques informations pour bien commencer.</p></div></article><article class="step" data-reveal><span class="step-symbol">${icon('ruler')}</span><div><h3>Nous en définissons les contours.</h3><p>Nous précisons ensemble les prestations, le périmètre et les conditions de réalisation.</p></div></article><article class="step" data-reveal><span class="step-symbol">${icon('check')}</span><div><h3>Vous décidez sur une base concrète.</h3><p>Une proposition adaptée à votre demande, pour convenir de la suite avant de démarrer.</p></div></article></div>
      </div>
    </section>
    <section class="universes-section section-pad container" aria-labelledby="universes-title"><div class="section-heading" data-reveal><div><p class="eyebrow">Découvrez aussi</p><h2 id="universes-title">D’autres projets en tête ?</h2></div><p class="section-intro">Explorez les autres activités d’${site.brand}</p></div><div class="other-universes">${Object.entries(site.sectors).filter(([id]) => id !== key).map(([id,s]) => `<a class="universe-card universe-${id}" href="${s.file}" data-reveal><img class="universe-photo" src="${s.image}" width="1400" height="933" alt="" loading="lazy"><div class="universe-copy"><img class="universe-logo" data-logo-sector="${id}" src="img/logo.png" width="40" height="40" alt=""><span><small>Exelium Corp</small><strong>${s.label === 'Informatique' ? 'Prestations Informatiques' : s.label === 'Espaces verts' ? 'Espaces Verts' : s.label}</strong></span><span class="universe-discover">Découvrir</span></div></a>`).join('')}</div></section>
    ${faqSection(sector,icon)}
    <section id="contact" class="contact-section section-pad" aria-labelledby="contact-title"><div class="container contact-layout"><div class="contact-copy"><p class="eyebrow">Et si on en parlait ?</p><h2 id="contact-title">Votre projet<br><em>commence ici.</em></h2><p class="contact-lead">${sector.quote}</p><p>Quelques lignes suffisent pour ouvrir la discussion.</p><div class="contact-methods"><a href="tel:${legalData.contact.phoneHref}">${icon('phone')}<span><small>Appelez-nous</small><strong>${legalData.contact.phone}</strong></span></a><a href="mailto:${site.email}">${icon('mail')}<span><small>Écrivez-nous</small><strong>${site.email}</strong></span></a></div></div>
      <form id="quote-form" class="contact-form" name="contact-${home ? 'accueil' : key}" method="post" action="${contactSuccessPath}" data-netlify="true" netlify-honeypot="${honeypotField}" aria-describedby="quote-privacy">
        <div class="form-title">
          <span class="activity-badge">${icon(sector.icon)} ${escape(sector.label)}</span>
          <h3>Parlez-nous de votre projet</h3>
        </div>
        <p class="contact-preview-note" data-contact-preview hidden>Aperçu local. Aucun message ne sera transmis.</p>
        <div hidden><label>Laisser ce champ vide <input name="${honeypotField}" tabindex="-1" autocomplete="off"></label></div>
        <div class="form-row">
          <div class="field"><label for="name">Nom <span>(requis)</span></label><input id="name" name="name" autocomplete="name" required maxlength="${fieldLimits.name}" placeholder="Prénom et nom"></div>
          <div class="field"><label for="email">Adresse email <span>(requise)</span></label><input id="email" name="email" type="email" autocomplete="email" required maxlength="${fieldLimits.email}" placeholder="vous@exemple.fr"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="phone">Téléphone <span>(facultatif)</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="${fieldLimits.phone}"></div>
          <div class="field"><label for="location">Commune <span>${key === 'informatique' ? '(facultative)' : '(requise)'}</span></label><input id="location" name="location" autocomplete="address-level2" maxlength="${fieldLimits.location}"${key === 'informatique' ? '' : ' required'}></div>
        </div>
        <div class="field"><label for="service">Prestation envisagée</label><select id="service" name="service"><option value="">À définir ensemble</option>${sector.services.map(s => `<option value="${escape(s.id)}">${escape(s.title)}</option>`).join('')}</select></div>
        <div class="field">
          <label for="message">Votre demande <span>(requise)</span></label>
          <textarea id="message" name="message" rows="5" required maxlength="${fieldLimits.message}" placeholder="${escape(sector.contactHint)}" aria-describedby="message-limit"></textarea>
          <p class="field-hint" id="message-limit">${fieldLimits.message.toLocaleString('fr-FR')} caractères maximum</p>
        </div>
        <p class="form-explanation" id="quote-privacy">Les informations sont transmises à Exelium Corp via Netlify pour répondre à votre demande. <a href="mentions-legales.html#donnees-personnelles">Confidentialité et exercice de vos droits</a>.</p>
        <button class="button button-primary form-submit" type="submit">${icon('mail')} <span>Envoyer ma demande</span></button>
        <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div></section>
  </main>
  <footer class="site-footer"><div class="container footer-top"><a class="brand" href="index.html"><img class="brand-logo" src="img/logo.png" alt="" width="42" height="42"><span>${site.brand}<small>${site.owner}</small></span></a><p>Informatique. Espaces verts. Construction.<br>Des idées au concret.</p><a class="text-link" href="#contenu">Retour en haut</a></div><div class="container footer-bottom"><p>© <span data-year>2026</span> ${site.brand} · ${site.owner}</p><nav aria-label="Informations du site"><button id="motion-toggle" class="motion-toggle" type="button" aria-pressed="false">Animations : actives</button><a href="mentions-legales.html">Informations légales & confidentialité</a><a href="mailto:${site.email}">Contact</a></nav></div></footer>
  <dialog id="service-dialog" class="service-dialog" aria-labelledby="dialog-title"><button type="button" class="dialog-close" aria-label="Fermer la prestation">${icon('close')}</button><p class="eyebrow">${sector.fullName}</p><h2 id="dialog-title"></h2><p id="dialog-audience" class="dialog-audience"></p><div id="dialog-photo" class="dialog-photo" hidden></div><div id="dialog-description"></div><h3>Ce que cette prestation peut vous apporter</h3><ul id="dialog-benefits" class="dialog-benefits"></ul><h3>Un périmètre à définir ensemble</h3><ul id="dialog-includes"></ul><aside class="dialog-example"><p id="dialog-example"></p></aside><h3>Pour préparer votre demande</h3><ul id="dialog-questions"></ul><p class="dialog-quote">${key === 'construction' ? 'Prestation sur devis uniquement.' : 'Le périmètre et les conditions sont à convenir selon votre projet.'}</p><button id="dialog-contact" type="button" class="button button-primary">Parlons de cette prestation</button></dialog>
</body>
</html>`;
}
function protectPage(html, allowContact = false) {
  return html.replace(/\s*<meta\s+http-equiv="Content-Security-Policy"[^>]*>/gi, '').replace(/\s*<meta\s+name="referrer"[^>]*>/gi, '').replace(/\s*<svg class="logo-filter-defs"[\s\S]*?<\/svg>/g, '').replace('<meta charset="utf-8">', `<meta charset="utf-8">\n${securityMeta({ allowContact })}`).replace(/(<body[^>]*>)/, `$1\n${brandFilters()}`).replace(/^[\t ]+$/gm, "");
}
fs.writeFileSync(path.join(root, 'index.html'), protectPage(page('informatique', true), true));
for (const [key, s] of Object.entries(site.sectors)) fs.writeFileSync(path.join(root, s.file), protectPage(page(key), true));
fs.writeFileSync(path.join(root, contactSuccessPath.slice(1)), protectPage(contactConfirmation(escape(site.brand))));
fs.writeFileSync(path.join(root, 'mentions-legales.html'), protectPage(legalPage(site)));
for (const name of ['home.html','services.html','about.html','contact.html','web.html','development.html','security.html','consulting.html']) {
  const location = path.join(root,name);
  fs.writeFileSync(location, protectPage(fs.readFileSync(location,'utf8')));
}
console.log('Pages des activités, mentions légales et protections statiques générées.');
