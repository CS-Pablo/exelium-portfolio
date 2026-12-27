import { layout, esc } from './layout.mjs';
import { priceBlock, stepsBlock, proofBlock, contactSection, faqSection, stickyActions, heroImage, serviceGrid, serviceDialog, commitmentsSection, lotsSection, phoneField, woodQuantities } from '../components.mjs';
import { legalData } from '../../legal-data.mjs';

/** Champs courts par secteur : au plus quatre champs requis. */
const formFields = {
  informatique: {
    title: 'Décrivez votre besoin',
    fields: [
      [{ name: 'name', label: 'Nom', required: true, autocomplete: 'name' }, { name: 'email', label: 'Adresse email', required: true, type: 'email', autocomplete: 'email' }],
      [phoneField, { name: 'company', label: 'Entreprise', autocomplete: 'organization' }],
      { name: 'message', label: 'Votre demande', required: true, type: 'textarea', placeholder: 'Votre activité, les utilisateurs concernés, ce que vous souhaitez simplifier.' },
    ],
  },
  bois: {
    title: 'Indiquez votre besoin en bois',
    fields: [
      [{ name: 'name', label: 'Nom', required: true, autocomplete: 'name' }, { name: 'email', label: 'Adresse email', required: true, type: 'email', autocomplete: 'email' }],
      [{ name: 'location', label: 'Commune', required: true, autocomplete: 'address-level2' }, phoneField],
      [{ name: 'quantity', label: 'Quantité', options: woodQuantities }, { name: 'length', label: 'Longueur des bûches', options: ['25 cm', '33 cm', '50 cm'] }],
      { name: 'delivery', label: 'Livraison ou retrait', options: ['Livraison', 'Retrait'] },
      { name: 'message', label: 'Précisions', type: 'textarea', placeholder: 'Type d’appareil, accès pour la livraison, date souhaitée.' },
    ],
  },
};

function offerSection(sector) {
  return `<section id="offre" class="offer-section section-pad container" aria-labelledby="offer-title">
      <h2 id="offer-title" data-reveal>Ce que vous obtenez</h2>
      ${serviceGrid(sector, 'prestations')}
    </section>
    ${serviceDialog(sector)}`;
}

function stepsSection(sector) {
  return `<section id="etapes" class="steps-section section-pad container" aria-labelledby="steps-title">
      <h2 id="steps-title" data-reveal>Comment ça se passe</h2>
      ${stepsBlock(sector.steps)}
    </section>`;
}

function offerContact(site, sector, key) {
  const { title, fields } = formFields[key];
  return contactSection(site, { heading: esc(sector.quote), form: { name: `contact-${key}`, title, fields, cta: 'Envoyer ma demande' } });
}

/** Page d'un secteur « offre prête » : héros, offre, tarif, étapes, preuves, FAQ, contact. */
export function offerPage(site, key) {
  const sector = site.sectors[key];
  const body = `<section class="hero offer-hero container" aria-labelledby="hero-title">
      ${heroImage(key)}
      <div class="hero-copy">
        <h1 id="hero-title">${sector.title}</h1>
        <p class="hero-description">${esc(sector.description)}</p>
        <div class="hero-actions"><a class="button button-primary" href="#contact">${esc(sector.cta)}</a></div>
      </div>
    </section>
    ${offerSection(sector)}
    ${priceBlock(sector.price)}
    ${lotsSection(sector.lots)}
    ${stepsSection(sector)}
    ${proofBlock(sector.proofs)}
    ${commitmentsSection(site.commitments)}
    ${faqSection(sector.faq?.slice(0, 3))}
    ${offerContact(site, sector, key)}
    ${stickyActions({ phoneHref: legalData.contact.phoneHref, cta: sector.cta })}`;
  return layout({ key, file: sector.file, title: sector.seoTitle, description: sector.meta, body, scripts: ['heros.js'] });
}
