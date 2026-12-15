import { layout, esc, icon } from './layout.mjs';
import { when } from '../components.mjs';
import { legalData } from '../../legal-data.mjs';
import { contactSuccessPath, fieldLimits, honeypotField } from '../contact.mjs';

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
      <form id="quote-form" class="contact-form" name="contact-accueil" method="post" action="${contactSuccessPath}" data-netlify="true" netlify-honeypot="${honeypotField}" aria-describedby="quote-privacy">
        <div class="form-title"><h3>Décrivez votre besoin</h3></div>
        <p class="contact-preview-note" data-contact-preview hidden>Aperçu local. Aucun message ne sera transmis.</p>
        <div hidden><label>Laisser ce champ vide <input name="${honeypotField}" tabindex="-1" autocomplete="off"></label></div>
        <div class="form-row">
          <div class="field"><label for="name">Nom <span>(requis)</span></label><input id="name" name="name" autocomplete="name" required maxlength="${fieldLimits.name}" placeholder="Prénom et nom"></div>
          <div class="field"><label for="email">Adresse email <span>(requise)</span></label><input id="email" name="email" type="email" autocomplete="email" required maxlength="${fieldLimits.email}" placeholder="vous@exemple.fr"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="phone">Téléphone <span>(facultatif)</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="${fieldLimits.phone}"></div>
          <div class="field"><label for="location">Commune <span>(facultative)</span></label><input id="location" name="location" autocomplete="address-level2" maxlength="${fieldLimits.location}"></div>
        </div>
        <div class="field"><label for="service">Votre besoin concerne</label><select id="service" name="service"><option value="">À définir ensemble</option>${ready.map(s => `<option value="${esc(s.label)}">${esc(s.label)}</option>`).join('')}</select></div>
        <div class="field">
          <label for="message">Votre demande <span>(requise)</span></label>
          <textarea id="message" name="message" rows="5" required maxlength="${fieldLimits.message}" placeholder="Expliquez votre besoin en quelques lignes." aria-describedby="message-limit"></textarea>
          <p class="field-hint" id="message-limit">${fieldLimits.message.toLocaleString('fr-FR')} caractères maximum</p>
        </div>
        <p class="form-explanation" id="quote-privacy">Les informations sont transmises à Exelium Corp via Netlify pour répondre à votre demande. <a href="mentions-legales.html#donnees-personnelles">Confidentialité et exercice de vos droits</a>.</p>
        <button class="button button-primary form-submit" type="submit">${icon('mail')} <span>Envoyer ma demande</span></button>
        <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
      </form>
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
