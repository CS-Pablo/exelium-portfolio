import { layout, esc } from './layout.mjs';
import { stepsBlock, faqSection, contactSection, heroAmbience, heroScene } from '../components.mjs';

const formTitles = { 'espaces-verts': 'Décrivez votre extérieur', construction: 'Décrivez votre projet' };

function prestationsSection(sector) {
  return `<section id="prestations" class="offer-section section-pad container" aria-labelledby="services-title">
      <h2 id="services-title" data-reveal>Prestations</h2>
      <ul class="offer-list">${sector.services.map(s => `<li class="offer-card tilt-card" data-reveal><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ul>
    </section>`;
}

function secondaryContact(site, sector, key) {
  const fields = [
    [{ name: 'name', label: 'Nom', required: true, autocomplete: 'name' }, { name: 'email', label: 'Adresse email', required: true, type: 'email', autocomplete: 'email' }],
    { name: 'location', label: 'Commune', required: true, autocomplete: 'address-level2' },
    { name: 'message', label: 'Votre demande', required: true, type: 'textarea', placeholder: sector.contactHint },
  ];
  return contactSection(site, { heading: esc(sector.quote), form: { name: `contact-${key}`, title: formTitles[key] || 'Décrivez votre projet', fields, cta: 'Envoyer ma demande' } });
}

/** Page d'un secteur « en retrait » : héros court, prestations, étapes, FAQ, contact. Sans prix ni barre collante. */
export function secondaryPage(site, key, jsonLd = '') {
  const sector = site.sectors[key];
  const woodLink = key === 'espaces-verts'
    ? `<p class="secondary-note">Du bois de chauffage ? <a class="text-link" href="bois-de-chauffage.html">Voir la page Bois de chauffage</a></p>` : '';
  const body = `<section class="hero secondary-hero container" aria-labelledby="hero-title">
      ${heroAmbience()}
      <div class="hero-copy">
        <p class="activity-name"><span class="eyebrow-line" aria-hidden="true"></span>${esc(sector.fullName)}</p>
        <h1 id="hero-title">${sector.title}</h1>
        <p class="hero-description">${esc(sector.description)}</p>
        <div class="hero-actions"><a class="button button-primary" href="#contact">${esc(sector.cta)}</a></div>
      </div>
      <div class="hero-visual">${heroScene(key)}</div>
    </section>
    ${prestationsSection(sector)}
    ${woodLink}
    <section id="etapes" class="steps-section section-pad container" aria-labelledby="steps-title"><h2 id="steps-title" data-reveal>Comment ça se passe</h2>${stepsBlock(sector.steps)}</section>
    ${faqSection(sector.faq)}
    ${secondaryContact(site, sector, key)}`;
  return layout({ key, title: sector.fullName, description: sector.meta, body, jsonLd });
}
