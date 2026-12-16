import { layout, esc, icon } from './layout.mjs';
import { when, stepsBlock, shortForm } from '../components.mjs';
import { legalData } from '../../legal-data.mjs';

const formTitles = { 'espaces-verts': 'Décrivez votre extérieur', construction: 'Décrivez votre projet' };

function prestationsSection(sector) {
  return `<section id="prestations" class="offer-section section-pad container" aria-labelledby="services-title">
      <h2 id="services-title">Prestations</h2>
      <ul class="offer-list">${sector.services.map(s => `<li class="offer-card"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ul>
    </section>`;
}

function faqSection(sector) {
  return when(sector.faq, list => `<section class="faq-section section-pad container" aria-labelledby="faq-title"><h2 id="faq-title">Questions fréquentes</h2><div class="faq-list">${list.map(q => `<details class="faq-item"><summary>${esc(q.question)}${icon('plus')}</summary><div class="faq-answer"><p>${esc(q.answer)}</p></div></details>`).join('')}</div></section>`);
}

function contactSection(site, sector, key) {
  const fields = [
    [{ name: 'name', label: 'Nom', required: true, autocomplete: 'name' }, { name: 'email', label: 'Adresse email', required: true, type: 'email', autocomplete: 'email' }],
    { name: 'location', label: 'Commune', required: true, autocomplete: 'address-level2' },
    { name: 'message', label: 'Votre demande', required: true, type: 'textarea', placeholder: sector.contactHint },
  ];
  return `<section id="contact" class="contact-section section-pad" aria-labelledby="contact-title"><div class="container contact-layout"><div class="contact-copy"><h2 id="contact-title">${esc(sector.quote)}</h2><div class="contact-methods"><a href="tel:${legalData.contact.phoneHref}">${icon('phone')}<span><small>Appelez</small><strong>${legalData.contact.phone}</strong></span></a><a href="mailto:${site.email}">${icon('mail')}<span><small>Écrivez</small><strong>${site.email}</strong></span></a></div></div>
      ${shortForm({ name: `contact-${key}`, title: formTitles[key] || 'Décrivez votre projet', fields, cta: 'Envoyer ma demande' })}
    </div></section>`;
}

/** Page d'un secteur « en retrait » : héros court, prestations, étapes, FAQ, contact. Sans prix ni barre collante. */
export function secondaryPage(site, key, jsonLd = '') {
  const sector = site.sectors[key];
  const woodLink = key === 'espaces-verts'
    ? `<p class="secondary-note">Du bois de chauffage ? <a class="text-link" href="bois-de-chauffage.html">Voir la page Bois de chauffage</a></p>` : '';
  const body = `<section class="hero secondary-hero container" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="activity-name">${esc(sector.fullName)}</p>
        <h1 id="hero-title">${sector.title}</h1>
        <p class="hero-description">${esc(sector.description)}</p>
        <div class="hero-actions"><a class="button button-primary" href="#contact">${esc(sector.cta)}</a></div>
      </div>
    </section>
    ${prestationsSection(sector)}
    ${woodLink}
    <section id="etapes" class="steps-section section-pad container" aria-labelledby="steps-title"><h2 id="steps-title">Comment ça se passe</h2>${stepsBlock(sector.steps)}</section>
    ${faqSection(sector)}
    ${contactSection(site, sector, key)}`;
  return layout({ key, title: sector.fullName, description: sector.meta, body, jsonLd });
}
