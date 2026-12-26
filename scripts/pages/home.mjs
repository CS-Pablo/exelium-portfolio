import { layout, esc } from './layout.mjs';
import { when, fieldMarkup } from '../components.mjs';
import { legalData } from '../../legal-data.mjs';
import { photoMarkup } from '../photos.mjs';
import { contactSuccessPath, fieldLimits, honeypotField } from '../contact.mjs';

const audiences = { informatique: 'Entreprise', bois: 'Particulier' };
const entryPhotos = { informatique: 'logiciel-metier', bois: 'bois-de-chauffage' };

/** Sections racontées par l'atelier 3D (scene.js lit data-vue). */
const chapters = [
  { view: 'logiciel', sector: 'informatique', service: 'logiciel', heading: 'Un logiciel fait pour votre métier', text: 'Dossiers, suivi, informations partagées : je pars de votre façon de travailler et j’assemble l’outil autour.' },
  { view: 'auto', sector: 'informatique', service: 'automatisation', heading: 'La tâche répétitive, confiée à la machine', text: 'Robotique et automates : j’étudie la tâche, votre matériel et son environnement avant de proposer une solution.' },
  { view: 'web', sector: 'informatique', service: 'web', heading: 'Un site qui amène vos clients à vous', text: 'Création ou refonte, sur ordinateur comme sur téléphone, avec un chemin clair vers le contact.' },
  { view: 'bois', sector: 'bois', service: 'chauffage', heading: 'Et du bois pour votre hiver', text: 'Dites-moi la quantité, le format de bûches et votre commune. Je confirme la disponibilité et le prix.' },
];

function chapterSection(site, c, first) {
  const sector = site.sectors[c.sector];
  const service = sector.services.find(s => s.id === c.service);
  return `<section class="pose" data-vue="${c.view}"${first ? ' id="prestations"' : ''}>
        <div class="pose-texte">
          <h2>${esc(c.heading)}</h2>
          <p>${esc(c.text)}</p>
          <p class="pose-actions"><a class="button button-light" href="#contact" data-choisir="${c.view}">${esc(sector.cta)}</a> <a class="pose-link" href="${esc(sector.file)}">En savoir plus<span class="sr-only"> : ${esc(service.title)}</span></a></p>
        </div>
      </section>`;
}

const choice = (name, value, data = '', required = false) => `<label class="choix"><input type="radio" name="${name}" value="${esc(value)}"${data}${required ? ' required' : ''}><span>${esc(value)}</span></label>`;

/** Demande guidée : un seul formulaire Netlify natif ; accueil.js le découpe en étapes. */
function guidedForm() {
  const field = fieldMarkup;
  return `<form id="quote-form" class="carte" name="contact-accueil" method="post" action="${contactSuccessPath}" data-netlify="true" netlify-honeypot="${honeypotField}" aria-labelledby="contact-title">
          <h2 id="contact-title">Votre besoin</h2>
          <p class="etape-avance" id="etape-avance" aria-live="polite"></p>
          <div class="jauge" aria-hidden="true"><i></i></div>
          <p class="contact-preview-note" data-contact-preview hidden>Aperçu local. Aucun message ne sera transmis.</p>
          <div hidden><label>Laisser ce champ vide <input name="${honeypotField}" tabindex="-1" autocomplete="off"></label></div>
          <fieldset class="etape">
            <legend>Que puis-je faire pour vous ?</legend>
            ${choice('service', 'Logiciel métier', ' data-scene="logiciel"', true)}
            ${choice('service', 'Automatisation', ' data-scene="auto"')}
            ${choice('service', 'Site web', ' data-scene="web"')}
            ${choice('service', 'Bois de chauffage', ' data-scene="bois"')}
            ${choice('service', 'Autre besoin')}
          </fieldset>
          <div class="etape">
            <fieldset data-pour="projet">
              <legend>D’où partons-nous ?</legend>
              ${['Je pars de zéro', 'J’ai déjà quelque chose à améliorer', 'Je ne sais pas encore'].map(v => choice('details', v)).join('\n              ')}
            </fieldset>
            <fieldset data-pour="bois">
              <legend>Quelle quantité de bois ?</legend>
              ${[['Environ 1 stère', 5], ['2 à 3 stères', 11], ['4 stères ou plus', 18], ['À définir ensemble', 9]].map(([v, n]) => choice('details', v, ` data-buches="${n}"`)).join('\n              ')}
            </fieldset>
          </div>
          <fieldset class="etape">
            <legend>Où puis-je vous répondre ?</legend>
            <p class="resume" id="resume"></p>
            <div class="form-row">${field({ name: 'name', label: 'Nom', required: true, autocomplete: 'name' })}${field({ name: 'email', label: 'Email', required: true, type: 'email', autocomplete: 'email' })}</div>
            <div class="form-row">${field({ name: 'phone', label: 'Téléphone', type: 'tel', autocomplete: 'tel' })}${field({ name: 'location', label: 'Commune', autocomplete: 'address-level2' })}</div>
            <div class="field"><label for="message">Une précision <span>(facultatif)</span></label><textarea id="message" name="message" rows="2" maxlength="${fieldLimits.message}"></textarea></div>
            <p class="form-explanation">Informations transmises à Exelium Corp via Netlify pour vous répondre. <a href="mentions-legales.html#donnees-personnelles">Confidentialité et droits</a>.</p>
          </fieldset>
          <p class="etape-alerte" id="etape-alerte" role="alert" hidden>Choisissez une réponse pour continuer.</p>
          <div class="etape-pied"><button type="button" class="pose-link" id="etape-retour" hidden>Retour</button><button type="button" class="button button-primary" id="etape-suite" hidden>Continuer</button><button class="button button-primary form-submit" type="submit">Envoyer ma demande</button></div>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
        </form>`;
}

function entryCard(entry, sector) {
  return `<a class="entry-card tilt-card" href="${esc(sector.file)}" data-reveal>
        <span class="entry-photo">${photoMarkup(entryPhotos[entry.key], '(max-width: 767px) 92vw, 570px')}</span>
        <span class="entry-body">
        <span class="entry-audience">${esc(audiences[entry.key] || '')}</span>
        <strong class="entry-label">${esc(entry.label)}</strong>
        <span class="entry-text">${esc(entry.text)}</span>
        </span>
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

export function homePage(site, jsonLd = '') {
  const { home, about } = site;
  const { phone, phoneHref } = legalData.contact;
  const body = `<div class="decor" aria-hidden="true"><img class="decor-image" src="img/atelier.webp" width="1600" height="1100" alt="" decoding="async"><canvas id="scene"></canvas></div>
    <div id="atelier">
      <section class="pose home-hero" data-vue="accueil" aria-labelledby="hero-title">
        <div class="pose-texte">
          <h1 id="hero-title">Des outils numériques pour les pros. Du bois de chauffage pour chez vous.</h1>
          <p>Un seul interlocuteur, basé à Rennes, en Ille-et-Vilaine.</p>
          <p class="pose-actions"><a class="button button-light" href="#contact">Décrire mon besoin</a> <a class="pose-link" href="#prestations">Voir l’atelier au travail</a></p>
        </div>
      </section>
      ${chapters.map((c, i) => chapterSection(site, c, i === 0)).join('\n      ')}
      <section class="pose demande" id="contact" data-vue="demande" aria-labelledby="contact-title">
        ${guidedForm()}
      </section>
    </div>
    <div class="home-suite">
      <section class="entry-section container" aria-labelledby="entries-title">
        <h2 id="entries-title">Tout le détail, par activité</h2>
        <div class="entry-grid">
        ${home.entries.map(e => entryCard(e, site.sectors[e.key])).join('\n        ')}
        </div>
      </section>
      ${otherActivities(site)}
      <section class="trust-block container" aria-labelledby="trust-title">
        <h2 id="trust-title">Vous parlez directement à ${esc(legalData.owner.publicationDirector)}</h2>
        <p>Zone d’intervention : ${esc(about.zone)}. <a class="text-link" href="qui-suis-je.html">Qui suis-je</a></p>
        <a class="trust-phone" href="tel:${esc(phoneHref)}">${esc(phone)}</a>
        <p><a class="text-link" href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>
      </section>
    </div>`;
  return layout({
    key: 'home',
    title: `${site.brand} — Informatique et bois de chauffage`,
    description: 'Prestations informatiques pour les professionnels et bois de chauffage pour les particuliers, en Ille-et-Vilaine (35). Un seul interlocuteur, basé à Rennes.',
    body,
    jsonLd,
    styles: ['accueil.css'],
    scripts: ['vendor/three.min.js', 'accueil.js', 'scene.js'],
    image: 'img/partage.jpg'
  });
}
