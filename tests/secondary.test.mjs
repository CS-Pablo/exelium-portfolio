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

test('local-business-jsonld-on-home-only', () => {
  const m = readPage('index.html').match(/<script type="application\/ld\+json">([^<]*)<\/script>/);
  assert.ok(m);
  const d = JSON.parse(m[1]);
  assert.equal(d['@type'], 'LocalBusiness');
  assert.equal(d.name, 'EXELIUM CORP.');
  assert.equal(d.url, 'https://exe-porfolio.netlify.app/');
  assert.equal(d.address.postalCode, '35000');
  assert.equal(d.address.addressLocality, 'Rennes');
  assert.match(d.address.streetAddress, /^53 quai de la Prévalaye$/);
  assert.equal(d.identifier.value, '98536954500019');
  assert.doesNotMatch(readPage('espaces-verts.html'), /ld\+json/);
});

test('legacy-urls', () => {
  for (const name of ['home', 'services', 'about', 'contact', 'web', 'development', 'security', 'consulting']) {
    assert.match(readPage(`${name}.html`), /http-equiv="refresh"/, name);
  }
  assert.match(readPage('about.html'), /url=qui-suis-je\.html/);
  assert.doesNotMatch(readPage('services.html'), /#prestations|#approche/);
});
