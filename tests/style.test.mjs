import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { root, contrastRatio } from './helpers.mjs';

const pages = fs.readdirSync(root).filter(name => name.endsWith('.html'));
const readTheme = () => fs.readFileSync(path.join(root, 'theme.css'), 'utf8');

test('single-stylesheet', () => {
  assert.ok(pages.length > 10);
  for (const name of pages) {
    const html = fs.readFileSync(path.join(root, name), 'utf8');
    assert.doesNotMatch(html, /styles\.css|enhancements\.css|refresh2027\.css/, name);
    assert.match(html, /<link rel="stylesheet" href="theme\.css">/, name);
  }
});

test('focus-and-motion-css', () => {
  const css = readTheme();
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /\.motion-paused/);
});

test('sticky-mobile-only', () => {
  const css = readTheme();
  const media = css.match(/@media \(max-width: 767px\) \{([\s\S]*?)\n\}/);
  assert.ok(media, 'média mobile absent');
  assert.match(media[1], /\.sticky-actions/);
  const outside = css.replace(media[0], '');
  assert.match(outside, /\.sticky-actions \{ display: none/);
});

test('contrast', () => {
  assert.ok(contrastRatio('#0a1a28', '#f3f6f9') >= 4.5);
  const css = readTheme();
  for (const [sector, accent] of Object.entries({ informatique: '#0b6cae', bois: '#a8480f', 'espaces-verts': '#2f7d4f', construction: '#8a6a2a', home: '#0b4a78' })) {
    assert.ok(css.includes(`body[data-sector="${sector}"] { --accent: ${accent}`), sector);
    assert.ok(contrastRatio(accent, '#ffffff') >= 4.5, `${sector} ${contrastRatio(accent, '#ffffff')}`);
  }
});

test('theme-color', () => {
  for (const name of ['index.html', 'informatique.html', 'bois-de-chauffage.html', 'espaces-verts.html', 'construction.html', 'qui-suis-je.html', 'mentions-legales.html']) {
    assert.match(fs.readFileSync(path.join(root, name), 'utf8'), /<meta name="theme-color" content="#062c4c">/, name);
  }
});
