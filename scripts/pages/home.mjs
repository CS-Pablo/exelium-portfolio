import { layout, esc, icon } from './layout.mjs';
import { when, shortForm } from '../components.mjs';
import { legalData } from '../../legal-data.mjs';

const audiences = { informatique: 'Entreprise', bois: 'Particulier' };
const entryIcons = { informatique: 'code', bois: 'flame' };

function entryCard(entry, sector) {
  return `<a class="entry-card" href="${esc(sector.file)}" data-reveal>
        <span class="entry-icon">${icon(entryIcons[entry.key] || 'layers')}</span>
        <span class="entry-audience">${esc(audiences[entry.key] || '')} · ${esc(entry.audience)}</span>
        <strong class="entry-label">${esc(entry.label)}</strong>
        <span class="entry-text">${esc(entry.text)}</span>
        <span class="entry-cta">${esc(entry.cta)}${icon('plus')}</span>
      </a>`;
}

function otherActivities(site) {
  const others = Object.values(site.sectors).filter(s => s.tier !== 'ready');
  return when(others, list => `<section class="other-activities container" aria-labelledby="other-title">
      <h2 id="other-title">Autres activités</h2>
      <p>Réalisées au cas par cas, sur étude de votre projet.</p>
      <ul>${list.map(s => `<li><a href="${esc(s.file)}">${esc(s.label)}</a></li>`).join('')}</ul>
    </section>`);
}

function contactSection(site) {
  const ready = Object.values(site.sectors).filter(s => s.tier === 'ready');
  return `<section id="contact" class="contact-section section-pad" aria-labelledby="contact-title"><div class="container contact-layout"><div class="contact-copy"><p class="eyebrow">Parlons de votre besoin</p><h2 id="contact-title">Un message suffit<br><em>pour commencer.</em></h2><div class="contact-methods"><a href="tel:${legalData.contact.phoneHref}">${icon('phone')}<span><small>Appelez</small><strong>${legalData.contact.phone}</strong></span></a><a href="mailto:${site.email}">${icon('mail')}<span><small>Écrivez</small><strong>${site.email}</strong></span></a></div></div>
      ${shortForm({ name: 'contact-accueil', title: 'Décrivez votre besoin', fields: [
        [{ name: 'name', label: 'Nom', required: true, autocomplete: 'name', placeholder: 'Prénom et nom' }, { name: 'email', label: 'Adresse email', required: true, type: 'email', autocomplete: 'email', placeholder: 'vous@exemple.fr' }],
        [{ name: 'phone', label: 'Téléphone', type: 'tel', autocomplete: 'tel' }, { name: 'location', label: 'Commune', autocomplete: 'address-level2' }],
        { name: 'service', label: 'Votre besoin concerne', options: ready.map(s => ({ value: s.label, label: s.label })) },
        { name: 'message', label: 'Votre demande', required: true, type: 'textarea', placeholder: 'Expliquez votre besoin en quelques lignes.' },
      ] })}
    </div></section>`;
}

export function homePage(site) {
  const { home, about } = site;
  const body = `<section class="hero home-hero container" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title">Des outils numériques pour les pros. Du bois de chauffage pour chez vous.</h1>
        <p class="hero-description">Un seul interlocuteur, basé à Rennes, en Ille-et-Vilaine.</p>
      </div>
    </section>
    <section id="prestations" class="entry-section container" aria-label="Choisir une activité">
      <div class="entry-grid">
      ${home.entries.map(e => entryCard(e, site.sectors[e.key])).join('\n      ')}
      </div>
    </section>
    ${otherActivities(site)}
    <section id="approche" class="trust-block container" aria-labelledby="trust-title">
      <h2 id="trust-title">Un interlocuteur unique</h2>
      <p>${esc(home.lead.replace(/<[^>]+>/g, ''))}</p>
      <p>Zone d’intervention : ${esc(about.zone)}.</p>
      <a class="text-link" href="qui-suis-je.html">Qui suis-je</a>
    </section>
    ${contactSection(site)}`;
  return layout({
    key: 'home',
    title: `${site.brand} — Informatique et bois de chauffage`,
    description: 'Prestations informatiques pour les professionnels et bois de chauffage pour les particuliers, en Ille-et-Vilaine (35). Un seul interlocuteur, basé à Rennes.',
    body
  });
}
