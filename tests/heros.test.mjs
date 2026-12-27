import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { readPage } from './helpers.mjs';

test('hero-loops-linked', () => {
  for (const [page, genre] of [['informatique.html', 'g'], ['bois-de-chauffage.html', 'b'], ['qui-suis-je.html', 'o']]) {
    assert.match(readPage(page), new RegExp(`data-boucle="${genre}"`), page);
    assert.match(readPage(page), /<script src="heros\.js" defer>/, page);
  }
});

function lancer({ reduit = false, pause = false } = {}) {
  const etat = { charges: 0, dessins: 0, attente: [], classes: new Set(pause ? ['motion-paused'] : []) };
  const toile = { classList: { add() {}, remove() {} }, getContext: () => ({ drawImage() { etat.dessins++; } }) };
  class Image { naturalWidth = 1920; naturalHeight = 1080; set src(_) { etat.charges++; } async decode() {} }
  vm.runInNewContext(fs.readFileSync(new URL('../heros.js', import.meta.url), 'utf8'), {
    navigator: {}, Image, addEventListener() {},
    matchMedia: q => ({ matches: reduit && q.includes('reduced'), addEventListener() {} }),
    requestAnimationFrame: f => etat.attente.push(f),
    IntersectionObserver: class { observe() {} },
    MutationObserver: class { constructor(f) { etat.changer = f; } observe() {} },
    document: { hidden: false, readyState: 'complete', addEventListener() {}, createElement: () => toile,
      querySelector: () => ({ dataset: { boucle: 'g' }, append() {} }),
      documentElement: { classList: { contains: c => etat.classes.has(c) } } },
  });
  etat.avancer = async n => { for (let i = 1; i <= n; i++) { await new Promise(setImmediate); etat.attente.splice(0).forEach(f => f(i * 40)); } };
  return etat;
}

test('hero-loop-stops-on-pause-and-resumes', async () => {
  const e = lancer(); await e.avancer(5);
  assert.ok(e.dessins > 0);
  e.classes.add('motion-paused'); e.changer(); await e.avancer(2);
  const fige = e.dessins; await e.avancer(5);
  assert.equal(e.dessins, fige); assert.equal(e.attente.length, 0);
  e.classes.clear(); e.changer(); await e.avancer(3);
  assert.ok(e.dessins > fige);
});

test('hero-loop-loads-nothing-when-still', async () => {
  for (const o of [{ reduit: true }, { pause: true }]) { const e = lancer(o); await e.avancer(3); assert.equal(e.charges, 0); assert.equal(e.dessins, 0); }
});
