import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSite, readPage } from './helpers.mjs';
import { aboutPage } from '../scripts/pages/about.mjs';

test('about-page', () => {
  const html = readPage('qui-suis-je.html');
  for (const s of ['Cyril Sauron', 'Ille-et-Vilaine (35)', 'EI SAURON CYRIL', '98536954500019', 'Entrepreneur individuel']) {
    assert.ok(html.includes(s), s);
  }
  assert.match(html, /href="informatique\.html"/);
  assert.match(html, /href="bois-de-chauffage\.html"/);
  assert.match(html, /id="contact"/);
  assert.match(html, /href="index\.html#contact"/);
  assert.doesNotMatch(html, /<form/);
  assert.match(html, /<h1[^>]*>Un interlocuteur unique, à Rennes\./);
});

test('about-no-invented-bio', () => {
  const html = readPage('qui-suis-je.html');
  assert.doesNotMatch(html, /class="about-story"/);
  assert.doesNotMatch(html, /class="about-photo"/);
  assert.doesNotMatch(html, /\bnull\b|undefined/);
});

test('about-renders-provided-content', () => {
  const site = loadSite();
  site.about.photo = { src: 'assets/portrait.jpg', alt: 'Portrait de Cyril Sauron' };
  site.about.text = 'Texte fourni par le titulaire.';
  const html = aboutPage(site);
  assert.match(html, /class="about-photo"/);
  assert.match(html, /src="assets\/portrait\.jpg"/);
  assert.match(html, /class="about-story"/);
  assert.match(html, /Texte fourni par le titulaire\./);
});
