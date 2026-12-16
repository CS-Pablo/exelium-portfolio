import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { readPage, root } from './helpers.mjs';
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
  assert.ok(fields.length <= 4, `${fields.length} champs visibles`);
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
