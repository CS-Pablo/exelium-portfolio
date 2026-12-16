import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Exécute site-data.js comme scripts/generate-pages.mjs et renvoie l'objet du site. */
export function loadSite() {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'site-data.js'), 'utf8'), sandbox);
  return sandbox.window.EXELIUM_SITE;
}

/** Lit un HTML généré à la racine du dépôt. */
export function readPage(name) {
  return fs.readFileSync(path.join(root, name), 'utf8');
}

/** Rapport de contraste WCAG 2.x entre deux couleurs hexadécimales #rrggbb. */
export function contrastRatio(hexA, hexB) {
  const lum = (hex) => {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [hi, lo] = [lum(hexA), lum(hexB)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}
