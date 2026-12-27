import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { readPage, root } from './helpers.mjs';
import { siteUrl } from '../scripts/pages/layout.mjs';

const pages = ['index', 'informatique', 'bois-de-chauffage', 'espaces-verts', 'construction', 'qui-suis-je'];

test('sitemap-matches-canonicals', () => {
  const listed = [...fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const canonicals = pages.map(p => readPage(`${p}.html`).match(/rel="canonical" href="([^"]+)"/)[1]);
  assert.deepEqual([...listed].sort(), [...canonicals].sort());
  assert.ok(canonicals.every(u => u.startsWith(siteUrl) && !u.endsWith('.html')));
  assert.ok(fs.readFileSync(path.join(root, 'robots.txt'), 'utf8').includes(`Sitemap: ${siteUrl}sitemap.xml`));
});

test('titles-unique-local-short', () => {
  const titles = pages.map(p => readPage(`${p}.html`).match(/<title>([^<]+)/)[1]);
  assert.equal(new Set(titles).size, pages.length);
  for (const t of titles) { assert.match(t, /Rennes/); assert.ok(t.length <= 75, `${t.length} : ${t}`); }
});

test('404-absolute-resources', () => {
  const html = readPage('404.html');
  assert.match(html, /name="robots" content="noindex"/);
  for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) assert.match(target, /^\//);
});

test('phone-on-every-form', () => {
  for (const p of pages.slice(0, 5)) assert.match(readPage(`${p}.html`), /name="phone" type="tel"/, p);
});
