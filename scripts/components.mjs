import { icon as pageIcon } from './pages/layout.mjs';
import { illustration } from './illustrations.mjs';
import { photoMarkup } from './photos.mjs';
import { legalData } from '../legal-data.mjs';
import { contactSuccessPath, fieldLimits, honeypotField } from './contact.mjs';

const esc = (text) => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/** Rend `render(value)` sauf si la valeur est absente (null, undefined, '' ou tableau vide). */
export function when(value, render) {
  if (value === null || value === undefined || value === '') return '';
  if (Array.isArray(value) && value.length === 0) return '';
  return render(value);
}

const sceneTitles = {
  informatique: 'L’atelier numérique',
  bois: 'Du bois à la bûche',
  'espaces-verts': 'Un extérieur entretenu',
  construction: 'Votre projet prend forme',
};

/** Ambiance de héros : halos lumineux et trame, purement décoratifs. */
export function heroAmbience() {
  return `<div class="hero-ambience" aria-hidden="true"><span class="ambient-orb orb-one"></span><span class="ambient-orb orb-two"></span><span class="hero-grid"></span></div>`;
}

/** Scène illustrée animée (cadre, légende, SVG). Décorative : animée par motion.css et motion.js. */
export function heroScene(key) {
  return `<figure class="hero-scene tilt-card" data-scene>
        <figcaption class="scene-topline"><span>${esc(sceneTitles[key] || '')}</span><span class="scene-dots" aria-hidden="true"><i></i><i></i><i></i></span></figcaption>
        <div class="scene-canvas">${illustration(key)}</div>
      </figure>`;
}

/** Même illustration, sans cadre ni légende, pour une carte (dans un lien). */
export function cardScene(key) {
  return `<span class="card-scene scene-canvas" data-scene aria-hidden="true">${illustration(key)}</span>`;
}

const plain = (html) => String(html ?? '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const checkList = (items, cls) => when(items, list => `<ul class="${cls}">${list.map(t => `<li>${pageIcon('check')}<span>${esc(t)}</span></li>`).join('')}</ul>`);
const cardSizes = { 1: '(max-width: 900px) calc(100vw - 40px), 570px', 2: '(max-width: 900px) calc(100vw - 40px), 570px', 3: '(max-width: 900px) calc(100vw - 40px), 380px' };

/**
 * Carte photo d'une prestation (reprise de l'ancien site) : photo, catégorie, texte, bénéfices,
 * exemples et bouton vers la fenêtre de détail (#service-dialog, rempli par app.js depuis site-data.js).
 * Sans JavaScript, le lien mène au formulaire de contact.
 */
export function serviceCard(service, columns = 2) {
  return `<li class="offer-card photo-card tilt-card" data-category="${esc(service.category)}" data-reveal>
        <div class="photo-card-media" data-photo="${esc(service.photo)}">${photoMarkup(service.photo, cardSizes[columns] || cardSizes[2])}</div>
        <div class="photo-card-content">
          <p class="service-category">${esc(service.category)}</p>
          <h3>${esc(service.title)}</h3>
          <p>${esc(service.text)}</p>
          ${checkList(service.benefits, 'service-benefits')}
          ${when(service.tags, tags => `<ul class="tags" aria-label="Exemples de besoins">${tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`)}
          ${when(service.detail, () => `<a href="#contact" class="service-details" data-service="${esc(service.id)}">Voir le détail de la prestation<span class="sr-only"> : ${esc(service.title)}</span>${pageIcon('plus')}</a>`)}
        </div>
      </li>`;
}

/** Carte photo tirée de la vitrine d'un secteur (`showcase` de site-data.js), pour compléter une grille. */
export function showcaseCard(sector) {
  const s = sector.showcase;
  return `<li class="offer-card photo-card tilt-card" data-reveal>
        <div class="photo-card-media" data-photo="${esc(s.photo)}">${photoMarkup(s.photo, cardSizes[2])}</div>
        <div class="photo-card-content">
          <p class="service-category">${esc(s.eyebrow)}</p>
          <h3>${esc(plain(s.title))}</h3>
          <p>${esc(s.text)}</p>
          ${checkList(s.points, 'service-benefits')}
          <a href="#contact" class="service-details service-details-contact">${esc(sector.cta)}${pageIcon('plus')}</a>
        </div>
      </li>`;
}

/** Grille de prestations : cartes photo, colonnes adaptées au nombre ; une carte seule est complétée par la vitrine. */
export function serviceGrid(sector, id = '') {
  const list = sector.services || [];
  const cards = list.length === 1 && sector.showcase?.photo
    ? [serviceCard(list[0], 2), showcaseCard(sector)]
    : list.map(s => serviceCard(s, list.length === 3 ? 3 : 2));
  return `<ul${id ? ` id="${id}"` : ''} class="offer-list photo-grid photo-grid-${cards.length}">${cards.join('')}</ul>`;
}

/** Fenêtre de détail d'une prestation (dialogue natif, contenu injecté par app.js depuis site-data.js). */
export function serviceDialog(sector) {
  return `<dialog id="service-dialog" class="service-dialog" aria-labelledby="dialog-title"><button type="button" class="dialog-close" aria-label="Fermer la prestation">${pageIcon('close')}</button><p class="eyebrow">${esc(sector.fullName)}</p><h2 id="dialog-title"></h2><p id="dialog-audience" class="dialog-audience"></p><div id="dialog-photo" class="dialog-photo" hidden></div><div id="dialog-description"></div><h3>Ce que cette prestation peut vous apporter</h3><ul id="dialog-benefits" class="dialog-benefits"></ul><h3>Un périmètre à définir ensemble</h3><ul id="dialog-includes"></ul><aside class="dialog-example"><p id="dialog-example"></p></aside><h3>Pour préparer votre demande</h3><ul id="dialog-questions"></ul><button id="dialog-contact" type="button" class="button button-primary">Parlons de cette prestation</button></dialog>`;
}

/** FAQ en <details> ; rien si la liste est vide. */
export function faqSection(list) {
  return when(list, items => `<section class="faq-section section-pad container" aria-labelledby="faq-title"><h2 id="faq-title" data-reveal>Questions fréquentes</h2><div class="faq-list">${items.map(q => `<details class="faq-item" data-reveal><summary>${esc(q.question)}${pageIcon('plus')}</summary><div class="faq-answer"><p>${esc(q.answer)}</p></div></details>`).join('')}</div></section>`);
}

const workingDays = n => `${n} jour${n > 1 ? 's' : ''} ouvré${n > 1 ? 's' : ''}`;
const isDays = n => Number.isInteger(n) && n > 0;
const filled = v => typeof v === 'string' ? v.trim() !== '' : v !== null && v !== undefined;

/**
 * Engagements écrits (`site.commitments`) : seuls les champs renseignés par le titulaire
 * apparaissent ; rien du tout si tous sont vides.
 */
export function commitmentsSection(c) {
  if (!c) return '';
  const rows = [];
  if (isDays(c.responseDelay)) rows.push(['Délai de réponse', esc(workingDays(c.responseDelay))]);
  const free = c.proposalFree === true ? 'sans frais' : c.proposalFree === false ? 'payante' : '';
  if (isDays(c.proposalDelay)) rows.push(['Délai de proposition écrite', esc(workingDays(c.proposalDelay) + (free ? `, ${free}` : ''))]);
  else if (free) rows.push(['Proposition écrite', esc(free.charAt(0).toUpperCase() + free.slice(1))]);
  if (filled(c.availability)) rows.push(['Disponibilité', esc(c.availability)]);
  const zones = (Array.isArray(c.zones) ? c.zones : []).filter(z => z && filled(z.commune));
  if (zones.length) rows.push(['Zones d’intervention', `<ul class="commitment-zones">${zones.map(z => `<li>${esc(z.commune)}${filled(z.mode) ? ` <span>(${esc(z.mode)})</span>` : ''}</li>`).join('')}</ul>`]);
  if (filled(c.ownership)) rows.push(['Propriété du code et des données', esc(c.ownership)]);
  if (filled(c.backup)) rows.push(['Sauvegardes', esc(c.backup)]);
  if (filled(c.maintenanceScope)) rows.push(['Périmètre de la maintenance', esc(c.maintenanceScope)]);
  if (!rows.length) return '';
  return `<section id="engagements" class="commitments-section section-pad container" aria-labelledby="commitments-title"><h2 id="commitments-title" data-reveal>Engagements écrits</h2><dl class="commitments-list" data-reveal>${rows.map(([label, value]) => `<div class="commitment"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl></section>`;
}

/** Date AAAA-MM-JJ en JJ/MM/AAAA ; toute autre forme est reprise telle quelle. */
const frDate = d => /^\d{4}-\d{2}-\d{2}$/.test(String(d)) ? String(d).split('-').reverse().join('/') : String(d);

function lotCard(lot) {
  const h = lot.humidity;
  const humidity = h && filled(h.value)
    ? `${esc(h.value)} %${filled(h.date) ? ` mesurée le ${esc(frDate(h.date))}` : ''}${filled(h.method) ? ` (${esc(h.method)})` : ''}`
    : 'Humidité non mesurée';
  const rows = [
    ['Longueur', lot.length], ['Unité de vente', lot.unit], ['Quantité', lot.quantity],
    ['Début du séchage', filled(lot.dryingStart) ? frDate(lot.dryingStart) : ''], ['Disponibilité', lot.availability],
  ].filter(([, v]) => filled(v)).map(([label, v]) => `<dt>${label}</dt><dd>${esc(v)}</dd>`);
  rows.push(`<dt>Humidité</dt><dd>${humidity}</dd>`);
  return `<li class="lot-card" data-reveal><h3>${esc(lot.species || 'Lot')}</h3><dl>${rows.join('')}</dl></li>`;
}

/** Lots de bois réellement disponibles (`sector.lots`) ; rien si la liste est vide. */
export function lotsSection(lots) {
  return when(lots, list => `<section id="lots" class="lots-section section-pad container" aria-labelledby="lots-title"><h2 id="lots-title" data-reveal>Lots disponibles</h2><p class="lots-note" data-reveal>La date de début du séchage est indicative : elle ne renseigne pas le taux d’humidité, seule une mesure le fait.</p><ul class="lots-list">${list.map(lotCard).join('')}</ul></section>`);
}

/** Bloc tarif : rien tant que le prix n'est pas fourni (`price` null). */
export function priceBlock(price) {
  return when(price, p => `<section class="price-block" aria-label="Tarif" data-reveal>
      <p class="price-label">${esc(p.label)}</p>
      <p class="price-amount"><strong>${esc(p.amount)}</strong> <span>${esc(p.unit)}</span></p>
      ${when(p.note, note => `<p class="price-note">${esc(note)}</p>`)}
    </section>`);
}

/** Étapes numérotées ; le délai n'apparaît que s'il est renseigné. */
export function stepsBlock(steps) {
  return when(steps, list => `<ol class="steps-list">${list.map((s, i) => `<li class="step" data-reveal><span class="step-number" aria-hidden="true">${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${when(s.delay, d => `<p class="step-delay">${esc(d)}</p>`)}</div></li>`).join('')}</ol>`);
}

/** Preuves (réalisations, avis) : rien tant qu'aucune n'est fournie. */
export function proofBlock(proofs) {
  return when(proofs, list => `<section class="proof-block container" aria-labelledby="proof-title"><h2 id="proof-title">Ils en parlent</h2><ul>${list.map(p => `<li class="tilt-card" data-reveal><strong>${esc(p.title)}</strong>${when(p.text, t => ` <span>${esc(t)}</span>`)}</li>`).join('')}</ul></section>`);
}

export function fieldMarkup(f) {
  const limit = fieldLimits[f.limit || f.name];
  const label = `<label for="${f.name}">${esc(f.label)} <span>${f.required ? '(requis)' : '(facultatif)'}</span></label>`;
  const attrs = `${f.autocomplete ? ` autocomplete="${f.autocomplete}"` : ''}${f.required ? ' required' : ''} maxlength="${limit}"${f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : ''}`;
  if (f.options) return `<div class="field"><label for="${f.name}">${esc(f.label)}</label><select id="${f.name}" name="${f.name}"><option value="">À définir ensemble</option>${f.options.map(o => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join('')}</select></div>`;
  if (f.type === 'textarea') return `<div class="field">${label}<textarea id="${f.name}" name="${f.name}" rows="5"${attrs} aria-describedby="message-limit"></textarea><p class="field-hint" id="message-limit">${limit.toLocaleString('fr-FR')} caractères maximum</p></div>`;
  return `<div class="field">${label}<input id="${f.name}" name="${f.name}"${f.type ? ` type="${f.type}"` : ''}${attrs}></div>`;
}

/**
 * Formulaire Netlify court. `fields` : liste de champs ; un tableau imbriqué forme une ligne.
 * Champ : { name, label, required, type, autocomplete, placeholder, limit } | { name, label, options } | { name:'message', type:'textarea' }.
 */
export function shortForm({ name, fields, cta = 'Envoyer ma demande', title = 'Décrivez votre besoin', badge = '' }) {
  const render = f => Array.isArray(f) ? `<div class="form-row">${f.map(fieldMarkup).join('')}</div>` : fieldMarkup(f);
  return `<form id="quote-form" class="contact-form" name="${esc(name)}" method="post" action="${contactSuccessPath}" data-netlify="true" netlify-honeypot="${honeypotField}" aria-describedby="quote-privacy">
        <div class="form-title">${badge}<h3>${esc(title)}</h3></div>
        <p class="contact-preview-note" data-contact-preview hidden>Aperçu local. Aucun message ne sera transmis.</p>
        <div hidden><label>Laisser ce champ vide <input name="${honeypotField}" tabindex="-1" autocomplete="off"></label></div>
        ${fields.map(render).join('\n        ')}
        <p class="form-explanation" id="quote-privacy">Les informations sont transmises à Exelium Corp via Netlify pour répondre à votre demande. <a href="mentions-legales.html#donnees-personnelles">Confidentialité et exercice de vos droits</a>.</p>
        <button class="button button-primary form-submit" type="submit">${pageIcon('mail')} <span>${esc(cta)}</span></button>
        <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
      </form>`;
}

/** Barre d'actions collante (mobile uniquement, masquée par le CSS au-delà de 768 px). */
export function stickyActions({ phoneHref, cta }) {
  return `<div class="sticky-actions"><a class="button" href="tel:${esc(phoneHref)}">${pageIcon('phone')} <span>Appeler</span></a><a class="button button-primary" href="#contact">${esc(cta)}</a></div>`;
}

/**
 * Section #contact commune : coordonnées + formulaire court.
 * `heading` est du HTML de confiance (titre h2), `eyebrow` facultatif.
 */
export function contactSection(site, { heading, eyebrow = '', form }) {
  return `<section id="contact" class="contact-section section-pad" aria-labelledby="contact-title"><div class="container contact-layout"><div class="contact-copy" data-reveal>${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}<h2 id="contact-title">${heading}</h2><div class="contact-methods"><a href="tel:${legalData.contact.phoneHref}">${pageIcon('phone')}<span><small>Appelez</small><strong>${legalData.contact.phone}</strong></span></a><a href="mailto:${site.email}">${pageIcon('mail')}<span><small>Écrivez</small><strong>${site.email}</strong></span></a></div></div>
      ${shortForm(form)}
    </div></section>`;
}
