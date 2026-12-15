import { illustration, treeDismantling } from '../illustrations.mjs';
import { photoMarkup } from './photos.mjs';

const esc = (text) => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/** Rend `render(value)` sauf si la valeur est absente (null, undefined, '' ou tableau vide). */
export function when(value, render) {
  if (value === null || value === undefined || value === '') return '';
  if (Array.isArray(value) && value.length === 0) return '';
  return render(value);
}

const sceneTitles = {
  informatique: 'L’atelier numérique',
  bois: 'Du bois à la bûche',
  'espaces-verts': 'Démontage d’un arbre',
  construction: 'Votre projet prend forme',
};

export function heroVisual(key) {
  const scene = key === 'espaces-verts' || key === 'bois' ? treeDismantling() : illustration(key);
  return `<figure class="hero-scene tilt-card">
    <figcaption class="scene-topline"><span>${sceneTitles[key]}</span></figcaption>
    <div class="scene-canvas">${scene}</div>
  </figure>`;
}

export function servicesSection(sector, icon) {
  const categories = [...new Set(sector.services.map(s => s.category).filter(Boolean))];
  const wideCards = sector.services.length === 4;
  const desktopSizes = wideCards ? '(max-width: 1336px) calc(50vw - 45px), 610px' : '(max-width: 1336px) 30vw, 402px';
  const sizes = `(max-width: 640px) calc(100vw - 40px), (max-width: 900px) calc(50vw - 41px), ${desktopSizes}`;
  return `<section id="prestations" class="services-section section-pad container" aria-labelledby="services-title">
    <div class="section-heading" data-reveal><div><p class="eyebrow">${esc(sector.eyebrow)}</p><h2 id="services-title">${sector.serviceTitle}</h2></div><p class="section-intro">${esc(sector.serviceIntro)}</p></div>
    <div class="services-toolbar" data-reveal><div class="service-filters" role="group" aria-label="Filtrer les prestations"><button type="button" class="filter-button" data-filter="all" aria-pressed="true">Toutes les prestations</button>${categories.map(c => `<button type="button" class="filter-button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}</div><p id="filter-status" role="status" aria-live="polite">${sector.services.length} prestations à explorer</p></div>
    <div class="service-grid service-count-${sector.services.length}">
    ${sector.services.map(s => `<article class="service-card tilt-card" data-category="${esc(s.category)}" data-reveal>
      <div class="card-light" aria-hidden="true"></div>
      <div class="service-card-photo" data-photo="${s.photo}">
        ${photoMarkup(s.photo, sizes)}
      </div>
      <div class="service-card-content">
        <p class="service-category">${esc(s.category)}</p>
        <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
        <ul class="service-benefits">${(s.benefits || []).map(b => `<li>${icon('check')}<span>${esc(b)}</span></li>`).join('')}</ul>
        <ul class="tags" aria-label="Exemples de besoins">${s.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <a href="#contact" class="service-details" data-service="${s.id}">Voir le détail de la prestation<span class="sr-only"> : ${esc(s.title)}</span>${icon('plus')}</a>
      </div>
    </article>`).join('')}
    </div><p class="scope-note" data-reveal>${icon('check')} ${esc(sector.scope)}</p>
  </section>`;
}

export function showcaseSection(sector, icon) {
  const content = sector.showcase;
  if (!content) return '';
  return `<section class="showcase-section section-pad" aria-labelledby="showcase-title"><div class="container showcase-layout">
    <div class="showcase-photo" data-reveal>
      ${photoMarkup(content.photo, '(max-width: 640px) calc(100vw - 40px), (max-width: 1100px) 48vw, 615px')}
    </div>
    <div class="showcase-copy" data-reveal><p class="eyebrow">${esc(content.eyebrow)}</p><h2 id="showcase-title">${esc(content.title).replaceAll('&lt;br&gt;', '<br>')}</h2><p class="showcase-description">${esc(content.text)}</p><div class="showcase-points">${content.points.map((p,i) => `<div class="showcase-point"><span>${icon(['layers','sliders','check'][i % 3])}</span><p>${esc(p)}</p></div>`).join('')}</div><a class="text-link" href="#prestations">Trouver la prestation qui vous correspond</a></div>
  </div></section>`;
}

export function examplesSection(sector) {
  if (!sector.useCases?.length) return '';
  const sizes = '(max-width: 640px) calc(100vw - 40px), (max-width: 900px) 43vw, (max-width: 1336px) 30vw, 400px';
  return `<section class="examples-section section-pad container" aria-labelledby="examples-title">
    <div class="section-heading" data-reveal>
      <div><p class="eyebrow">Exemples de besoins</p><h2 id="examples-title">Et si c’était<br><em>votre projet ?</em></h2></div>
      <p class="section-intro">Quelques situations courantes pour situer votre besoin. Chaque demande est étudiée selon son contexte.</p>
    </div>
    <div class="example-grid">
      ${sector.useCases.map(example => `<article class="example-card tilt-card" data-reveal>
        <div class="card-light" aria-hidden="true"></div>
        <div class="example-photo">${photoMarkup(example.photo, sizes)}</div>
        <div class="example-copy">
          <h3>${esc(example.title)}</h3>
          <p>${esc(example.text)}</p>
          <a class="text-link" href="#contact">Parlons de votre projet<span class="sr-only"> : ${esc(example.title)}</span></a>
        </div>
      </article>`).join('')}
    </div>
  </section>`;
}

export function faqSection(sector, icon) {
  if (!sector.faq?.length) return '';
  return `<section class="faq-section section-pad container" aria-labelledby="faq-title"><div class="faq-layout"><div data-reveal><p class="eyebrow">Avant de se lancer</p><h2 id="faq-title">Vos questions.<br><em>Nos premiers repères.</em></h2><p class="section-intro">Un point à éclaircir ? Échangeons directement sur votre situation.</p><a class="text-link" href="#contact">Poser une question</a></div><div class="faq-list">${sector.faq.map(q => `<details class="faq-item" data-reveal><summary>${esc(q.question)}${icon('plus')}</summary><div class="faq-answer"><p>${esc(q.answer)}</p></div></details>`).join('')}</div></div></section>`;
}
