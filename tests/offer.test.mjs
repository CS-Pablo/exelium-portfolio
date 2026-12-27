import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { readPage, root, loadSite } from './helpers.mjs';
import { photos } from '../scripts/photos.mjs';
import { priceBlock } from '../scripts/components.mjs';

const pages = ['informatique.html', 'bois-de-chauffage.html'];

test('offer-structure', () => {
  for (const name of pages) {
    const html = readPage(name);
    const order = ['id="offre"', 'id="etapes"', 'id="contact"'].map(marker => html.indexOf(marker));
    assert.ok(order.every(i => i >= 0), `${name} : section manquante`);
    assert.deepEqual([...order].sort((a, b) => a - b), order, `${name} : ordre des sections`);
    assert.equal((html.match(/class="step"/g) || []).length, 3, `${name} : trois étapes`);
  }
});

test('price-hidden-when-null', () => {
  for (const name of pages) assert.doesNotMatch(readPage(name), /class="price-block"/);
});

test('price-shown-when-set', () => {
  const html = priceBlock({ label: 'Le stère', amount: '80', unit: '€' });
  assert.match(html, /80/);
  assert.match(html, /€/);
  assert.equal(priceBlock(null), '');
});

test('bois-form-netlify', () => {
  const html = readPage('bois-de-chauffage.html');
  for (const marker of ['name="contact-bois"', 'data-netlify="true"', 'method="post"', 'action="/demande-recue.html"', 'name="website"']) {
    assert.ok(html.toLowerCase().includes(marker.toLowerCase()), marker);
  }
  const form = html.match(/<form\b[^>]*name="contact-bois"[\s\S]*?<\/form>/)[0];
  const fields = [...form.matchAll(/<(input|select|textarea)\b[^>]*>/g)]
    .map(m => m[0]).filter(tag => !/name="website"/.test(tag) && !/type="hidden"/.test(tag));
  const required = fields.filter(tag => /\srequired\b/.test(tag));
  assert.deepEqual(required.map(tag => tag.match(/name="([^"]+)"/)[1]), ['name', 'email', 'location']);
  for (const name of ['phone', 'quantity', 'length', 'delivery', 'message']) assert.ok(fields.some(tag => tag.includes(`name="${name}"`)), name);
  assert.match(form, /maxlength=/);
});

test('sticky-bar', () => {
  for (const name of pages) {
    const html = readPage(name);
    const bar = html.match(/<div class="sticky-actions"[\s\S]*?<\/div>/);
    assert.ok(bar, `${name} : barre absente`);
    assert.match(bar[0], /href="tel:\+33751014594"/);
    assert.match(bar[0], /href="#contact"/);
  }
});

test('sticky-bar-hidden-near-contact', () => {
  const js = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  assert.match(js, /sticky-actions/);
  assert.match(js, /is-hidden/);
  assert.match(js, /toggleAttribute\('inert'/);
});

test('bois-photo-alt', () => {
  const html = readPage('bois-de-chauffage.html');
  assert.doesNotMatch(html, /Outils de jardinage/);
  assert.match(html, /Rondins de bois empilés/);
});

test('no-null-leak-offer', () => {
  for (const name of pages) assert.doesNotMatch(readPage(name), /\bnull\b|\bundefined\b/);
});

const photoCards = (html) => [...html.matchAll(/<li class="offer-card photo-card[^"]*"[\s\S]*?<\/li>\s*(?=<li class="offer-card|<\/ul>)/g)].map(m => m[0]);

test('offer-photo-cards', () => {
  const site = loadSite();
  for (const [name, key] of [['informatique.html', 'informatique'], ['bois-de-chauffage.html', 'bois'], ['espaces-verts.html', 'espaces-verts'], ['construction.html', 'construction']]) {
    const html = readPage(name);
    const cards = photoCards(html);
    assert.ok(cards.length >= site.sectors[key].services.length, `${name} : ${cards.length} cartes`);
    assert.ok(cards.length >= 2, `${name} : une carte seule`);
    for (const card of cards) {
      const img = card.match(/<img\b[^>]*>/);
      assert.ok(img, `${name} : carte sans photo`);
      const alt = img[0].match(/alt="([^"]*)"/)?.[1];
      assert.ok(alt && alt.length > 8, `${name} : alt manquant`);
      assert.ok(Object.values(photos).some(p => p.alt === alt), `${name} : alt hors de photos.mjs`);
    }
    for (const s of site.sectors[key].services) {
      assert.ok(html.includes(`data-service="${s.id}"`), `${name} : détail ${s.id}`);
      assert.ok(html.includes(`data-photo="${s.photo}"`), `${name} : photo ${s.photo}`);
    }
    assert.match(html, /<dialog id="service-dialog" class="service-dialog" aria-labelledby="dialog-title">/, name);
  }
});

test('bois-card-not-alone', () => {
  const html = readPage('bois-de-chauffage.html');
  assert.match(html, /class="offer-list photo-grid photo-grid-2"/);
  assert.match(html, /data-photo="bois-empile"/);
});
