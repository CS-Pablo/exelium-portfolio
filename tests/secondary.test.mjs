import test from 'node:test';
import assert from 'node:assert/strict';
import { readPage } from './helpers.mjs';

const secondary = ['espaces-verts.html', 'construction.html'];

test('secondary-pages', () => {
  for (const name of secondary) {
    const html = readPage(name);
    assert.match(html, /id="prestations"/, name);
    assert.match(html, /id="contact"/, name);
    assert.doesNotMatch(html, /sticky-actions/, name);
    assert.doesNotMatch(html, /class="price-block"/, name);
  }
});

test('bois-left-espaces-verts', () => {
  const html = readPage('espaces-verts.html');
  assert.doesNotMatch(html, /<h3>Bois de chauffage<\/h3>/);
  assert.match(html, /href="bois-de-chauffage\.html"/);
});

test('espaces-verts-keeps-local-business', () => {
  assert.match(readPage('espaces-verts.html'), /"@type":"LocalBusiness"/);
});

test('legacy-urls', () => {
  for (const name of ['home', 'services', 'about', 'contact', 'web', 'development', 'security', 'consulting']) {
    assert.match(readPage(`${name}.html`), /http-equiv="refresh"/, name);
  }
  assert.match(readPage('about.html'), /url=qui-suis-je\.html/);
  assert.doesNotMatch(readPage('services.html'), /#prestations|#approche/);
});
