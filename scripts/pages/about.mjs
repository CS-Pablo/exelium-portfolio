import { layout, esc } from './layout.mjs';
import { legalData } from '../../legal-data.mjs';

/** Version minimale : Task 5 l'enrichira. */
export function aboutPage(site) {
  const o = legalData.owner;
  const ready = Object.values(site.sectors).filter(s => s.tier === 'ready');
  const body = `<section class="about-section section-pad container" aria-labelledby="about-title">
      <h1 id="about-title">Un interlocuteur unique, à Rennes.</h1>
      <dl class="identity">
        <dt>Interlocuteur</dt><dd>Cyril Sauron</dd>
        <dt>Entreprise</dt><dd>${esc(site.owner)}</dd>
        <dt>SIRET</dt><dd>${esc(o.headOfficeSiret)}</dd>
        <dt>Zone d’intervention</dt><dd>${esc(site.about.zone)}</dd>
      </dl>
      <ul class="about-offers">${ready.map(s => `<li><a href="${esc(s.file)}">${esc(s.label)}</a></li>`).join('')}</ul>
    </section>`;
  return layout({
    key: 'qui-suis-je',
    title: `${site.about.title} — ${site.brand}`,
    description: 'Cyril Sauron, EI SAURON CYRIL : un interlocuteur unique pour l’informatique et le bois de chauffage, à Rennes, en Ille-et-Vilaine (35).',
    body
  });
}
