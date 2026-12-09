/* Scènes de présentation : aucun envoi réseau, aucune donnée visiteur conservée. */
(() => {
  'use strict';
  const stage = document.querySelector('.hero-scene');
  const sector = window.EXELIUM_SITE?.sectors?.[stage?.dataset.sceneSector];
  if (!stage || !sector) return;
  const title = document.getElementById('scene-service-title');
  const description = document.getElementById('scene-service-description');
  const open = stage.querySelector('.scene-service-open');
  const choices = [...stage.querySelectorAll('[data-scene-select]')];
  function choose(id) {
    const index = sector.services.findIndex(service => service.id === id);
    if (index < 0) return;
    const service = sector.services[index];
    stage.dataset.scene = id;
    stage.dataset.sceneIndex = String(index);
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.sceneSelect === id)));
    stage.querySelectorAll('[data-robot-card]').forEach(card => card.classList.toggle('is-active', card.getAttribute('data-robot-card') === String(index)));
    if (title) title.textContent = service.title;
    if (description) description.textContent = service.text;
    if (open) { open.dataset.service = id; open.setAttribute('aria-label', `Explorer : ${service.title}`); }
  }
  choices.forEach(button => button.addEventListener('click', () => choose(button.dataset.sceneSelect)));
  choose(sector.services[0].id);
})();
