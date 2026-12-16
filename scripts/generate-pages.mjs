import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { brandFilters } from './brand.mjs';
import { securityMeta } from './security-policy.mjs';
import { legalData } from '../legal-data.mjs';
import { legalPage } from './legal-page.mjs';
import { homePage } from './pages/home.mjs';
import { aboutPage } from './pages/about.mjs';
import { offerPage } from './pages/offer.mjs';
import { secondaryPage } from './pages/secondary.mjs';
import { contactConfirmation, contactSuccessPath, fieldLimits, honeypotField } from './contact.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'site-data.js'), 'utf8'), sandbox);
const site = sandbox.window.EXELIUM_SITE;
const escape = (text) => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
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
function protectPage(html, allowContact = false) {
  return html.replace(/\s*<meta\s+http-equiv="Content-Security-Policy"[^>]*>/gi, '').replace(/\s*<meta\s+name="referrer"[^>]*>/gi, '').replace(/\s*<svg class="logo-filter-defs"[\s\S]*?<\/svg>/g, '').replace('<meta charset="utf-8">', `<meta charset="utf-8">\n${securityMeta({ allowContact })}`).replace(/(<body[^>]*>)/, `$1\n${brandFilters()}`).replace(/^[\t ]+$/gm, "");
}
fs.writeFileSync(path.join(root, 'index.html'), protectPage(homePage(site), true));
fs.writeFileSync(path.join(root, 'qui-suis-je.html'), protectPage(aboutPage(site)));
for (const [key, s] of Object.entries(site.sectors)) fs.writeFileSync(path.join(root, s.file), protectPage(s.tier === 'ready' ? offerPage(site, key) : secondaryPage(site, key, localBusinessJsonLd(key)), true));
fs.writeFileSync(path.join(root, contactSuccessPath.slice(1)), protectPage(contactConfirmation(escape(site.brand))));
fs.writeFileSync(path.join(root, 'mentions-legales.html'), protectPage(legalPage(site)));
for (const name of ['home.html','services.html','about.html','contact.html','web.html','development.html','security.html','consulting.html']) {
  const location = path.join(root,name);
  fs.writeFileSync(location, protectPage(fs.readFileSync(location,'utf8')));
}
console.log('Pages des activités, mentions légales et protections statiques générées.');
