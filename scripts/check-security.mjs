import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSiteServer } from './serve.mjs';
import { securityMeta, securityHeaders } from './security-policy.mjs';
import { contactFormNames, contactSuccessPath, honeypotField } from './contact.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const expectedEmail = 'csauron.exelium@gmail.com';
const htmlFiles = fs.readdirSync(root).filter(name => name.endsWith('.html'));
const browserFiles = fs.readdirSync(root).filter(name => name.endsWith('.js'));
const cssFiles = fs.readdirSync(root).filter(name => name.endsWith('.css'));
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const checks = [];
let failures = 0;
let requests = 0;
let symlinkResult = '';

function check(name, run) { checks.push({ name, run }); }
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/\b([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g)]
    .map(match => [match[1].toLowerCase(), match[2] ?? match[3] ?? match[4]]));
}
function localResource(value, context) {
  assert.ok(value, `${context} : ressource vide`);
  if (context === '404.html') value = value.replace(/^\/(?!\/)/, ''); // servie à toute adresse : chemins absolus du même site
  assert.ok(/^(?:[a-z0-9][a-z0-9_.\/-]*|#[\w-]+)/i.test(value), `${context} : ressource non locale ${value}`);
  assert.ok(!/^(?:\/|[a-z][a-z\d+.-]*:)/i.test(value), `${context} : origine externe ${value}`);
  assert.ok(!value.startsWith('../'), `${context} : ressource hors du site`);
}
function request(server, requestPath, method = 'GET', { headers, body } = {}) {
  requests++;
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port: server.address().port, path: requestPath, method, headers }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => resolve({ status: response.statusCode, headers: response.headers, body: Buffer.concat(chunks) }));
      response.on('error', reject);
    });
    req.setTimeout(3000, () => req.destroy(new Error('Délai de réponse dépassé')));
    req.on('error', reject);
    req.end(body);
  });
}
async function withServer(directory, run, options = {}) {
  const server = createSiteServer({ directory, ...options });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  try { await run(server); }
  finally { await new Promise(resolve => server.close(resolve)); }
}
function assertHeaders(headers) {
  for (const [name, value] of Object.entries(securityHeaders())) {
    assert.equal(headers[name.toLowerCase()], value, `En-tête ${name}`);
  }
  assert.equal(headers['strict-transport-security'], undefined, 'Pas de HSTS sur HTTP local');
  assert.equal(headers['access-control-allow-origin'], undefined, 'Pas de partage CORS ajouté');
  assert.equal(headers['cache-control'], 'no-store');
}

check('Politique CSP partagée, sans JavaScript en ligne ni directives meta inopérantes', () => {
  const meta = securityMeta();
  const csp = attributes(meta.match(/<meta[^>]+http-equiv[^>]+>/i)?.[0] || '').content;
  const expected = new Map([
    ['default-src', "'none'"], ['script-src', "'self'"], ['style-src', "'self'"],
    ['style-src-attr', "'none'"], ['img-src', "'self'"], ['font-src', "'self'"],
    ['connect-src', "'none'"], ['object-src', "'none'"], ['base-uri', "'none'"],
    ['worker-src', "'none'"], ['media-src', "'none'"], ['form-action', "'none'"]
  ]);
  const directives = new Map(csp.split(';').map(part => part.trim().split(/\s+(.*)/s).slice(0, 2)));
  assert.deepEqual(directives, expected);
  assert.ok(!/unsafe-eval|frame-ancestors|report-uri|sandbox/.test(meta));
  assert.ok(meta.includes('name="referrer" content="no-referrer"'));
  assert.equal(securityHeaders()['Content-Security-Policy'], `${csp.replace("form-action 'none'", "form-action 'self'")}; frame-ancestors 'none'`);
  assert.equal(securityHeaders()['X-Frame-Options'], 'DENY');
  assert.equal(securityHeaders()['Cross-Origin-Resource-Policy'], 'same-origin');
  assert.equal(securityHeaders()['Permissions-Policy'], 'camera=(), microphone=(), geolocation=(), payment=()');
});

check('Toutes les pages possèdent la CSP et la politique referrer avant leurs ressources', () => {
  assert.ok(htmlFiles.length >= 4, 'Pages principales absentes');
  const expectedPolicy = attributes(securityMeta().match(/<meta[^>]+http-equiv[^>]+>/i)[0]).content;
  for (const name of htmlFiles) {
    const html = read(name);
    const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)];
    const cspTags = metaTags.filter(match => attributes(match[0])['http-equiv']?.toLowerCase() === 'content-security-policy');
    assert.equal(cspTags.length, 1, `${name} : une seule CSP requise`);
    const pagePolicy = /<form\b/.test(html) ? expectedPolicy.replace("form-action 'none'", "form-action 'self'") : expectedPolicy;
    assert.equal(attributes(cspTags[0][0]).content, pagePolicy, `${name} : CSP désynchronisée`);
    assert.ok(metaTags.some(match => attributes(match[0]).name === 'referrer' && attributes(match[0]).content === 'no-referrer'), `${name} : referrer absent`);
    const firstResource = html.search(/<(?:script|link|style|img)\b/i);
    assert.ok(firstResource < 0 || cspTags[0].index < firstResource, `${name} : CSP trop tardive`);
    assert.ok(!/<(?:base|style)\b|\sstyle\s*=|\son[a-z]+\s*=|(?:href|src)\s*=\s*["']\s*javascript:/i.test(html), `${name} : code ou base en ligne`);
    assert.ok(!/<(?:iframe|object|embed)\b/i.test(html), `${name} : contenu embarqué inattendu`);
    for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const attrs = attributes(match[1]);
      // Bloc de données schema.org : non exécuté par le navigateur, JSON valide exigé.
      if (attrs.type === 'application/ld+json' && !attrs.src) { JSON.parse(match[2]); continue; }
      assert.ok(attrs.src, `${name} : script en ligne interdit`);
      assert.equal(match[2].trim(), '', `${name} : contenu de script en ligne`);
      localResource(attrs.src, name);
    }
  }
});

check('Ressources HTML et CSS locales, sans dépendance distante au chargement', () => {
  for (const name of htmlFiles) {
    const html = read(name);
    for (const match of html.matchAll(/<(?:script|img|source|video|audio|image|use|link)\b[^>]*>/gi)) {
      const attrs = attributes(match[0]);
      for (const key of ['src', 'poster', 'xlink:href']) {
        if (attrs[key]) localResource(attrs[key], name);
      }
      if (attrs.href && attrs.rel !== 'canonical') localResource(attrs.href, name); // canonique : adresse déclarée, jamais chargée
      if (attrs.srcset) {
        for (const candidate of attrs.srcset.split(',')) localResource(candidate.trim().split(/\s+/)[0], name);
      }
    }
  }
  for (const name of cssFiles) {
    const css = read(name);
    assert.ok(!/@import\b/i.test(css), `${name} : import CSS inattendu`);
    for (const match of css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/gi)) {
      localResource((match[1] ?? match[2] ?? match[3]).trim(), name);
    }
  }
});

check('Code navigateur sans puits DOM dangereux, exécution dynamique ou stockage', () => {
  assert.ok(browserFiles.includes('app.js') && browserFiles.includes('site-data.js'));
  for (const name of browserFiles) {
    const source = read(name);
    assert.ok(!/\b(?:innerHTML|outerHTML|insertAdjacentHTML)\b|document\s*\.\s*write\s*\(|\beval\s*\(|\bnew\s+Function\s*\(|\bFunction\s*\(|\bset(?:Timeout|Interval)\s*\(\s*["'`]/.test(source), `${name} : exécution ou injection DOM dangereuse`);
    assert.ok(!/\b(?:localStorage|sessionStorage|indexedDB)\b|document\s*\.\s*cookie\b|\bcaches\s*\./.test(source), `${name} : stockage inattendu`);
    assert.ok(!/\bfetch\s*\(|\b(?:XMLHttpRequest|WebSocket|EventSource|Worker|SharedWorker)\b|\bsendBeacon\s*\(|\bimportScripts\s*\(|\bserviceWorker\b|\bimport\s*(?:\(|["'{*])/.test(source), `${name} : réseau, worker ou dépendance inattendus`);
  }
  // Le vm du générateur s'exécute sous Node sur le contenu local de confiance.
  // Il n'est pas livré au navigateur et n'est donc pas assimilé à eval client.
});

check('Formulaires Netlify en POST, même origine, sans pièce jointe ni destinataire dynamique', () => {
  const found = [];
  for (const name of htmlFiles) {
    const html = read(name);
    for (const match of html.matchAll(/href\s*=\s*["']mailto:([^"'?]+)/gi)) {
      assert.equal(match[1], expectedEmail, `${name} : destinataire incorrect`);
    }
    for (const match of html.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/gi)) {
      const form = attributes(match[1]);
      found.push(form.name);
      assert.equal(form.action, contactSuccessPath);
      assert.equal(form.method, 'post');
      assert.equal(form['data-netlify'], 'true');
      assert.equal(form['netlify-honeypot'], honeypotField);
      assert.equal(form.enctype, undefined);
      assert.ok(match[2].includes(`name="${honeypotField}"`));
      assert.ok(match[2].includes('name="email" type="email"'));
      assert.ok(!/type=["']file/i.test(match[2]));
    }
  }
  assert.deepEqual(found.sort(), [...contactFormNames].sort());
  assert.ok(!read('app.js').includes('mailto:'));
});

check('Aperçu de contact : retour de confirmation sans conserver ni réafficher les champs', async () => {
  await withServer(undefined, async server => {
    const origin = `http://127.0.0.1:${server.address().port}`;
    const fields = { 'form-name': 'contact-construction', name: 'Essai', email: 'essai@example.invalid', message: 'Texte fictif', location: 'Rennes', website: '' };
    function post(data, sender = origin) {
      const body = new URLSearchParams(data).toString();
      const headers = { origin: sender, 'content-type': 'application/x-www-form-urlencoded', 'content-length': Buffer.byteLength(body) };
      return request(server, contactSuccessPath, 'POST', { headers, body });
    }
    const form = await request(server, '/construction.html');
    assert.match(form.body.toString(), /name="form-name" value="contact-construction"/);
    const success = await post(fields);
    assert.equal(success.status, 303);
    assert.equal(success.headers.location, contactSuccessPath);
    assert.equal(success.headers['cache-control'], 'no-store');
    assert.ok(!success.body.toString().includes(fields.message));
    assert.equal((await post({ ...fields, website: 'rempli' })).status, 422);
    assert.equal((await post({ ...fields, email: '' })).status, 422);
    assert.equal((await post({ ...fields, unexpected: 'champ supplémentaire' })).status, 422);
    assert.equal((await post({ ...fields, message: 'a'.repeat(3001) })).status, 422);
    assert.equal((await post({ ...fields, message: 'a'.repeat(45 * 1024) })).status, 413);
    assert.equal((await post(fields, 'https://example.invalid')).status, 403);
    const confirmation = await request(server, contactSuccessPath);
    assert.match(confirmation.body.toString(), /data-contact-live hidden/);
    assert.doesNotMatch(confirmation.body.toString(), /Texte fictif/);
  }, { previewContact: true });
});

check('Serveur et politique n’importent que Node ou les modules locaux contrôlés', () => {
  for (const name of ['scripts/serve.mjs', 'scripts/security-policy.mjs']) {
    for (const match of read(name).matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)) {
      assert.ok(match[1].startsWith('node:') || ['./security-policy.mjs', './contact.mjs'].includes(match[1]), `${name} : dépendance externe ${match[1]}`);
    }
  }
});

check('HTTP local : loopback, en-têtes, types MIME, GET et HEAD sans corps', async () => {
  await withServer(undefined, async server => {
    assert.equal(server.address().address, '127.0.0.1');
    for (const [url, type] of [['/', 'text/html'], ['/app.js', 'text/javascript'], ['/theme.css', 'text/css'], ['/img/logo.png', 'image/png'], ['/robots.txt', 'text/plain']]) {
      const get = await request(server, url);
      assert.equal(get.status, 200, url);
      assert.ok(get.headers['content-type'].startsWith(type), `Type MIME de ${url}`);
      assert.ok(get.body.length > 0);
      assertHeaders(get.headers);
      const head = await request(server, url, 'HEAD');
      assert.equal(head.status, 200, `HEAD ${url}`);
      assert.equal(head.body.length, 0, `Corps HEAD ${url}`);
      assert.equal(Number(head.headers['content-length']), get.body.length);
      assertHeaders(head.headers);
    }
  });
});

check('HTTP local : méthodes, chemins cachés, fichiers internes et traversées refusés', async () => {
  await withServer(undefined, async server => {
    for (const method of ['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']) {
      const response = await request(server, '/', method);
      assert.equal(response.status, 405, method);
      assert.equal(response.headers.allow, 'GET, HEAD');
      assertHeaders(response.headers);
    }
    for (const url of [
      '/.git/config', '/.env', '/README.md', '/docs/securite.md', '/scripts/serve.mjs',
      '/scripts/security-policy.mjs', '/node_modules/test.js', '/not-found.html',
      '/../app.js', '/img/../app.js', '/%2e%2e/app.js', '/%2Egit/config',
      '/img/%2e%2e/app.js', '/img%2flogo.png', '/img%5clogo.png',
      '/%252e%252e/app.js', '/C:/Windows/win.ini', '/img/logo.png%00', '/img\\logo.png'
    ]) {
      const response = await request(server, url);
      assert.equal(response.status, 404, url);
      assertHeaders(response.headers);
    }
    const malformed = await request(server, '/%E0%A4%A');
    assert.equal(malformed.status, 400);
    assertHeaders(malformed.headers);
    const head = await request(server, '/.git/config', 'HEAD');
    assert.equal(head.status, 404);
    assert.equal(head.body.length, 0);
  });
});

check('HTTP local : destination extérieure d’un lien symbolique ou d’une jonction refusée', async () => {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'exelium-security-'));
  const fixture = path.join(temporary, 'site');
  const outside = path.join(temporary, 'outside');
  fs.mkdirSync(fixture);
  fs.mkdirSync(outside);
  fs.writeFileSync(path.join(fixture, 'index.html'), '<!doctype html><title>Test</title>');
  fs.writeFileSync(path.join(outside, 'leak.png'), 'NE DOIT PAS ETRE SERVI');
  try {
    fs.symlinkSync(outside, path.join(fixture, 'img'), process.platform === 'win32' ? 'junction' : 'dir');
    await withServer(fixture, async server => {
      const response = await request(server, '/img/leak.png');
      assert.equal(response.status, 404);
      assert.ok(!response.body.toString().includes('NE DOIT PAS ETRE SERVI'));
      assertHeaders(response.headers);
    });
    symlinkResult = 'Jonction/lien symbolique hors racine : refus confirmé.';
  } finally {
    // Vérifier la cible absolue avant le nettoyage récursif du seul dossier créé.
    const resolved = fs.realpathSync(temporary);
    assert.equal(path.dirname(resolved), fs.realpathSync(os.tmpdir()));
    assert.ok(path.basename(resolved).startsWith('exelium-security-'));
    fs.rmSync(resolved, { recursive: true, force: true });
  }
});

for (const { name, run } of checks) {
  try { await run(); console.log(`OK — ${name}`); }
  catch (error) { failures++; console.error(`ÉCHEC — ${name}\n${error.message}`); }
}
console.log(`${checks.length - failures}/${checks.length} groupes de contrôles réussis ; ${htmlFiles.length} pages, ${browserFiles.length} scripts navigateur, ${requests} requêtes HTTP locales.`);
if (symlinkResult) console.log(symlinkResult);
console.log('Périmètre : source et aperçu local. TLS, DNS, en-têtes de production et sécurité du compte GitHub non vérifiés.');
if (failures) process.exitCode = 1;
