import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { validateContactPreview } from '../scripts/contact.mjs';
import { readPage } from './helpers.mjs';

const html = readPage('index.html');
const cards = [...html.matchAll(/<a\b[^>]*class="[^"]*\bentry-card\b[^"]*"[^>]*>[\s\S]*?<\/a>/g)].map(m => m[0]);

test('home-two-entries', () => {
  assert.equal(cards.length, 2);
  assert.match(cards[0], /href="informatique\.html"/);
  assert.match(cards[1], /href="bois-de-chauffage\.html"/);
  assert.match(cards[0], /Entreprise/);
  assert.match(cards[1], /Particulier/);
});

test('home-secondary-links', () => {
  const block = html.match(/<(\w+)\b[^>]*class="[^"]*\bother-activities\b[^"]*"[\s\S]*?<\/\1>/);
  assert.ok(block, 'bloc .other-activities absent');
  assert.match(block[0], /href="espaces-verts\.html"/);
  assert.match(block[0], /href="construction\.html"/);
});

test('home-trust', () => {
  assert.match(html, /href="qui-suis-je\.html"/);
  assert.match(html, /Ille-et-Vilaine \(35\)/);
});

test('home-not-a-copy', () => {
  assert.doesNotMatch(html, /hero-title[\s\S]{0,300}Le numérique/);
  assert.match(html, /Des outils numériques pour les pros\. Du bois de chauffage pour chez vous\./);
  assert.match(html, /name="contact-accueil"/);
});

test('home-embleme', () => {
  const decor = html.match(/<div class="decor" aria-hidden="true">[\s\S]*?<\/div>/)[0];
  assert.match(decor, /<canvas id="scene">/);
  assert.match(decor, /<source[^>]*srcset="img\/e-p-f00\.webp"><img[^>]*src="img\/e-l-f00\.webp"[^>]*alt=""/); // image fixe sans script
  assert.deepEqual([...html.matchAll(/data-vue="(\w+)"/g)].map(m => m[1]), ['accueil', 'logiciel', 'auto', 'web', 'bois', 'demande']);
});

test('home-guided-form', async () => {
  const post = fields => {
    const body = Buffer.from(new URLSearchParams({ 'form-name': 'contact-accueil', website: '', ...fields }).toString());
    return validateContactPreview(Object.assign(Readable.from([body]), { headers: { 'content-type': 'application/x-www-form-urlencoded', 'content-length': String(body.length) } }));
  };
  const base = { service: 'Site web', details: 'Je pars de zéro', name: 'Test', email: 'test@example.com' };
  assert.equal(await post(base), 303);
  assert.equal(await post({ ...base, service: '' }), 422);
  assert.equal(await post({ ...base, email: 'invalide' }), 422);
  // sans JavaScript, toutes les étapes et le bouton d'envoi restent visibles
  assert.doesNotMatch(html, /class="etape"[^>]*hidden/);
  assert.match(html, /<button class="button button-primary form-submit" type="submit">/);
});
