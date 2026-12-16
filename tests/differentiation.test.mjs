import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadSite, readPage, root } from './helpers.mjs';
import { commitmentsSection, lotsSection } from '../scripts/components.mjs';
import { legalData } from '../legal-data.mjs';

const site = loadSite();
const emptyCommitments = { responseDelay: null, proposalDelay: null, proposalFree: null, availability: '', zones: [], ownership: '', backup: '', maintenanceScope: '' };
const generated = ['index.html', 'informatique.html', 'bois-de-chauffage.html', 'espaces-verts.html', 'construction.html', 'qui-suis-je.html', 'mentions-legales.html'];
const visibleText = html => html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ');

test('commitments-defaults-empty', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(site.commitments)), emptyCommitments);
  assert.deepEqual(JSON.parse(JSON.stringify(site.sectors.bois.lots)), []);
});

test('commitments-absent-when-empty', () => {
  assert.equal(commitmentsSection(emptyCommitments), '');
  assert.equal(commitmentsSection(undefined), '');
  assert.equal(commitmentsSection({ ...emptyCommitments, availability: '   ', zones: [{ commune: '', mode: 'retrait' }] }), '');
  for (const name of ['informatique.html', 'bois-de-chauffage.html', 'espaces-verts.html', 'construction.html']) {
    const html = readPage(name);
    assert.doesNotMatch(html, /Engagements écrits|commitments-section/, name);
  }
});

test('commitments-render-filled-fields-only', () => {
  const html = commitmentsSection({ ...emptyCommitments, responseDelay: 2, zones: [{ commune: 'Commune A', mode: 'livraison' }] });
  assert.match(html, /<h2 id="commitments-title"[^>]*>Engagements écrits<\/h2>/);
  assert.match(html, /<dl class="commitments-list"/);
  assert.match(html, /<dt>Délai de réponse<\/dt><dd>2 jours ouvrés<\/dd>/);
  assert.match(html, /<dt>Zones d’intervention<\/dt><dd><ul class="commitment-zones"><li>Commune A <span>\(livraison\)<\/span><\/li><\/ul>/);
  for (const absent of ['Délai de proposition écrite', 'Disponibilité', 'Propriété du code', 'Sauvegardes', 'Périmètre de la maintenance']) {
    assert.ok(!html.includes(absent), absent);
  }
  const one = commitmentsSection({ ...emptyCommitments, proposalDelay: 1, proposalFree: true });
  assert.match(one, /<dd>1 jour ouvré, sans frais<\/dd>/);
  assert.match(commitmentsSection({ ...emptyCommitments, backup: '<b>' }), /&lt;b&gt;/);
});

test('lots-absent-when-empty', () => {
  assert.equal(lotsSection([]), '');
  assert.equal(lotsSection(undefined), '');
  assert.doesNotMatch(readPage('bois-de-chauffage.html'), /Lots disponibles|lots-section/);
});

test('lots-render-without-moisture-claims', () => {
  const lot = { species: 'Essence A', length: '33 cm', unit: 'stère', dryingStart: '2026-03-01', quantity: '4', humidity: null, availability: 'Retrait' };
  const html = lotsSection([lot]);
  assert.match(html, /<h2 id="lots-title"[^>]*>Lots disponibles<\/h2>/);
  assert.match(html, /<dd>Humidité non mesurée<\/dd>/);
  assert.match(html, /01\/03\/2026/);
  const measured = lotsSection([{ ...lot, humidity: { value: 18, date: '2026-11-02', method: 'humidimètre à pointes' } }]);
  assert.match(measured, /18 % mesurée le 02\/11\/2026 \(humidimètre à pointes\)/);
  assert.doesNotMatch(measured, /Humidité non mesurée/);
  for (const out of [html, measured]) assert.doesNotMatch(visibleText(out), /\bsecs?\b|\bsèches?\b|prêt à brûler/i);
});

test('header-phone-desktop-only', () => {
  assert.equal(legalData.contact.phoneConfirmedByOwner, true);
  const css = fs.readFileSync(path.join(root, 'theme.css'), 'utf8');
  assert.match(css, /\.header-phone \{ display: none; \}/);
  assert.match(css, /@media \(min-width: 900px\) \{[\s\S]*?\.header-phone \{[\s\S]*?display: inline-flex/);
  for (const name of generated.filter(n => n !== 'mentions-legales.html')) {
    const header = readPage(name).match(/<header class="site-header">[\s\S]*?<\/header>/)[0];
    assert.match(header, new RegExp(`<a class="header-phone" href="tel:${legalData.contact.phoneHref.replace('+', '\\+')}" aria-label="Appeler le [^"]+">`), name);
  }
});

test('footer-identity', () => {
  for (const name of generated) {
    const footer = readPage(name).match(/<footer[\s\S]*?<\/footer>/)[0];
    assert.ok(footer.includes(`SIRET ${legalData.owner.headOfficeSiret}`), name);
    assert.ok(footer.includes(legalData.owner.legalForm), name);
    assert.doesNotMatch(footer, /annuaire-entreprises|data\.gouv/, name);
  }
});

// La page légale signale volontairement ses points ouverts (« À compléter : ») ; elle est exclue ici.
test('no-placeholder-text', () => {
  for (const name of generated.filter(n => n !== 'mentions-legales.html')) {
    const text = visibleText(readPage(name));
    assert.doesNotMatch(text, /à compléter|TODO|\[|\bnull\b|\bundefined\b/i, name);
  }
});
