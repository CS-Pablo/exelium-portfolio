import { layout, esc } from './layout.mjs';
import { legalData } from '../../legal-data.mjs';
import { when, heroImage } from '../components.mjs';
import { photoMarkup } from '../photos.mjs';

const offerPhotos = { informatique: 'conception-web', bois: 'bois-empile' };

/** Page « Qui suis-je » : aucun bloc photo ou texte tant que le titulaire ne les a pas fournis. */
export function aboutPage(site) {
  const o = legalData.owner;
  const ready = Object.entries(site.sectors).filter(([, s]) => s.tier === 'ready');
  const photo = when(site.about.photo, p => `<figure class="about-photo"><img src="${esc(p.src)}" alt="${esc(p.alt)}" width="320" height="400" loading="lazy" decoding="async"></figure>`);
  const story = when(site.about.text, t => `<div class="about-story"><p>${esc(t)}</p></div>`);
  const body = `<section class="hero about-hero container" aria-labelledby="about-title">
      ${heroImage('qui-suis-je')}
      <div class="hero-copy">
        <h1 id="about-title">Un interlocuteur unique, à Rennes.</h1>
        <p class="hero-description">Informatique pour les professionnels, bois de chauffage pour les particuliers.</p>
      </div>
    </section>
    <section class="about-section section-pad container" aria-labelledby="offers-title">
      <h2 id="offers-title" data-reveal>Mes offres</h2>
      <ul class="about-offers" data-reveal>${ready.map(([key, s]) => `<li><a class="about-offer" href="${esc(s.file)}">${photoMarkup(offerPhotos[key], '(max-width: 767px) 92vw, 620px')}<span class="about-offer-label">${esc(s.label)}</span></a></li>`).join('')}</ul>
      <div class="about-layout">
        <h2 id="identity-title">L’entreprise</h2>
        ${photo}
        <dl class="identity" data-reveal>
          <dt>Interlocuteur</dt><dd>${esc(o.publicationDirector)}</dd>
          <dt>Statut</dt><dd>Entrepreneur individuel (EI)</dd>
          <dt>Entreprise</dt><dd>${esc(site.owner)}</dd>
          <dt>SIRET</dt><dd>${esc(o.headOfficeSiret)}</dd>
          <dt>Zone d’intervention</dt><dd>${esc(site.about.zone)}</dd>
        </dl>
      </div>
      ${story}
    </section>
    <section id="contact" class="contact-section section-pad" aria-labelledby="contact-title"><div class="container contact-layout"><div class="contact-copy" data-reveal><h2 id="contact-title">Un message suffit pour commencer.</h2><p class="about-contact-link"><a class="button button-primary" href="index.html#contact">Demander un devis</a></p></div>
      <div class="contact-methods" data-reveal><a href="tel:${legalData.contact.phoneHref}"><span><small>Appelez</small><strong>${legalData.contact.phone}</strong></span></a><a href="mailto:${esc(site.email)}"><span><small>Écrivez</small><strong>${esc(site.email)}</strong></span></a></div>
    </div></section>`;
  return layout({
    key: 'qui-suis-je',
    file: 'qui-suis-je.html',
    title: 'Cyril Sauron, informatique et bois de chauffage à Rennes | Exelium Corp',
    description: `${o.publicationDirector}, ${o.displayName} : un interlocuteur unique pour l’informatique et le bois de chauffage, à Rennes, en Ille-et-Vilaine (35).`,
    body,
    scripts: ['heros.js']
  });
}
