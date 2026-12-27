import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { securityHeaders } from './security-policy.mjs';
import { contactSuccessPath, renderContactPreview, validateContactPreview } from './contact.mjs';

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicAssets = new Set([
  'app.js', 'motion.js', 'accueil.js', 'embleme.js', 'heros.js', 'site-data.js', 'theme.css', 'motion.css', 'accueil.css', 'favicon.ico', 'robots.txt', 'sitemap.xml',
  'fonts/geist.woff2', 'fonts/OFL-Geist.txt'
]);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.avif': 'image/avif', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8'
};

function isPublicPath(relative) {
  return publicAssets.has(relative) ||
    /^[a-z0-9][a-z0-9_-]*\.html$/i.test(relative) ||
    /^img\/[a-z0-9][a-z0-9_.-]*\.(?:jpg|jpeg|png|svg|webp|avif|gif|ico)$/i.test(relative);
}

/** Exporte un serveur non démarré pour permettre les tests sur un port éphémère. */
export function createSiteServer({ directory = siteRoot, previewContact = false } = {}) {
  const realRoot = fs.realpathSync(directory);
  const server = http.createServer(async (request, response) => {
    const finish = (status, message, headers = {}) => {
      const body = Buffer.from(message, 'utf8');
      response.writeHead(status, {
        ...securityHeaders(), 'Cache-Control': 'no-store',
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Length': body.length, ...headers
      });
      response.end(request.method === 'HEAD' ? undefined : body);
    };

    if (previewContact && request.method === 'POST' && request.url === contactSuccessPath) {
      const localOrigin = `http://127.0.0.1:${server.address().port}`;
      const fromPreview = request.headers.origin === localOrigin ||
        (request.headers.origin === 'null' && request.headers['sec-fetch-site'] === 'same-origin');
      if (!fromPreview) {
        finish(403, 'Requête refusée');
        return;
      }
      try {
        const status = await validateContactPreview(request);
        if (status === 303) finish(status, '', { Location: contactSuccessPath });
        else finish(status, 'Vérifiez les champs avant de réessayer.');
      } catch {
        if (!response.destroyed) finish(400, 'Requête interrompue.');
      }
      return;
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      finish(405, 'Méthode non autorisée', { Allow: 'GET, HEAD' });
      return;
    }

    try {
      // URL.pathname normaliserait /../ avant le contrôle : lire le chemin brut.
      const target = request.url || '/';
      if (!target.startsWith('/') || target.startsWith('//')) {
        finish(400, 'Requête invalide');
        return;
      }
      const rawPath = target.split('?')[0];
      const pathname = decodeURIComponent(rawPath);
      if (/[\u0000-\u001f\u007f\\#]/.test(pathname) ||
          /%(?:2f|5c)/i.test(rawPath) ||
          pathname.slice(1).split('/').some(part => part.startsWith('.'))) {
        finish(404, 'Page introuvable');
        return;
      }

      const relative = pathname === '/' ? 'index.html' : pathname.slice(1);
      if (!isPublicPath(relative)) {
        finish(404, 'Page introuvable');
        return;
      }
      // realpath vérifie aussi la destination des liens symboliques/jonctions.
      const file = fs.realpathSync(path.resolve(realRoot, relative));
      const fromRoot = path.relative(realRoot, file);
      if (!fromRoot || fromRoot === '..' || fromRoot.startsWith(`..${path.sep}`) || path.isAbsolute(fromRoot)) {
        finish(404, 'Page introuvable');
        return;
      }
      if (!isPublicPath(fromRoot.split(path.sep).join('/'))) {
        finish(404, 'Page introuvable');
        return;
      }
      const stat = fs.statSync(file);
      if (!stat.isFile()) {
        finish(404, 'Page introuvable');
        return;
      }
      const htmlPreview = previewContact && path.extname(relative) === '.html';
      const contents = htmlPreview ? Buffer.from(renderContactPreview(fs.readFileSync(file, 'utf8'))) :
        (request.method === 'HEAD' ? undefined : fs.readFileSync(file));
      response.writeHead(200, {
        ...securityHeaders(), 'Cache-Control': 'no-store',
        'Content-Type': types[path.extname(relative).toLowerCase()],
        'Content-Length': contents?.length ?? stat.size
      });
      response.end(request.method === 'HEAD' ? undefined : contents);
    } catch (error) {
      if (error instanceof URIError) finish(400, 'Requête invalide');
      else finish(404, 'Page introuvable');
    }
  });
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT || 4173);
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('PORT invalide');
  const server = createSiteServer({ previewContact: true });
  server.listen(port, '127.0.0.1', () => {
    console.log(`Exelium : http://127.0.0.1:${server.address().port}`);
  });
}
