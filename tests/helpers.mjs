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
