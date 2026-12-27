import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { brandFilters } from './brand.mjs';
import { securityMeta } from './security-policy.mjs';
import { legalData } from '../legal-data.mjs';
import { legalPage } from './legal-page.mjs';
import { pageUrl, siteUrl } from './pages/layout.mjs';
import { homePage } from './pages/home.mjs';
import { aboutPage } from './pages/about.mjs';
import { offerPage } from './pages/offer.mjs';
import { secondaryPage } from './pages/secondary.mjs';
import { contactConfirmation, contactSuccessPath, notFoundPage } from './contact.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'site-data.js'), 'utf8'), sandbox);
const site = sandbox.window.EXELIUM_SITE;
const escape = (text) => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function localBusinessJsonLd() {
  const o = legalData.owner;
  const a = o.addressParts;
  const data = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness',
    name: site.brand, legalName: o.displayName, description: site.home.lead.replace(/<[^>]+>/g, ''),
    url: siteUrl,
    email: legalData.contact.email, telephone: legalData.contact.phoneHref,
    address: { '@type': 'PostalAddress', streetAddress: a.street, postalCode: a.postalCode, addressLocality: a.locality, addressCountry: a.country },
    areaServed: { '@type': 'AdministrativeArea', name: 'Ille-et-Vilaine' },
    identifier: { '@type': 'PropertyValue', propertyID: 'SIRET', value: o.headOfficeSiret }
  };
  return `\n  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}
function protectPage(html, allowContact = false) {
  return html.replace(/\s*<meta\s+http-equiv="Content-Security-Policy"[^>]*>/gi, '').replace(/\s*<meta\s+name="referrer"[^>]*>/gi, '').replace(/\s*<svg class="logo-filter-defs"[\s\S]*?<\/svg>/g, '').replace('<meta charset="utf-8">', `<meta charset="utf-8">\n${securityMeta({ allowContact })}`).replace(/(<body[^>]*>)/, `$1\n${brandFilters()}`).replace(/^[\t ]+$/gm, "");
}
fs.writeFileSync(path.join(root, 'index.html'), protectPage(homePage(site, localBusinessJsonLd()), true));
fs.writeFileSync(path.join(root, 'qui-suis-je.html'), protectPage(aboutPage(site)));
for (const [key, s] of Object.entries(site.sectors)) fs.writeFileSync(path.join(root, s.file), protectPage(s.tier === 'ready' ? offerPage(site, key) : secondaryPage(site, key), true));
fs.writeFileSync(path.join(root, contactSuccessPath.slice(1)), protectPage(contactConfirmation(escape(site.brand))));
fs.writeFileSync(path.join(root, '404.html'), protectPage(notFoundPage(escape(site.brand))));
const indexed = ['index.html', ...Object.values(site.sectors).map(s => s.file), 'qui-suis-je.html'];
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map(f => `  <url><loc>${pageUrl(f)}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nDisallow:\n\nSitemap: ${siteUrl}sitemap.xml\n`);
fs.writeFileSync(path.join(root, 'mentions-legales.html'), protectPage(legalPage(site)));
for (const name of ['home.html','services.html','about.html','contact.html','web.html','development.html','security.html','consulting.html']) {
  const location = path.join(root,name);
  fs.writeFileSync(location, protectPage(fs.readFileSync(location,'utf8')));
}
console.log('Pages des activités, mentions légales et protections statiques générées.');
