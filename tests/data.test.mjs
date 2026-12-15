import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadSite, readPage, root } from './helpers.mjs';
import { when } from '../scripts/components.mjs';

const site = loadSite();

test('ready-and-secondary-tiers', () => {
  const ready = Object.entries(site.sectors).filter(([, s]) => s.tier === 'ready').map(([k]) => k);
  assert.deepEqual(ready, ['informatique', 'bois']);
  assert.equal(site.sectors['espaces-verts'].tier, 'secondary');
  assert.equal(site.sectors.construction.tier, 'secondary');
});

test('no-invented-facts', () => {
  for (const [key, s] of Object.entries(site.sectors)) {
    assert.equal(s.price, null, `${key}.price`);
    assert.equal(s.steps.length, 3, `${key}.steps`);
    s.steps.forEach((step, i) => assert.equal(step.delay, null, `${key}.steps[${i}].delay`));
    assert.equal(s.proofs.length, 0, `${key}.proofs`);
    assert.equal(s.testimonials.length, 0, `${key}.testimonials`);
  }
  assert.equal(site.about.photo, null);
  assert.equal(site.about.text, null);
  assert.equal(site.about.zone, 'Ille-et-Vilaine (35)');
});

test('when-skips-empty', () => {
  const f = () => 'rendu';
  for (const empty of [null, undefined, '', []]) assert.equal(when(empty, f), '');
  assert.equal(when('x', v => v + '!'), 'x!');
});

test('no-placeholder-leak', () => {
  const pages = fs.readdirSync(root).filter(n => n.endsWith('.html'));
  assert.ok(pages.length > 0);
  for (const name of pages) {
    const text = readPage(name);
    assert.doesNotMatch(text, /\bnull\b/, `${name} contient null`);
    assert.doesNotMatch(text, /\bundefined\b/, `${name} contient undefined`);
    assert.doesNotMatch(text, /\bNaN\b/, `${name} contient NaN`);
    assert.doesNotMatch(text, /partir de\s*(€|<)/, `${name} contient un prix vide`);
  }
});
