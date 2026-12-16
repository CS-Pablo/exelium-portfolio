import { icon as pageIcon } from './pages/layout.mjs';
import { illustration } from './illustrations.mjs';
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

/** FAQ en <details> ; rien si la liste est vide. */
export function faqSection(list) {
  return when(list, items => `<section class="faq-section section-pad container" aria-labelledby="faq-title"><h2 id="faq-title" data-reveal>Questions fréquentes</h2><div class="faq-list">${items.map(q => `<details class="faq-item" data-reveal><summary>${esc(q.question)}${pageIcon('plus')}</summary><div class="faq-answer"><p>${esc(q.answer)}</p></div></details>`).join('')}</div></section>`);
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

function fieldMarkup(f) {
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
