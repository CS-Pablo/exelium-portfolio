import test from 'node:test';
import assert from 'node:assert/strict';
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

test('home-hero-visual', () => {
  const hero = html.match(/<section class="hero home-hero[\s\S]*?<\/section>/)[0];
  assert.match(hero, /class="hero-visual home-visual"/);
  const imgs = [...hero.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  assert.equal(imgs.length, 2);
  for (const img of imgs) {
    assert.match(img, /alt="[^"]{8,}"/);
    assert.match(img, /loading="eager"/);
  }
  assert.match(hero, /<figcaption>[\s\S]*Informatique<\/figcaption>/);
  assert.match(hero, /<figcaption>[\s\S]*Bois de chauffage<\/figcaption>/);
});
