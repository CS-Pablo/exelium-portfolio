import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = fs.readdirSync(root).filter(name => name.endsWith('.html'));
const errors = [];
let links = 0;
for (const name of files) {
  const content = fs.readFileSync(path.join(root, name), 'utf8');
  if (!/<html\b[^>]*lang="fr"/.test(content)) errors.push(`${name} : langue absente`);
  if (!/<title>[^<]+<\/title>/.test(content)) errors.push(`${name} : titre absent`);
  for (const match of content.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = match[1];
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(target)) continue;
    links++;
    const [filePart, fragment] = target.split('#');
    const destination = path.resolve(root, filePart.replace(/^\//, '') || name);
    if (!fs.existsSync(destination)) { errors.push(`${name} : cible absente ${target}`); continue; }
    if (fragment && destination.endsWith('.html')) {
      const body = fs.readFileSync(destination, 'utf8');
      if (!body.includes(`id="${fragment}"`)) errors.push(`${name} : ancre absente ${target}`);
    }
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`${files.length} pages, ${links} liens et ressources internes vérifiés.`);
