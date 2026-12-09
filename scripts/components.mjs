import { illustration } from '../illustrations.mjs';

const esc = (text) => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function heroVisual(sector, key, icon) {
  if (key === 'espaces-verts') return `<figure class="hero-visual garden-hero"><img class="hero-image" src="${sector.image}" alt="${esc(sector.imageAlt)}" width="1400" height="933" fetchpriority="high"><div class="image-shade"></div><div class="visual-label">${icon(sector.icon)}<span>${sector.label}</span></div><figcaption class="visual-caption"><p>${sector.imageText}</p><strong>${sector.imageTitle}</strong><small>Image d’illustration</small></figcaption></figure>`;
  const shortLabels = key === 'informatique' ? ['Logiciels', 'Robotique', 'Sites web', 'Évolutions'] : ['Petit œuvre', 'Gros œuvre', 'Maçonneries'];
  const first = sector.services[0];
  return `<div class="hero-scene" data-scene-sector="${key}" data-scene="${first.id}"><div class="scene-topline"><span>${key === 'informatique' ? 'L’atelier numérique' : 'Votre projet prend forme'}</span><small>Illustration conceptuelle</small></div><div class="scene-canvas">${illustration(key)}</div><div class="scene-controls" role="group" aria-label="Explorer les prestations ${esc(sector.label)}">${sector.services.map((s,i) => `<button type="button" class="scene-choice" data-scene-select="${s.id}" aria-pressed="${i === 0}">${icon(s.icon)}<span>${shortLabels[i]}</span></button>`).join('')}</div><div class="scene-service"><div><p class="scene-kicker">${key === 'construction' ? 'Sur devis uniquement' : 'Choisissez votre point de départ'}</p><h2 id="scene-service-title">${esc(first.title)}</h2><p id="scene-service-description">${esc(first.text)}</p></div><a class="scene-service-open" href="#prestations" data-service="${first.id}" aria-haspopup="dialog" aria-controls="service-dialog">Explorer<span class="sr-only"> ${esc(first.title)}</span>${icon('plus')}</a></div></div>`;
}

export function servicesSection(sector, icon) {
  const categories = [...new Set(sector.services.map(s => s.category).filter(Boolean))];
  return `<section id="prestations" class="services-section section-pad container" aria-labelledby="services-title">
    <div class="section-heading" data-reveal><div><p class="eyebrow">${esc(sector.eyebrow)}</p><h2 id="services-title">${sector.serviceTitle}</h2></div><p class="section-intro">${esc(sector.serviceIntro)}</p></div>
    <div class="services-toolbar" data-reveal><div class="service-filters" role="group" aria-label="Filtrer les prestations"><button type="button" class="filter-button" data-filter="all" aria-pressed="true">Toutes les prestations</button>${categories.map(c => `<button type="button" class="filter-button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}</div><p id="filter-status" role="status" aria-live="polite">${sector.services.length} prestations à explorer</p></div>
    <div class="service-grid service-count-${sector.services.length}">
    ${sector.services.map((s, i) => `<article class="service-card tilt-card" data-category="${esc(s.category)}" data-reveal style="--reveal-delay:${(i % 3) * 70}ms">
      <div class="card-light" aria-hidden="true"></div><div class="service-card-top"><span class="service-icon">${icon(s.icon)}</span><span class="service-category">${esc(s.category)}</span></div>
      <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
      <ul class="service-benefits">${(s.benefits || []).map(b => `<li>${icon('check')}<span>${esc(b)}</span></li>`).join('')}</ul>
      <ul class="tags" aria-label="Exemples de besoins">${s.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <a href="#contact" class="service-details" data-service="${s.id}">Voir le détail de la prestation<span class="sr-only"> : ${esc(s.title)}</span>${icon('plus')}</a>
    </article>`).join('')}
    </div><p class="scope-note" data-reveal>${icon('check')} ${esc(sector.scope)}</p>
  </section>`;
}

export function showcaseSection(sector, key, icon) {
  const content = sector.showcase;
  if (!content) return '';
  return `<section class="showcase-section section-pad" aria-labelledby="showcase-title"><div class="container showcase-layout">
    <div class="showcase-art ${key === 'espaces-verts' ? '' : 'workflow-art'}" data-reveal><div class="art-grid" aria-hidden="true"></div>${key === 'espaces-verts' ? illustration(key) : `<div class="workflow-map"><p class="eyebrow">Une idée, un périmètre, un projet.</p>${content.points.map((p,i) => `<div class="workflow-node">${icon(['layers','sliders','check'][i])}<span>${esc(p)}</span></div>`).join('')}<span class="workflow-label">${esc(sector.fullName)}</span></div>`}<p class="art-caption">${esc(content.caption)}</p><span class="art-corner art-corner-top" aria-hidden="true"></span><span class="art-corner art-corner-bottom" aria-hidden="true"></span></div>
    <div class="showcase-copy" data-reveal style="--reveal-delay:120ms"><p class="eyebrow">${esc(content.eyebrow)}</p><h2 id="showcase-title">${esc(content.title).replaceAll('&lt;br&gt;', '<br>')}</h2><p class="showcase-description">${esc(content.text)}</p><div class="showcase-points">${content.points.map((p,i) => `<div class="showcase-point"><span>${icon(['layers','sliders','check'][i % 3])}</span><p>${esc(p)}</p></div>`).join('')}</div><a class="text-link" href="#prestations">Trouver la prestation qui vous correspond</a></div>
  </div></section>`;
}

export function examplesSection(sector, icon) {
  if (!sector.useCases?.length) return '';
  return `<section class="examples-section section-pad container" aria-labelledby="examples-title"><div class="section-heading" data-reveal><div><p class="eyebrow">Des possibilités très concrètes</p><h2 id="examples-title">Et si c’était<br><em>votre projet ?</em></h2></div><p class="section-intro">Quelques exemples de besoins pour vous projeter. Chaque demande est étudiée selon sa situation.</p></div>
    <div class="example-grid">${sector.useCases.map((c,i) => `<article class="example-card tilt-card" data-reveal style="--reveal-delay:${i*90}ms"><div class="example-icon">${icon(c.icon)}</div><p class="example-label">Exemple de besoin</p><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><a class="text-link" href="#contact">Parlons de votre projet<span class="sr-only"> : ${esc(c.title)}</span></a></article>`).join('')}</div>
  </section>`;
}

export function faqSection(sector, icon) {
  if (!sector.faq?.length) return '';
  return `<section class="faq-section section-pad container" aria-labelledby="faq-title"><div class="faq-layout"><div data-reveal><p class="eyebrow">Avant de se lancer</p><h2 id="faq-title">Vos questions.<br><em>Nos premiers repères.</em></h2><p class="section-intro">Un point à éclaircir ? Échangeons directement sur votre situation.</p><a class="text-link" href="#contact">Poser une question</a></div><div class="faq-list">${sector.faq.map((q,i) => `<details class="faq-item" data-reveal style="--reveal-delay:${i*55}ms"><summary>${esc(q.question)}${icon('plus')}</summary><div class="faq-answer"><p>${esc(q.answer)}</p></div></details>`).join('')}</div></div></section>`;
}
