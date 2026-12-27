export const contactSuccessPath = '/demande-recue.html';
export const honeypotField = 'website';
export const contactFormNames = ['contact-accueil', 'contact-informatique', 'contact-bois', 'contact-espaces-verts', 'contact-construction'];
export const fieldLimits = { name: 100, company: 100, email: 254, phone: 30, location: 100, service: 50, details: 60, quantity: 30, length: 30, delivery: 30, message: 3000 };

export function contactConfirmation(brand) {
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Demande reçue — ${brand}</title>
  <link rel="icon" href="img/logo.png" type="image/png">
  <link rel="stylesheet" href="theme.css">
</head>
<body>
  <main class="container confirmation-layout" id="contenu">
    <article class="confirmation-card">
      <img src="img/logo.png" width="56" height="56" alt="">
      <div data-contact-live>
        <h1 id="confirmation-title">Merci pour votre demande.</h1>
        <p>Votre formulaire a été envoyé. Je vous répondrai à l’adresse indiquée.</p>
      </div>
      <div data-contact-preview hidden>
        <h1>Aperçu de la confirmation</h1>
        <p>L’essai du formulaire est terminé. Aucun message n’a été transmis ni enregistré.</p>
      </div>
      <a class="button button-primary" href="index.html">Revenir aux activités</a>
    </article>
  </main>
</body>
</html>`;
}

/** Page servie par Netlify pour toute adresse inconnue : chemins absolus, l'adresse demandée pouvant avoir des sous-dossiers. */
export function notFoundPage(brand) {
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Page introuvable — ${brand}</title>
  <link rel="icon" href="/img/logo.png" type="image/png">
  <link rel="stylesheet" href="/theme.css">
</head>
<body>
  <main class="container confirmation-layout" id="contenu">
    <article class="confirmation-card">
      <img src="/img/logo.png" width="56" height="56" alt="">
      <h1>Cette page n’existe pas.</h1>
      <p>L’adresse a peut-être changé. Vous cherchez <a href="/informatique.html">l’informatique</a> ou <a href="/bois-de-chauffage.html">le bois de chauffage</a> ?</p>
      <a class="button button-primary" href="/index.html">Retour à l’accueil</a>
    </article>
  </main>
</body>
</html>`;
}

/** Reproduit l’étape de détection Netlify uniquement dans l’aperçu local. */
export function renderContactPreview(html) {
  return html.replace('data-contact-preview hidden', 'data-contact-preview')
    .replace('data-contact-live>', 'data-contact-live hidden>')
    .replace(/(<form\b[^>]*\bname="(contact-[a-z-]+)"[^>]*>)/, '$1<input type="hidden" name="form-name" value="$2">');
}

/** Lecture bornée et en mémoire pour l’essai sur loopback. Aucun stockage ni notification. */
export async function validateContactPreview(request) {
  const maxBytes = 40 * 1024;
  const length = Number(request.headers['content-length']);
  const type = request.headers['content-type']?.split(';')[0];
  if (type !== 'application/x-www-form-urlencoded') return 415;
  if (!Number.isSafeInteger(length) || length < 1) return 400;
  if (length > maxBytes) return 413;

  const chunks = [];
  let received = 0;
  for await (const chunk of request) {
    received += chunk.length;
    if (received > maxBytes) return 413;
    chunks.push(chunk);
  }
  const fields = new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
  const formName = fields.get('form-name');
  if (!contactFormNames.includes(formName) || fields.get(honeypotField)) return 422;
  const allowedFields = new Set(['form-name', honeypotField, ...Object.keys(fieldLimits)]);
  const seen = new Set();
  for (const [name, value] of fields) {
    if (!allowedFields.has(name) || seen.has(name) || (fieldLimits[name] && value.length > fieldLimits[name])) return 422;
    seen.add(name);
  }
  const required = ['name', 'email'];
  if (formName !== 'contact-bois') required.push(formName === 'contact-accueil' ? 'service' : 'message');
  if (['contact-bois', 'contact-espaces-verts', 'contact-construction'].includes(formName)) required.push('location');
  if (required.some(name => !fields.get(name)?.trim()) || !/^[^@\s]+@[^@\s]+$/.test(fields.get('email'))) return 422;
  return 303;
}
