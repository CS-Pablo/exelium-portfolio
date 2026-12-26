/* Accueil : ambiance de la section, demande guidée en trois étapes. Sans ce script, le formulaire reste complet. */
(() => {
  'use strict';
  const racine = document.documentElement, sections = [...document.querySelectorAll('[data-vue]')], form = document.getElementById('quote-form');
  const demande = document.getElementById('contact');
  const debout = matchMedia('(max-width: 760px), (orientation: portrait)'), textes = [...document.querySelectorAll('.pose:not(.demande) .pose-texte > *')];

  // Bleu pour l'informatique, braise pour le bois ; en portrait, le texte s'efface avant de passer sur l'atelier.
  let attente = 0;
  const suivre = () => {
    attente = 0;
    const milieu = innerHeight / 2, s = sections.find(q => q.getBoundingClientRect().bottom > milieu) || demande;
    racine.dataset.ambiance = (s === demande ? demande.dataset.choix : s.dataset.vue) === 'bois' ? 'bois' : 'bleu';
    textes.forEach(t => { t.style.opacity = debout.matches ? Math.min(1, Math.max(0, (t.getBoundingClientRect().top / innerHeight - .36) / .12)) : ''; });
  };
  const planifier = () => { attente ||= requestAnimationFrame(suivre); };
  addEventListener('scroll', planifier, { passive: true });
  addEventListener('resize', planifier);
  suivre();
  if (!form) return;

  const etapes = [...form.querySelectorAll('.etape')], $ = id => document.getElementById(id);
  const suite = $('etape-suite'), retour = $('etape-retour'), envoi = form.querySelector('.form-submit'), avance = $('etape-avance'), resume = $('resume'), alerte = $('etape-alerte');
  const groupes = [...form.querySelectorAll('[data-pour]')], commune = $('location');
  let etape = 0;
  const choisi = nom => form.querySelector(`[name="${nom}"]:checked`);

  const accorder = () => {
    const service = choisi('service'), vue = service?.dataset.scene || '';
    demande.dataset.choix = vue;
    demande.dataset.buches = choisi('details')?.dataset.buches || '';
    const bois = vue === 'bois';
    groupes.forEach(g => {
      const actif = (g.dataset.pour === 'bois') === bois;
      g.hidden = !actif; g.disabled = !actif; // un groupe désactivé n'est ni validé ni envoyé
    });
    commune.required = bois;
    commune.labels[0].querySelector('span').textContent = bois ? '(requis)' : '(facultatif)';
    const details = choisi('details');
    resume.textContent = [service?.value, details && !details.closest('[data-pour]').disabled && details.value].filter(Boolean).join(', ');
    planifier();
  };
  const afficher = (n, bouge) => {
    form.classList.toggle('recule', n < etape); form.classList.toggle('va', !!bouge);
    etape = n; alerte.hidden = true;
    etapes.forEach((e, i) => { e.hidden = i !== n; });
    avance.textContent = `Étape ${n + 1} sur ${etapes.length}`;
    form.style.setProperty('--n', (n + 1) / etapes.length);
    retour.hidden = !n; suite.hidden = n === etapes.length - 1; envoi.hidden = !suite.hidden;
    if (bouge) [...etapes[n].querySelectorAll('input:checked, input')].find(c => c.offsetParent && !c.matches(':disabled'))?.focus({ preventScroll: true });
  };
  const avancer = () => {
    if (!choisi(etape ? 'details' : 'service') || (etape && choisi('details').matches(':disabled'))) { alerte.hidden = false; return; }
    afficher(etape + 1, true);
  };
  suite.addEventListener('click', avancer);
  retour.addEventListener('click', () => afficher(etape - 1, true));
  form.addEventListener('change', () => { alerte.hidden = true; accorder(); });
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && etape < etapes.length - 1 && e.target.matches('input')) { e.preventDefault(); avancer(); } });
  document.querySelectorAll('[data-choisir]').forEach(a => a.addEventListener('click', () => {
    const c = form.querySelector(`[data-scene="${a.dataset.choisir}"]`); if (c) { c.checked = true; accorder(); afficher(1); }
  }));
  form.classList.add('guidee');
  addEventListener('pageshow', accorder); // choix conservés par le navigateur au retour arrière
  accorder(); afficher(0);
})();
