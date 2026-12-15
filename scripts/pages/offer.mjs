import { layout, esc, icon } from './layout.mjs';
import { when, priceBlock, stepsBlock, proofBlock, shortForm, stickyActions } from '../components.mjs';
import { photoMarkup } from '../photos.mjs';
import { legalData } from '../../legal-data.mjs';

const heroSizes = '(max-width: 900px) calc(100vw - 40px), 560px';

/** Champs courts par secteur : au plus quatre champs visibles. */
const formFields = {
  informatique: {
    title: 'Décrivez votre besoin',
    fields: [
      [{ name: 'name', label: 'Nom', required: true, autocomplete: 'name' }, { name: 'email', label: 'Adresse email', required: true, type: 'email', autocomplete: 'email' }],
      { name: 'company', label: 'Entreprise', autocomplete: 'organization' },
      { name: 'message', label: 'Votre demande', required: true, type: 'textarea', placeholder: 'Votre activité, les utilisateurs concernés, ce que vous souhaitez simplifier.' },
    ],
  },
  bois: {
    title: 'Indiquez votre besoin en bois',
    fields: [
      [{ name: 'name', label: 'Nom', required: true, autocomplete: 'name' }, { name: 'email', label: 'Adresse email', required: true, type: 'email', autocomplete: 'email' }],
      { name: 'location', label: 'Commune', required: true, autocomplete: 'address-level2' },
      { name: 'message', label: 'Quantité souhaitée', required: true, type: 'textarea', placeholder: 'Quantité, format de bûches, retrait ou livraison.' },
    ],
  },
};

function offerSection(sector) {
  return `<section id="offre" class="offer-section section-pad container" aria-labelledby="offer-title">
      <h2 id="offer-title">Ce que vous obtenez</h2>
      <ul id="prestations" class="offer-list">${sector.services.map(s => `<li class="offer-card"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ul>
    </section>`;
}

function stepsSection(sector) {
  return `<section id="etapes" class="steps-section section-pad container" aria-labelledby="steps-title">
      <h2 id="steps-title">Comment ça se passe</h2>
      ${stepsBlock(sector.steps)}
    </section>`;
}

function faqShort(sector) {
  return when(sector.faq?.slice(0, 3), list => `<section class="faq-section section-pad container" aria-labelledby="faq-title"><h2 id="faq-title">Questions fréquentes</h2><div class="faq-list">${list.map(q => `<details class="faq-item"><summary>${esc(q.question)}${icon('plus')}</summary><div class="faq-answer"><p>${esc(q.answer)}</p></div></details>`).join('')}</div></section>`);
}

function contactSection(site, sector, key) {
  const { title, fields } = formFields[key];
  return `<section id="contact" class="contact-section section-pad" aria-labelledby="contact-title"><div class="container contact-layout"><div class="contact-copy"><h2 id="contact-title">${esc(sector.quote)}</h2><div class="contact-methods"><a href="tel:${legalData.contact.phoneHref}">${icon('phone')}<span><small>Appelez</small><strong>${legalData.contact.phone}</strong></span></a><a href="mailto:${site.email}">${icon('mail')}<span><small>Écrivez</small><strong>${site.email}</strong></span></a></div></div>
      ${shortForm({ name: `contact-${key}`, title, fields, cta: 'Envoyer ma demande' })}
    </div></section>`;
}

/** Page d'un secteur « offre prête » : héros, offre, tarif, étapes, preuves, FAQ, contact. */
export function offerPage(site, key) {
  const sector = site.sectors[key];
  const body = `<section class="hero offer-hero container" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="activity-name">${esc(sector.fullName)}</p>
        <h1 id="hero-title">${sector.title}</h1>
        <p class="hero-description">${esc(sector.description)}</p>
        <div class="hero-actions"><a class="button button-primary" href="#contact">${esc(sector.cta)}</a></div>
      </div>
      <div class="hero-photo">${photoMarkup(sector.showcase.photo, heroSizes)}</div>
    </section>
    ${offerSection(sector)}
    ${priceBlock(sector.price)}
    ${stepsSection(sector)}
    ${proofBlock(sector.proofs)}
    ${faqShort(sector)}
    ${contactSection(site, sector, key)}
    ${stickyActions({ phoneHref: legalData.contact.phoneHref, cta: sector.cta })}`;
  return layout({ key, title: sector.fullName, description: sector.meta, body });
}
