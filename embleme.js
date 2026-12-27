/* Accueil : l'emblème s'ouvre au défilement. Les images viennent de Blender (rendus/) ; ce script choisit et dessine la bonne.
   Position du récit t : 0 accueil, 1 logiciel, 2 automatisation, 3 web, 4 bois, 5 demande. Seize images par étape.
   Sans script, en pause, en mouvement réduit ou en économie de données : une image fixe par étape. */
(() => {
  'use strict';
  const toile = document.getElementById('scene'), dessin = toile?.getContext('2d');
  if (!dessin) return;
  const racine = document.documentElement, sections = [...document.querySelectorAll('[data-vue]')], demande = document.getElementById('contact');
  const debout = matchMedia('(max-width: 760px), (orientation: portrait)'), reduit = matchMedia('(prefers-reduced-motion: reduce)');
  const economie = !!navigator.connection?.saveData;
  const ETAPES = ['accueil', 'logiciel', 'auto', 'web', 'bois', 'demande'], PAS = 16;
  const BOUCLES = { 0: ['o', 13], 2: ['g', 12], 4: ['b', 8] }; // mouvement de repos : orbite, engrenages, braises
  const calme = () => economie || reduit.matches || racine.classList.contains('motion-paused');
  const borne = (v, a, b) => Math.min(b, Math.max(a, v)), douce = x => x * x * (3 - 2 * x);

  let images = new Map(), file = [], actifs = 0, zone = -1, lot = 0, L = 0, H = 0, tc = -1, fixe = 0, repos = 0, rang = -1, heure = 0, avant = 0, boucle = 0, souris = null, choix = -1, voile = 0, dernier = '';
  const nom = (genre, n) => `img/e-${debout.matches ? 'p' : 'l'}-${genre}${String(n).padStart(2, '0')}.webp`;
  const prete = cle => { const i = images.get(cle); return i?.complete && i.naturalWidth ? i : null; };

  // D'abord l'image d'accueil et une image sur huit du récit ; le reste arrive autour de l'étape regardée.
  const suivante = () => {
    const cle = file.shift(), mien = lot; if (!cle) return;
    const i = new Image(); i.decoding = 'async'; images.set(cle, i); actifs++;
    i.onload = i.onerror = () => { if (mien !== lot) return; actifs--; demander([]); dernier = ''; reveiller(); };
    i.src = nom(cle[0], cle.slice(1));
  };
  const demander = cles => {
    file = [...new Set([...cles, ...file])].filter(c => !images.has(c)); // la dernière demande passe devant
    while (actifs < 6 && file.length) suivante();
  };
  const charger = () => {
    lot++; actifs = 0; zone = -1; file = []; images = new Map(); dernier = '';
    demander(calme() ? ETAPES.map((_, i) => 'f' + i) : ['f0', ...Array.from({ length: 11 }, (_, i) => 't' + i * 8)]);
  };
  const approcher = etape => {
    zone = etape;
    const cles = ['f' + etape], debut = Math.max(0, etape - 1) * PAS, fin = Math.min(5, etape + 1) * PAS;
    for (const p of [4, 2, 1]) for (let n = debut; n <= fin; n += p) cles.push('t' + n);
    const [g, total] = BOUCLES[etape] || ['', 0];
    for (let i = 0; i < total; i++) cles.push(g + i);
    if (etape === 5) for (let i = 1; i < 5; i++) cles.push('f' + i); // décor du choix fait dans le formulaire
    demander(cles);
  };

  const mesurer = () => {
    const d = Math.min(devicePixelRatio || 1, 2, 2560 / Math.max(innerWidth, 1));
    L = toile.width = Math.round(toile.clientWidth * d); H = toile.height = Math.round(toile.clientHeight * d); dernier = '';
  };
  // Couvre l'écran ; l'objet, à droite (ou en haut debout), reste toujours cadré.
  const peindre = (image, alpha = 1, decale = 0) => {
    if (!image || alpha <= 0) return;
    const e = Math.max(L / image.naturalWidth, H / image.naturalHeight), l = image.naturalWidth * e, h = image.naturalHeight * e;
    dessin.globalAlpha = Math.min(1, alpha);
    dessin.drawImage(image, (L - l) * (debout.matches ? .5 : .72) - decale * L, debout.matches ? 0 : (H - h) / 2, l, h);
  };
  // Image demandée, ou la plus proche déjà reçue.
  const plusProche = n => { for (let k = 0; k <= PAS; k++) { const i = prete('t' + (n - k)) || prete('t' + (n + k)); if (i) return i; } return prete('f0'); };

  // Palier au centre de chaque section, trajet entre deux.
  const cible = () => {
    const milieu = innerHeight / 2, centres = sections.map(s => { const r = s.getBoundingClientRect(); return s === demande ? r.top + Math.min(r.height, innerHeight) / 2 : r.top + r.height / 2; });
    if (centres[0] >= milieu) return 0;
    for (let i = 0; i < centres.length - 1; i++) if (centres[i + 1] > milieu) return i + douce(borne(((milieu - centres[i]) / (centres[i + 1] - centres[i]) - .2) / .6, 0, 1));
    return centres.length - 1;
  };

  let prevu = 0;
  const reveiller = () => { prevu ||= requestAnimationFrame(image); };
  function image(maintenant) {
    prevu = 0;
    const dt = Math.min(.05, (maintenant - avant) / 1000 || .016); avant = maintenant;
    if (demande.nextElementSibling === null && demande.parentElement.getBoundingClientRect().bottom < 0) return; // décor entièrement couvert
    const but = cible(), arrete = calme();
    if (!arrete && Math.round(but) !== zone) approcher(Math.round(but));
    if (tc < 0 || arrete) tc = arrete ? Math.round(but) : but;
    else { tc += (but - tc) * (1 - Math.exp(-dt * 8)); if (Math.abs(but - tc) < .004) tc = but; }
    const proche = Math.round(tc), pose = Math.abs(tc - proche) < .012;
    if (pose && proche !== rang) { rang = proche; boucle = 0; }
    repos = arrete ? 1 : borne(repos + (pose && proche === rang ? dt / .45 : -dt / .12), 0, 1);
    boucle += dt;

    const c = ETAPES.indexOf(demande.dataset.choix), veut = tc > 4.6 && c > 0;
    if (veut && c !== choix && voile <= 0) choix = c;
    voile = arrete ? +(veut && c === choix) : borne(voile + (veut && c === choix ? dt : -dt) / .4, 0, 1);

    const n = tc * PAS, bas = Math.floor(n), reste = n - bas, cycle = !arrete && BOUCLES[rang];
    const mouvant = Math.abs(but - tc) > 0 || (repos < 1 && pose) || (repos > 0 && !pose) || (voile > 0 && voile < 1) || (veut && c !== choix) || (cycle && pose);
    const cle = `${n.toFixed(3)}|${repos.toFixed(2)}|${voile.toFixed(2)}|${choix}`;
    if (cle !== dernier || cycle) {
      dernier = cle;
      dessin.globalAlpha = 1; dessin.fillStyle = '#000712'; dessin.fillRect(0, 0, L, H);
      if (repos < 1 || !prete('f' + rang)) { peindre(plusProche(bas)); if (reste > .03) peindre(prete('t' + (bas + 1)), reste); }
      if (repos > 0) {
        peindre(prete('f' + rang), repos);
        if (cycle && [...Array(cycle[1]).keys()].every(i => prete(cycle[0] + i))) {
          const [g, total] = cycle, entree = Math.min(1, boucle / .8);
          let p;
          if (g === 'g') p = (boucle * 4.2) % total;                                       // un pas de dent, sans fin
          else if (g === 'b') p = (total - 1) * (.5 - .5 * Math.cos(boucle * 1.1));        // les braises respirent
          else { const but = souris ?? .5 + .42 * Math.sin(boucle * .5); fixe += (but - fixe) * (1 - Math.exp(-dt * 3)); p = fixe * (total - 1); } // l'emblème suit la souris
          const a = Math.floor(p), suite = g === 'g' ? (a + 1) % total : Math.min(total - 1, a + 1);
          peindre(prete(g + a), repos * entree); peindre(prete(g + suite), repos * entree * (p - a));
        } else if (rang === 0) fixe = .5;
      }
      if (voile > 0) {
        const k = douce(voile), d = debout.matches ? 0 : .4;
        dessin.globalAlpha = k; dessin.fillStyle = '#000712'; dessin.fillRect(0, 0, L, H);
        peindre(prete('f' + choix) || plusProche(choix * PAS), k, d);
        if (d) { const g = dessin.createLinearGradient(L * .42, 0, L * .62, 0); g.addColorStop(0, '#00071200'); g.addColorStop(1, '#000712'); dessin.globalAlpha = k; dessin.fillStyle = g; dessin.fillRect(L * .42, 0, L * .58, H); }
      }
      if (!racine.classList.contains('anime') && [...images.keys()].some(prete)) racine.classList.add('anime');
      const sens = but >= tc ? 1 : -1; for (let k = 1; k < 4; k++) prete('t' + (bas + sens * k))?.decode?.().catch(() => {});
    }
    if (mouvant && !document.hidden) reveiller();
  }

  addEventListener('scroll', reveiller, { passive: true });
  addEventListener('resize', () => { mesurer(); reveiller(); });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { souris = borne(e.clientX / innerWidth, 0, 1); reveiller(); } }, { passive: true });
  document.addEventListener('visibilitychange', reveiller);
  document.documentElement.addEventListener('pointerleave', () => { souris = null; });
  debout.addEventListener('change', () => { charger(); reveiller(); });
  let etait = calme();
  new MutationObserver(() => {
    if (calme() === etait) return;
    etait = calme();
    if ((!etait && !images.has('t8') && !file.includes('t8')) || (etait && ETAPES.some((_, i) => !images.has('f' + i)))) charger();
    dernier = ''; reveiller();
  }).observe(racine, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(reveiller).observe(demande, { attributes: true, attributeFilter: ['data-choix'] });
  mesurer(); charger(); reveiller();
})();
