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

test('hero-images-on-home-and-offers', () => {
  assert.match(readPage('index.html'), /<canvas id="scene">/);
  assert.match(read('embleme.js'), /motion-paused/); // l'emblème suit la même pause
  for (const [name, image] of [['informatique.html', 'e-l-f02'], ['bois-de-chauffage.html', 'e-l-f04'], ['qui-suis-je.html', 'e-l-f00'], ['espaces-verts.html', 'photo-jardin-entretenu-600'], ['construction.html', 'photo-gros-oeuvre-600']]) {
    const fond = readPage(name).match(/<div class="hero-fond[^"]*" aria-hidden="true">[\s\S]*?<\/div>/);
    assert.ok(fond, `${name} : image de héros absente`);
    assert.match(fond[0], new RegExp(`src="img/${image}\\.webp"[\\s\\S]*alt=""`), name);
  }
});

// Suite complète des rendus : une image manquante ferait sauter l'animation.
test('emblem-frames-complete', () => {
  for (const cadre of ['l', 'p']) for (const [genre, total] of [['t', 81], ['o', 13], ['g', 12], ['b', 8], ['f', 6]]) for (let n = 0; n < total; n++) {
    const f = `img/e-${cadre}-${genre}${String(n).padStart(2, '0')}.webp`;
    assert.ok(fs.existsSync(path.join(root, f)), f);
  }
});

test('motion-toggle-present', () => {
  for (const name of mainPages) {
    assert.match(readPage(name), /<button id="motion-toggle" class="motion-toggle" type="button" aria-pressed="false">Animations : actives<\/button>/, name);
  }
  const app = read('app.js');
  assert.match(app, /motion-paused/);
  assert.match(app, /aria-pressed/);
  assert.match(read('motion.js'), /motion-paused/); // transition entre pages sautée en pause
});

test('reduced-motion-respected', () => {
  const theme = read('theme.css');
  const reduced = theme.match(/@media \(prefers-reduced-motion: reduce\) \{([\s\S]*?)\n\}/);
  assert.ok(reduced, 'bloc mouvement réduit absent de theme.css');
  assert.match(reduced[1], /animation: none !important/);
  assert.match(reduced[1], /transition: none !important/);
  assert.match(reduced[1], /\[data-reveal\]/);
  assert.match(read('embleme.js'), /prefers-reduced-motion: reduce/);
  assert.match(read('app.js'), /prefers-reduced-motion: reduce/);
  // Les animations au défilement ne sont actives que sans préférence de mouvement réduit.
  assert.match(read('motion.css'), /@media \(prefers-reduced-motion: no-preference\)/);
});

test('motion-css-local-only', () => {
  const css = read('motion.css');
  assert.doesNotMatch(css, /@import|url\(\s*["']?(?:https?:)?\/\//i);
  assert.doesNotMatch(css, /@font-face/);
});
