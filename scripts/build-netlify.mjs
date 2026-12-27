import { copyFileSync, readdirSync, lstatSync, mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { securityHeaders } from './security-policy.mjs';
import { photoFiles } from './photos.mjs';
import { contactSuccessPath } from './contact.mjs';
import './generate-pages.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
const files = [
  'index.html', 'informatique.html', 'bois-de-chauffage.html', 'espaces-verts.html', 'construction.html',
  contactSuccessPath.slice(1), '404.html', 'mentions-legales.html', 'qui-suis-je.html', 'home.html', 'services.html', 'about.html', 'contact.html',
  'web.html', 'development.html', 'security.html', 'consulting.html',
  'app.js', 'motion.js', 'accueil.js', 'embleme.js', 'heros.js', 'site-data.js', 'theme.css', 'motion.css', 'accueil.css',
  'fonts/geist.woff2', 'fonts/OFL-Geist.txt',
  'img/partage.jpg', ...readdirSync(path.join(root, 'img')).filter(f => /^e-[lp]-[a-z]\d\d\.webp$/.test(f)).map(f => `img/${f}`),
  'favicon.ico', 'robots.txt', 'sitemap.xml',
  'img/logo.png', 'img/univers-informatique.jpg', 'img/univers-espaces-verts.jpg',
  'img/univers-construction.jpg',
  ...photoFiles,
];

const staging = mkdtempSync(path.join(root, 'dist-netlify-'));
try {
  if (!lstatSync(path.join(root, 'img')).isDirectory()) throw new Error('Dossier img non régulier');
  for (const folder of ['img', 'fonts']) mkdirSync(path.join(staging, folder));
  for (const relativePath of files) {
    const source = path.join(root, relativePath);
    if (!lstatSync(source).isFile()) throw new Error(`Fichier public non régulier : ${relativePath}`);
    copyFileSync(source, path.join(staging, relativePath));
  }
  const headers = Object.entries(securityHeaders()).map(([name, value]) => `  ${name}: ${value}`);
  writeFileSync(path.join(staging, '_headers'), ['/*', ...headers, ''].join('\n'));
  rmSync(output, { recursive: true, force: true });
  renameSync(staging, output);
  console.log(`Dossier Netlify préparé avec ${files.length} fichiers publics et les en-têtes HTTP.`);
} finally {
  rmSync(staging, { recursive: true, force: true });
}
