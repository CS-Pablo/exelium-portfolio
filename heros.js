/* Héros des pages intérieures : l'image fixe s'anime avec les mêmes boucles que l'accueil
   (engrenages, braises, orbite du logo). Image seule en pause, mouvement réduit, économie de données ou sans script. */
(() => {
  'use strict';
  const fond = document.querySelector('[data-boucle]');
  if (!fond || navigator.connection?.saveData) return;
  const racine = document.documentElement, genre = fond.dataset.boucle, total = { g: 12, b: 8, o: 13 }[genre];
  const debout = matchMedia('(max-width: 760px), (orientation: portrait)'), reduit = matchMedia('(prefers-reduced-motion: reduce)');
  const toile = document.createElement('canvas'), dessin = toile.getContext('2d');
  let images = [], lot = 0, visible = true, prevu = 0, avant = 0, temps = 0;

  const actif = () => images.length && visible && !document.hidden && !reduit.matches && !racine.classList.contains('motion-paused');
  const reveiller = () => { if (actif() && !prevu) { avant = 0; prevu = requestAnimationFrame(image); } };
  // Position dans la boucle ; l'orbite part du milieu, qui est exactement l'image fixe.
  const position = () => genre === 'g' ? temps * 3 % total
    : genre === 'b' ? (total - 1) * (.5 - .5 * Math.cos(temps * 1.1))
    : (total - 1) * (.5 + .42 * Math.sin(temps * .4));

  function image(maintenant) {
    prevu = 0;
    if (!actif()) return;
    prevu = requestAnimationFrame(image);
    if (avant && maintenant - avant < 30) return; // 30 images par seconde suffisent ici
    temps += avant ? Math.min(.1, (maintenant - avant) / 1000) : 0; avant = maintenant;
    const p = position(), bas = Math.floor(p), haut = genre === 'g' ? (bas + 1) % total : Math.min(total - 1, bas + 1);
    dessin.globalAlpha = 1; dessin.drawImage(images[bas], 0, 0);
    dessin.globalAlpha = p - bas; dessin.drawImage(images[haut], 0, 0);
    toile.classList.add('prete');
  }

  async function charger() {
    if (reduit.matches || racine.classList.contains('motion-paused')) return;
    const mien = ++lot, cadre = debout.matches ? 'p' : 'l';
    images = []; toile.classList.remove('prete');
    const liste = Array.from({ length: total }, (_, n) => Object.assign(new Image(), { src: `img/e-${cadre}-${genre}${String(n).padStart(2, '0')}.webp` }));
    try { await Promise.all(liste.map(i => i.decode())); } catch { return; } // une image manque : l'image fixe reste
    if (mien !== lot) return;
    toile.width = liste[0].naturalWidth; toile.height = liste[0].naturalHeight; images = liste; reveiller();
  }
  const reprendre = () => { if (images.length) reveiller(); else charger(); };

  fond.append(toile);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; reveiller(); }).observe(fond);
  new MutationObserver(reprendre).observe(racine, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', reveiller);
  debout.addEventListener('change', charger);
  reduit.addEventListener('change', reprendre);
  if (document.readyState === 'complete') charger(); else addEventListener('load', charger, { once: true });
})();
