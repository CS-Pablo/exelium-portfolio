import { layout, esc, icon } from './layout.mjs';
import { when, contactSection, heroAmbience, cardScene } from '../components.mjs';
import { legalData } from '../../legal-data.mjs';
import { photoMarkup } from '../photos.mjs';

const audiences = { informatique: 'Entreprise', bois: 'Particulier' };
const entryIcons = { informatique: 'code', bois: 'flame' };

function entryCard(entry, sector) {
  return `<a class="entry-card tilt-card" href="${esc(sector.file)}" data-reveal>
        ${cardScene(entry.key)}
        <span class="entry-body">
        <span class="entry-icon">${icon(entryIcons[entry.key] || 'layers')}</span>
        <span class="entry-audience">${esc(audiences[entry.key] || '')} · ${esc(entry.audience)}</span>
        <strong class="entry-label">${esc(entry.label)}</strong>
        <span class="entry-text">${esc(entry.text)}</span>
        <span class="entry-cta">${esc(entry.cta)}${icon('plus')}</span>
        </span>
      </a>`;
}

const heroPhotos = { informatique: 'logiciel-metier', bois: 'bois-de-chauffage' };

/** Visuel du héros : une photo encadrée par activité, au cadre des cartes d'entrée. */
function heroVisual(site) {
  const frames = site.home.entries.filter(e => heroPhotos[e.key]).map((e, i) => `<figure class="home-frame home-frame-${esc(e.key)} tilt-card">
          <div class="home-frame-photo">${photoMarkup(heroPhotos[e.key], i === 0 ? '(max-width: 767px) 60vw, 440px' : '(max-width: 767px) 45vw, 300px', { eager: true })}</div>
          <figcaption><span class="home-frame-icon">${icon(entryIcons[e.key] || 'layers')}</span>${esc(e.label)}</figcaption>
        </figure>`);
  return when(frames, list => `<div class="hero-visual home-visual">
        ${list.join('\n        ')}
      </div>`);
}

function otherActivities(site) {
  const others = Object.values(site.sectors).filter(s => s.tier !== 'ready');
  return when(others, list => `<section class="other-activities container" aria-labelledby="other-title">
      <h2 id="other-title" data-reveal>Autres activités</h2>
      <p data-reveal>Réalisées au cas par cas, sur étude de votre projet.</p>
      <ul data-reveal>${list.map(s => `<li><a href="${esc(s.file)}">${esc(s.label)}</a></li>`).join('')}</ul>
    </section>`);
}

function homeContact(site) {
  const ready = Object.values(site.sectors).filter(s => s.tier === 'ready');
  return contactSection(site, { eyebrow: 'Parlons de votre besoin', heading: 'Un message suffit<br><em>pour commencer.</em>', form: { name: 'contact-accueil', title: 'Décrivez votre besoin', fields: [
        [{ name: 'name', label: 'Nom', required: true, autocomplete: 'name', placeholder: 'Prénom et nom' }, { name: 'email', label: 'Adresse email', required: true, type: 'email', autocomplete: 'email', placeholder: 'vous@exemple.fr' }],
        [{ name: 'phone', label: 'Téléphone', type: 'tel', autocomplete: 'tel' }, { name: 'location', label: 'Commune', autocomplete: 'address-level2' }],
        { name: 'service', label: 'Votre besoin concerne', options: ready.map(s => ({ value: s.label, label: s.label })) },
        { name: 'message', label: 'Votre demande', required: true, type: 'textarea', placeholder: 'Expliquez votre besoin en quelques lignes.' },
      ] } });
}

export function homePage(site, jsonLd = '') {
  const { home, about } = site;
  const body = `<section class="hero home-hero container" aria-labelledby="hero-title">
      ${heroAmbience()}
      <div class="hero-copy">
        <p class="activity-name"><span class="eyebrow-line" aria-hidden="true"></span>${esc(site.brand)} · ${esc(about.zone)}</p>
        <h1 id="hero-title">Des outils numériques pour les pros. Du bois de chauffage pour chez vous.</h1>
        <p class="hero-description">Un seul interlocuteur, basé à Rennes, en Ille-et-Vilaine.</p>
      </div>
      ${heroVisual(site)}
    </section>
    <section class="entry-section container" aria-label="Choisir une activité">
      <div class="entry-grid">
      ${home.entries.map(e => entryCard(e, site.sectors[e.key])).join('\n      ')}
      </div>
    </section>
    ${otherActivities(site)}
    <section class="trust-block container" aria-labelledby="trust-title" data-reveal>
      <h2 id="trust-title">Un interlocuteur unique</h2>
      <p>${esc(home.lead.replace(/<[^>]+>/g, ''))}</p>
      <p>Zone d’intervention : ${esc(about.zone)}.</p>
      <a class="text-link" href="qui-suis-je.html">Qui suis-je</a>
    </section>
    ${homeContact(site)}`;
  return layout({
    key: 'home',
    title: `${site.brand} — Informatique et bois de chauffage`,
    description: 'Prestations informatiques pour les professionnels et bois de chauffage pour les particuliers, en Ille-et-Vilaine (35). Un seul interlocuteur, basé à Rennes.',
    body,
    jsonLd
  });
}
