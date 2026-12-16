import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { root, readPage } from './helpers.mjs';

const mainPages = ['index.html', 'informatique.html', 'bois-de-chauffage.html', 'espaces-verts.html', 'construction.html', 'qui-suis-je.html'];
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const allPages = fs.readdirSync(root).filter(name => name.endsWith('.html'));

test('motion-files-present-and-linked', () => {
  assert.ok(fs.existsSync(path.join(root, 'motion.js')));
  assert.ok(fs.existsSync(path.join(root, 'motion.css')));
  for (const name of mainPages) {
    const html = readPage(name);
    assert.match(html, /<script src="motion\.js" defer><\/script>/, name);
    assert.match(html, /<link rel="stylesheet" href="motion\.css">/, name);
  }
});

test('motion-files-published', () => {
  for (const file of ['scripts/build-netlify.mjs', 'scripts/serve.mjs']) {
    const source = read(file);
    assert.match(source, /'motion\.js'/, file);
    assert.match(source, /'motion\.css'/, file);
  }
});

test('no-inline-style-or-script', () => {
  for (const name of allPages) {
    const html = readPage(name);
    assert.doesNotMatch(html, /\sstyle\s*=/i, `${name} : attribut style`);
    assert.doesNotMatch(html, /<style\b/i, `${name} : bloc style`);
    for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (/type="application\/ld\+json"/.test(match[1])) continue;
      assert.match(match[1], /\bsrc="/, `${name} : script en ligne`);
      assert.equal(match[2].trim(), '', `${name} : contenu de script`);
    }
  }
});

test('hero-scenes-on-home-and-offers', () => {
  const home = readPage('index.html');
  assert.equal((home.match(/class="card-scene scene-canvas" data-scene aria-hidden="true"/g) || []).length, 2);
  assert.match(home, /class="hero-ambience" aria-hidden="true"/);
  assert.match(home, /class="entry-card tilt-card"/);
  for (const [name, scene] of [['informatique.html', 'informatique'], ['bois-de-chauffage.html', 'tree-dismantling'], ['espaces-verts.html', 'espaces-verts'], ['construction.html', 'construction']]) {
    const html = readPage(name);
    assert.match(html, /<figure class="hero-scene tilt-card" data-scene>/, name);
    assert.match(html, new RegExp(`class="sector-illustration illustration-${scene}"[^>]*aria-hidden="true"`), name);
    assert.match(html, /class="offer-card photo-card tilt-card"[^>]*data-reveal/, name);
  }
});

test('motion-toggle-present', () => {
  for (const name of mainPages) {
    assert.match(readPage(name), /<button id="motion-toggle" class="motion-toggle" type="button" aria-pressed="false">Animations : actives<\/button>/, name);
  }
  const app = read('app.js');
  assert.match(app, /motion-paused/);
  assert.match(app, /aria-pressed/);
  // motion.js suit la pause posée par app.js et met les scènes à l'arrêt.
  const motion = read('motion.js');
  assert.match(motion, /motion-paused/);
  assert.match(motion, /scene-offscreen/);
});

test('reduced-motion-respected', () => {
  const theme = read('theme.css');
  const reduced = theme.match(/@media \(prefers-reduced-motion: reduce\) \{([\s\S]*?)\n\}/);
  assert.ok(reduced, 'bloc mouvement réduit absent de theme.css');
  assert.match(reduced[1], /animation: none !important/);
  assert.match(reduced[1], /transition: none !important/);
  assert.match(reduced[1], /\[data-reveal\]/);
  assert.match(reduced[1], /\.tilt-card:hover/);
  const motion = read('motion.js');
  assert.match(motion, /prefers-reduced-motion: reduce/);
  assert.match(motion, /reducedMotion\.matches/);
  assert.match(read('app.js'), /prefers-reduced-motion: reduce/);
  // Les animations au défilement ne sont actives que sans préférence de mouvement réduit.
  assert.match(read('motion.css'), /@media \(prefers-reduced-motion: no-preference\)/);
});

test('motion-css-local-only', () => {
  const css = read('motion.css');
  assert.doesNotMatch(css, /@import|url\(\s*["']?(?:https?:)?\/\//i);
  assert.doesNotMatch(css, /@font-face/);
});
