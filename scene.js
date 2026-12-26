/* Atelier 3D : un bras robot assemble ce que propose Exelium. Le défilement (ou la demande) choisit l'ouvrage.
   Illustration : ni stock, ni matériel réel. Géométrie entièrement calculée, aucun modèle chargé. */
(() => {
  'use strict';
  const canvas = document.getElementById('scene'), T = window.THREE;
  if (!canvas || !T) return;
  let renderer;
  try { renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch { return; } // sans WebGL, l'image fixe reste affichée

  const racine = document.documentElement;
  const calme = () => racine.classList.contains('motion-paused'); // bouton Pause ou mouvement réduit (app.js)
  const borne = x => Math.min(1, Math.max(0, x)), doux = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
  const pose3 = t => 1 - (1 - t) ** 3;
  const V = (x, y, z) => new T.Vector3(x, y, z);

  T.ColorManagement.legacyMode = false;
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 1, 80);

  // Reflets : un petit studio lumineux calculé une fois
  {
    const studio = new T.Scene(), g = new T.BoxGeometry(1, 1, 1);
    const mur = new T.Mesh(g, new T.MeshBasicMaterial({ color: '#7d93a6', side: T.BackSide })); mur.scale.setScalar(20); studio.add(mur);
    for (const [x, y, z, a, b, c, k] of [[0, 9, 0, 9, .2, 6, 5], [-9, 3, 4, .2, 6, 5, 3.2], [9, 2, 2, .2, 7, 3, 2.4], [0, 2, 9, 7, 3, .2, 1.5], [0, -9, 0, 18, .2, 18, .25]]) {
      const o = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(k, k, k) })); o.position.set(x, y, z); o.scale.set(a, b, c); studio.add(o);
    }
    const p = new T.PMREMGenerator(renderer); scene.environment = p.fromScene(studio, .03).texture; p.dispose();
  }
  scene.add(new T.HemisphereLight('#ffffff', '#5f7488', .25));
  const soleil = new T.DirectionalLight('#fff6ea', 1.3); soleil.position.set(4.5, 10, 7); scene.add(soleil);
  soleil.castShadow = true; soleil.shadow.mapSize.set(2048, 2048); soleil.shadow.normalBias = .025; soleil.shadow.radius = 5;
  Object.assign(soleil.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 26 });

  // --- Matières ---
  const mat = (color, roughness = .6, plus) => new T.MeshStandardMaterial({ color, roughness, envMapIntensity: .55, ...plus });
  const toile = (w, h, dessin) => { const c = document.createElement('canvas'); c.width = w; c.height = h; dessin(c.getContext('2d')); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; };
  let graine = 7; const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;
  const cernes = toile(256, 256, g => {
    g.fillStyle = '#dcae74'; g.fillRect(0, 0, 256, 256);
    for (let r = 122; r > 3; r -= 5 + alea() * 5) { g.beginPath(); for (let a = 0; a <= 6.4; a += .2) { const q = r + Math.sin(a * 3 + 1) * 2.4 + Math.sin(a * 5) * 1.6; g.lineTo(128 + Math.cos(a) * q, 128 + Math.sin(a) * q); } g.strokeStyle = `rgba(136,82,36,${.3 + alea() * .4})`; g.lineWidth = 1 + alea() * 2.2; g.stroke(); }
    g.strokeStyle = 'rgba(92,52,22,.75)'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { const a = i * 1.27; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(a) * 74, 128 + Math.sin(a) * 74); g.stroke(); }
  });
  const ecorceT = toile(256, 256, g => {
    g.fillStyle = '#6f4d35'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i++) { g.fillStyle = alea() > .5 ? 'rgba(38,22,13,.5)' : 'rgba(166,128,96,.35)'; g.fillRect(alea() * 256, alea() * 256, 2 + alea() * 5, 14 + alea() * 46); }
  });
  const fibreT = toile(128, 256, g => { g.fillStyle = '#e0b680'; g.fillRect(0, 0, 128, 256); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(150,96,48,${alea() * .3})`; g.fillRect(alea() * 128, 0, 1 + alea() * 2, 256); } });
  const M = {
    laque: mat('#f3f6f8', .32), acier: mat('#c3ccd4', .28, { metalness: .9, envMapIntensity: 1 }), nuit: mat('#0b2a45', .4), noir: mat('#12181e', .55),
    bleu: mat('#0f9fe0', .4), clair: mat('#bfe6fa', .55), orange: mat('#ff8a2a', .5), blanc: mat('#ffffff', .55), gris: mat('#c4d0da', .6),
    plateau: mat('#cbd6df', .55), ecran: mat('#0a2238', .25), carton: mat('#d99a5b', .85), bande: mat('#fff3e2', .8),
    cernes: mat('#ffffff', .85, { map: cernes }), ecorce: mat('#ffffff', .95, { map: ecorceT }), fibre: mat('#ffffff', .85, { map: fibreT, side: T.DoubleSide }), planche: mat('#c08a55', .8)
  };
  const logo = new T.TextureLoader().load('img/logo.png', () => reveiller()); logo.encoding = T.sRGBEncoding; logo.anisotropy = 8;
  M.logo = mat('#ffffff', .35, { map: logo, transparent: true });

  // --- Outils de forme ---
  const maille = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); return o; };
  const boite = (l, h, p, m, x, y, z) => maille(new T.BoxGeometry(l, h, p), m, x, y, z);
  const tube = (r, h, m, x, y, z, r2 = r, n = 40) => maille(new T.CylinderGeometry(r2, r, h, n), m, x, y, z);
  const axeZ = o => { o.rotation.x = Math.PI / 2; return o; };
  const groupe = (...o) => { const g = new T.Group(); if (o.length) g.add(...o); return g; };
  // plaque aux coins ronds, face avant vers +z
  const plaque = (l, h, p, r, m, x, y, z, b = Math.min(.018, p / 3)) => {
    const s = new T.Shape(), a = l / 2 - b, c = h / 2 - b, q = Math.max(.002, Math.min(r, a, c));
    s.moveTo(-a + q, -c); s.lineTo(a - q, -c); s.absarc(a - q, -c + q, q, -Math.PI / 2, 0); s.lineTo(a, c - q); s.absarc(a - q, c - q, q, 0, Math.PI / 2);
    s.lineTo(-a + q, c); s.absarc(-a + q, c - q, q, Math.PI / 2, Math.PI); s.lineTo(-a, -c + q); s.absarc(-a + q, -c + q, q, Math.PI, Math.PI * 1.5);
    const g = new T.ExtrudeGeometry(s, { depth: p - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0, -p / 2 + b);
    return maille(g, m, x, y, z);
  };
  // segment de bras : deux disques reliés, le long de +y
  const membre = (r1, r2, l, p, m) => {
    const s = new T.Shape(), a = Math.asin((r1 - r2) / l), b = .035;
    s.absarc(0, 0, r1 - b, Math.PI - a, Math.PI * 2 + a); s.absarc(0, l, r2 - b, a, Math.PI - a);
    const g = new T.ExtrudeGeometry(s, { depth: p - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 28 }); g.translate(0, 0, -p / 2 + b); return maille(g, m);
  };
  // fond les pièces fixes d'un groupe en une maille par matière : beaucoup moins d'appels de dessin
  const fondre = g => {
    g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), lots = new Map();
    g.traverse(o => { if (o.isMesh) { const q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld)); lots.has(o.material) ? lots.get(o.material).push(q) : lots.set(o.material, [q]); } });
    g.clear();
    for (const [m, l] of lots) {
      const f = new T.BufferGeometry();
      for (const [n, t] of [['position', 3], ['normal', 3], ['uv', 2]]) { const d = new Float32Array(l.reduce((s, q) => s + q.attributes[n].count * t, 0)); let k = 0; for (const q of l) { d.set(q.attributes[n].array, k); k += q.attributes[n].count * t; } f.setAttribute(n, new T.BufferAttribute(d, t)); }
      const o = new T.Mesh(f, m); o.castShadow = m !== M.logo; o.receiveShadow = true; g.add(o);
    }
    return g;
  };

  // --- Plateau et bras ---
  const monde = new T.Group(); scene.add(monde);
  const anneau = (r, e, m, y) => { const o = maille(new T.TorusGeometry(r, e, 10, 120), m, 0, y, 0); o.rotation.x = Math.PI / 2; return o; };
  monde.add(fondre(groupe(tube(3.95, .2, M.plateau, 0, -.1, 0, 3.95, 120), anneau(3.95, .05, M.bleu, -.02), anneau(1.05, .02, M.bleu, .004))));

  const HS = 1.06, L1 = 2, L2 = 1.78, MAIN = .5;
  const socle = groupe(tube(.82, .16, M.nuit, 0, .08, 0, .76), tube(.62, .16, M.acier, 0, .24, 0, .56));
  for (let i = 0; i < 8; i++) socle.add(tube(.045, .06, M.acier, Math.cos(i * .785) * .7, .18, Math.sin(i * .785) * .7, .045, 6));
  fondre(socle);
  const corps = fondre(groupe(tube(.5, .26, M.laque, 0, .42, 0, .46), plaque(.62, .74, .2, .1, M.laque, 0, .82, .36, .03), plaque(.62, .74, .2, .1, M.laque, 0, .82, -.36, .03), plaque(.5, .34, .5, .08, M.nuit, -.34, .62, 0, .03),
    axeZ(tube(.33, .96, M.nuit, 0, HS, 0)), axeZ(tube(.345, .05, M.bleu, 0, HS, .4)), axeZ(tube(.345, .05, M.bleu, 0, HS, -.4)),
    maille(new T.CircleGeometry(.29, 48), M.logo, 0, HS, .486), (() => { const o = maille(new T.CircleGeometry(.29, 48), M.logo, 0, HS, -.486); o.rotation.y = Math.PI; return o; })()));
  const cable = (pts, r = .035) => maille(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p))), 30, r, 8), M.noir);
  const bras1 = fondre(groupe(membre(.32, .27, L1, .42, M.laque), plaque(.2, 1.05, .46, .08, M.nuit, 0, 1, 0, .02), axeZ(tube(.25, .66, M.nuit, 0, L1, 0)), axeZ(tube(.262, .04, M.bleu, 0, L1, .27)), axeZ(tube(.262, .04, M.bleu, 0, L1, -.27)), axeZ(tube(.11, .72, M.acier, 0, L1, 0))));
  const bras2 = fondre(groupe(membre(.25, .15, L2, .3, M.laque), plaque(.42, .44, .36, .08, M.nuit, -.24, .06, 0, .03), axeZ(tube(.13, .4, M.nuit, 0, L2, 0)), axeZ(tube(.14, .03, M.bleu, 0, L2, .17)),
    cable([[-.36, .22, .1], [-.4, .55, .12], [-.2, .95, .16], [-.16, 1.4, .13], [-.08, L2 - .05, .1]])));
  const main = new T.Group(), doigts = [-1, 1].map(s => fondre(groupe(boite(.05, .2, .12, M.nuit, 0, -.4, 0), boite(.035, .06, .15, M.orange, -s * .012, -.48, 0))));
  main.add(fondre(groupe(maille(new T.SphereGeometry(.14, 28, 20), M.nuit), tube(.085, .2, M.acier, 0, -.17), tube(.1, .03, M.bleu, 0, -.2), plaque(.34, .11, .17, .03, M.laque, 0, -.29))), ...doigts);
  const tourelle = new T.Group(); tourelle.add(corps, bras1); bras1.add(bras2); monde.add(socle, tourelle, main);

  const BAS = V(0, -1, 0), W = V(), Qm = new T.Quaternion();
  // pose le bout de la pince en `p`, dirigée selon `d`
  const articuler = (p, d, serre, e) => {
    W.copy(p).addScaledVector(d, -MAIN);
    const r = Math.max(.35, Math.hypot(W.x, W.z)), h = W.y - HS, D = Math.min(L1 + L2 - .02, Math.max(.6, Math.hypot(r, h)));
    const a1 = Math.atan2(h, r) + Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)), pli = Math.PI - Math.acos((L1 * L1 + L2 * L2 - D * D) / (2 * L1 * L2));
    const c = i => (1 - pose3(borne(e * 4 - i))) * (5 + i);
    socle.position.y = c(0); tourelle.position.y = c(.3);
    tourelle.rotation.y = Math.atan2(-W.z, W.x);
    bras1.position.set(0, HS + c(1), 0); bras1.rotation.z = a1 - Math.PI / 2;
    bras2.position.set(0, L1 + c(2), 0); bras2.rotation.z = -pli;
    main.position.copy(W); main.position.y += c(3) * 1.4;
    Qm.setFromUnitVectors(BAS, d); main.quaternion.copy(Qm);
    doigts.forEach((o, i) => o.position.x = (i ? 1 : -1) * mix(.15, .075, serre));
    for (const o of [socle, tourelle, main]) o.visible = e > 0;
  };

  // --- Poste écran ---
  const poste = new T.Group(); poste.position.set(-2.25, 0, -1.0); poste.rotation.y = .16; monde.add(poste);
  const YE = 1.62;
  poste.add(fondre(groupe(plaque(2.92, 1.94, .12, .1, M.laque, 0, YE, -.07, .025), plaque(2.74, 1.76, .05, .05, M.ecran, 0, YE, -.012), boite(.24, .66, .1, M.acier, 0, .5, -.16), (() => { const o = plaque(1.15, .7, .06, .16, M.acier, 0, .03, -.08); o.rotation.x = -Math.PI / 2; return o; })())));
  const face = (m, x, y, l, h, r = .03, z = .04) => plaque(l, h, .02, r, m, x, y, z, .004);
  const rond = (m, x, y, r, z = .04) => axeZ(tube(r, .02, m, x, y, z, r, 28));
  const tuile = (x, y, l, h, m, ...o) => { const g = fondre(groupe(plaque(l, h, .06, .05, m), ...o)); g.userData.but = V(x, YE + y, .05); return g; };
  const logiciel = [
    tuile(-1.12, 0, .36, 1.6, M.bleu, rond(M.blanc, 0, .62, .08), ...[.32, .12, -.08, -.28].map(y => face(M.clair, 0, y, .2, .07))),
    tuile(.2, .67, 2.18, .26, M.blanc, face(M.gris, -.62, 0, .72, .1), rond(M.orange, .94, 0, .07), rond(M.gris, .74, 0, .07)),
    tuile(-.56, .28, .66, .4, M.blanc, rond(M.bleu, -.2, .06, .07), face(M.nuit, .08, .07, .28, .07), face(M.gris, 0, -.1, .48, .05)),
    tuile(.2, .28, .66, .4, M.blanc, rond(M.orange, -.2, .06, .07), face(M.nuit, .06, .07, .24, .07), face(M.gris, 0, -.1, .48, .05)),
    tuile(.96, .28, .66, .4, M.blanc, rond(M.nuit, -.2, .06, .07), face(M.nuit, .09, .07, .3, .07), face(M.gris, 0, -.1, .48, .05)),
    tuile(-.18, -.37, 1.42, .82, M.blanc, ...[.2, .34, .27, .46, .4, .6].map((h, i) => face(i === 5 ? M.orange : M.bleu, -.52 + i * .21, -.32 + h / 2, .13, h, .02))),
    tuile(.94, -.37, .7, .82, M.blanc, ...[.26, .09, -.08, -.25].flatMap((y, i) => [rond(i < 3 ? M.bleu : M.gris, -.23, y, .05), face(M.gris, .07, y, .38, .06)]))
  ];
  const disque = (r, m, x, y, z, a = 0, b = Math.PI * 2) => maille(new T.CircleGeometry(r, 40, a, b), m, x, y, z);
  const tel = fondre(groupe(plaque(.72, 1.38, .08, .11, M.nuit), plaque(.64, 1.28, .02, .08, M.blanc, 0, 0, .042, .004), face(M.bleu, 0, .36, .56, .44, .05, .056), disque(.09, M.bande, .14, .44, .069), disque(.17, M.nuit, -.1, .15, .069, 0, Math.PI), face(M.nuit, -.08, .02, .38, .07, .02, .056), face(M.gris, 0, -.1, .54, .05, .02, .056), face(M.gris, -.06, -.19, .42, .05, .02, .056), face(M.orange, 0, -.4, .54, .16, .08, .056)));
  tel.userData.but = V(1.42, .74, .72); tel.userData.tourne = -.3;
  const web = [
    tuile(0, .73, 2.56, .18, M.blanc, rond(M.orange, -1.16, 0, .035), rond(M.bleu, -1.05, 0, .035), rond(M.gris, -.94, 0, .035), face(M.gris, .1, 0, 1.6, .08, .04)),
    tuile(0, .2, 2.56, .82, M.bleu, disque(.17, M.bande, .82, .14, .036), disque(.62, M.nuit, .66, -.4, .034, .02, Math.PI - .04), disque(.4, M.clair, 1.02, -.4, .035, .02, Math.PI * .62), face(M.blanc, -.66, .18, .92, .11), face(M.blanc, -.8, .02, .64, .11), face(M.orange, -.93, -.22, .38, .14, .07)),
    ...[-.87, 0, .87].map((x, i) => tuile(x, -.54, .8, .54, M.blanc, face([M.clair, M.orange, M.bleu][i], 0, .08, .68, .26), face(M.nuit, -.12, -.13, .44, .05), face(M.gris, -.05, -.21, .58, .035))),
    tel
  ];
  for (const o of [...logiciel, ...web]) poste.add(o);

  // --- Bois ---
  const LB = .98, RB = .205;
  const buche = n => {
    const g = new T.Group(), pas = Math.PI * 2 / n;
    for (let k = 0; k < n; k++) {
      const a = k * pas, m = a + pas / 2, q = new T.Group(), e = n > 1 ? .014 : 0; q.position.set(Math.sin(m) * e, 0, Math.cos(m) * e);
      q.add(maille(new T.CylinderGeometry(RB, RB, LB, Math.ceil(30 / n), 1, true, a, pas), M.ecorce));
      const h = maille(new T.CircleGeometry(RB, Math.ceil(30 / n), a - Math.PI / 2, pas), M.cernes, 0, LB / 2, 0); h.rotation.x = -Math.PI / 2;
      const b = maille(new T.CircleGeometry(RB, Math.ceil(30 / n), Math.PI / 2 - a - pas, pas), M.cernes, 0, -LB / 2, 0); b.rotation.x = Math.PI / 2; q.add(h, b);
      if (n > 1) for (const t of [a, a + pas]) { const f = maille(new T.PlaneGeometry(RB, LB), M.fibre, Math.sin(t) * RB / 2, 0, Math.cos(t) * RB / 2); f.rotation.y = t - Math.PI / 2; q.add(f); }
      g.add(q);
    }
    g.rotation.set(Math.PI / 2, 0, 0); return g;
  };
  const chai = new T.Group(); chai.position.set(2.12, 0, -.5); chai.rotation.y = -.2; monde.add(chai);
  { const s = groupe(); for (const z of [-.32, .32]) { s.add(boite(2.3, .07, .08, M.nuit, 0, .1, z)); for (const x of [-1.12, 1.12]) s.add(boite(.07, 1.95, .08, M.nuit, x, 1.0, z), boite(.09, .05, .1, M.orange, x, 1.99, z)); } for (const x of [-1.12, 1.12]) s.add(boite(.07, .07, .7, M.nuit, x, .1, 0), boite(.05, .05, .7, M.nuit, x, 1.75, 0)); chai.add(fondre(s)); }
  const bois = [];
  for (let r = 0; r < 4; r++) for (let k = 0; k < 5 - r % 2; k++) {
    const i = bois.length, b = buche([2, 1, 4, 1, 2, 4, 1][i % 7]), g = fondre(groupe(b)), t = groupe(g); g.rotation.z = alea() * 6.28;
    t.userData.but = V((k - (r % 2 ? 1.5 : 2)) * .418, .145 + RB + r * .364, (alea() - .5) * .07); bois.push(t); chai.add(t);
  }

  // --- Bac de pièces, convoyeur et palette ---
  const bac = fondre(groupe(boite(1.16, .05, .78, M.nuit, 0, .03, 0), boite(1.16, .42, .05, M.bleu, 0, .22, .37), boite(1.16, .42, .05, M.bleu, 0, .22, -.37), boite(.05, .42, .78, M.bleu, .56, .22, 0), boite(.05, .42, .78, M.bleu, -.56, .22, 0), boite(1.2, .05, .07, M.laque, 0, .44, .37), boite(1.2, .05, .07, M.laque, 0, .44, -.37), boite(.07, .05, .8, M.laque, .56, .44, 0), boite(.07, .05, .8, M.laque, -.56, .44, 0)));
  bac.position.set(.15, 0, 2.2); monde.add(bac);
  const ligne = new T.Group(); monde.add(ligne);
  { const s = groupe(boite(3, .1, .62, M.noir, 1.95, .6, 1.95), boite(3.05, .18, .06, M.laque, 1.95, .58, 2.29), boite(3.05, .18, .06, M.laque, 1.95, .58, 1.61), boite(3.05, .04, .065, M.bleu, 1.95, .58, 2.291));
    for (const x of [.65, 1.95, 3.2]) for (const z of [1.65, 2.25]) s.add(boite(.08, .52, .08, M.nuit, x, .26, z));
    for (const x of [.45, 3.45]) s.add(axeZ(tube(.09, .6, M.acier, x, .57, 1.95)));
    for (const x of [-.52, 0, .52]) s.add(boite(.1, .1, 1.1, M.planche, -1.35 + x, .05, 1.9)); for (let i = 0; i < 6; i++) s.add(boite(1.2, .035, .14, M.planche, -1.35, .12, 1.42 + i * .192));
    ligne.add(fondre(s)); }
  const colis = Array.from({ length: 8 }, (_, i) => { const g = fondre(groupe(plaque(.46, .4, .46, .02, M.carton, 0, 0, 0, .012), boite(.465, .405, .1, M.bande, 0, 0, 0), boite(.16, .1, .01, i % 3 ? M.bleu : M.orange, .1, -.08, .232))); g.userData.but = V(-1.35 + (i % 2 ? .25 : -.25), .34 + (i > 3) * .41, 1.9 + (i % 4 > 1 ? .25 : -.25)); ligne.add(g); return g; });

  // --- Ouvrages : `v` pièces posées, une après l'autre, par le bras ---
  const SOURCE = V(.15, .75, 2.2), Yaxe = V(0, 1, 0);
  const ouvrages = {
    logiciel: { p: logiciel, repere: poste, vite: 1.5, v: 4, but: 4 }, web: { p: web, repere: poste, vite: 1.4, v: 0, but: 0 },
    bois: { p: bois, repere: chai, vite: 1.9, v: 9, but: 9, haut: RB }, auto: { p: colis, repere: ligne, vite: 1.15, v: 0, but: 0, haut: .2, tapis: true }
  };
  monde.updateMatrixWorld(true);
  for (const o of Object.values(ouvrages)) {
    const ecran = o.repere === poste; o.dir = ecran ? V(0, 0, -1).transformDirection(poste.matrixWorld) : BAS.clone();
    o.prise = ecran ? o.dir.clone().multiplyScalar(-.05) : V(0, o.haut, 0);
    for (const q of o.p) { q.userData.pos = q.userData.but.clone(); q.userData.but = o.repere.localToWorld(q.userData.but.clone()); q.rotation.y = q.userData.tourne || 0; q.position.copy(q.userData.pos); }
  }
  const presence = { bras: 0, ligne: 0, ecran: 1 };

  // --- Vues : cible, azimut et hauteur en degrés, largeur et hauteur du monde à cadrer ---
  const vues = {
    accueil: { t: [0, 1.42, .1], a: 3, e: 15, l: 8.1, h: 4.6, f: { logiciel: 4, bois: 12 }, r: [1.3, 2.5, 1.3] },
    logiciel: { t: [-1.35, 1.5, 0], a: -9, e: 9, l: 5.3, h: 3.8, f: { logiciel: 7, bois: 12 }, r: [1.5, 2.3, 1.2] },
    auto: { t: [.4, 1.05, .9], a: -10, e: 22, l: 7.7, h: 4, sans: true, f: { bois: 12, auto: 8 }, r: [.5, 2.1, 1.7] },
    web: { t: [-1.2, 1.45, 0], a: -5, e: 7, l: 5.2, h: 3.8, f: { web: 6, bois: 12 }, r: [1.6, 2.3, 1.1] },
    bois: { t: [.6, 1.35, .1], a: 7, e: 11, l: 7, h: 3.8, sans: true, f: { bois: 18 }, r: [-.7, 2.4, 1.4] }
  };
  const sections = [...document.querySelectorAll('[data-vue]')];
  const vueDe = s => { const n = s.dataset.vue === 'demande' ? s.dataset.choix || 'accueil' : s.dataset.vue, q = vues[n]; return s.dataset.vue === 'demande' && n === 'bois' && s.dataset.buches ? { ...q, f: { ...q.f, bois: +s.dataset.buches } } : q; };

  let LX = 1, HY = 1, debout = false, milieux = [], ratio = 0;
  const mesurer = () => {
    LX = canvas.clientWidth; HY = canvas.clientHeight; debout = LX <= 760 || HY > LX;
    ratio ||= Math.min(devicePixelRatio, debout ? 1.75 : 2); renderer.setPixelRatio(ratio); renderer.setSize(LX, HY, false); cam.aspect = LX / HY;
    milieux = sections.map(s => { const r = s.getBoundingClientRect(); return r.top + scrollY + r.height / 2; });
    reveiller();
  };
  const viser = () => {
    const y = scrollY + innerHeight / 2, i = milieux.findIndex(m => m > y);
    return i === 0 ? 0 : i < 0 ? milieux.length - 1 : i - 1 + (y - milieux[i - 1]) / (milieux[i] - milieux[i - 1]);
  };
  const souris = { x: 0, y: 0, a: 0, b: 0 };
  // caméra : cadre amorti, pour que défilement et choix de la demande s'enchaînent sans saut
  const cadre = {}, viseCadre = (s, dem) => { const q = vueDe(s); return { tx: q.t[0], ty: q.t[1], tz: q.t[2], a: q.a * Math.PI / 180, e: q.e * Math.PI / 180, l: q.l, h: q.h, dx: debout ? 0 : dem ? -.22 : .21, dy: debout ? (dem ? .33 : .26 - 36 / HY) : -.02, place: dem && debout ? .3 : .45 - 72 / HY }; };

  const bout = V(1.3, 2.5, 1.3), dir = BAS.clone(), depart = V(), dirDepart = BAS.clone(), A = V(), B = V(), D = V();
  let serre = 0, encours = '', p = 0, raf = 0, avant = 0, lent = 0;
  // trajet autour de la colonne du bras, jamais à travers
  const trajet = (a, b, t, leve, out) => {
    const aa = Math.atan2(a.z, a.x), ra = Math.hypot(a.x, a.z), rb = Math.hypot(b.x, b.z); let d = Math.atan2(b.z, b.x) - aa; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI;
    const g = aa + d * t, r = mix(ra, rb, t); return out.set(Math.cos(g) * r, mix(a.y, b.y, t) + Math.sin(Math.PI * t) * leve, Math.sin(g) * r);
  };
  const enMain = (o, q, monde3) => { o.repere.worldToLocal(q.position.copy(monde3)); };

  const image = t => {
    raf = 0;
    const brut = t - avant, dt = Math.min(.05, brut / 1000 || .016); avant = t;
    if (brut < 200) lent = mix(lent, brut, .04);
    if (lent > 24 && ratio > .9) { ratio = Math.max(.9, ratio * .82); renderer.setPixelRatio(ratio); lent = 16; } // appareil qui peine : moins de définition, même fluidité
    const fige = calme(), but = viser(), k = fige ? 1 : 1 - Math.exp(-dt * 6);
    p = fige ? Math.round(but) : mix(p, but, k);
    let bouge = Math.abs(but - p) > .0005 && !fige;
    const actuelle = sections[Math.round(p)], Q = vueDe(actuelle);

    // présence du bras et de la ligne
    const vers = (n, b, v) => { if (presence[n] !== b) { presence[n] = fige ? b : b > presence[n] ? Math.min(b, presence[n] + dt * v) : Math.max(b, presence[n] - dt * v); bouge = true; } };
    vers('bras', 1, .75); vers('ligne', Q.f.auto ? 1 : 0, 1.3); vers('ecran', Q.sans ? 0 : 1, 1.6);
    poste.visible = presence.ecran > 0; poste.position.y = (1 - pose3(presence.ecran)) * 7;
    ligne.visible = presence.ligne > 0; ligne.position.y = (1 - pose3(presence.ligne)) * 7;
    const bb = borne(1 - presence.ligne * 2); bac.visible = bb > 0; bac.scale.setScalar(Math.max(.001, doux(bb)));

    // un seul ouvrage avance à la fois, celui de la vue d'abord
    let actif = null;
    for (const [n, o] of Object.entries(ouvrages)) {
      o.but = Q.f[n] || 0;
      if (fige) o.v = o.but;
      else if (o.v > o.but) { o.v = Math.max(o.but, o.v - dt * 14); bouge = true; }
      else if (o.v < o.but && (!actif || Q === vues[n])) actif = n;
    }
    const gene = (actif === 'web' || actif === 'logiciel') && presence.ecran < 1 || actif === 'web' && ouvrages.logiciel.v > 0 || actif === 'logiciel' && ouvrages.web.v > 0 || actif === 'auto' && presence.ligne < 1 || actif && actif !== 'auto' && presence.ligne > .1;
    if (actif && presence.bras >= 1 && !gene) {
      const o = ouvrages[actif], i = Math.floor(o.v + 1e-6), cle = actif + i;
      if (cle !== encours) { encours = cle; depart.copy(bout); dirDepart.copy(dir); o.v = i; }
      o.v = Math.min(i + 1, o.v + dt * o.vite); const c = o.v - i, q = o.p[i];
      A.copy(o.tapis ? V(.78, .87, 1.95) : SOURCE); B.copy(A).add(o.prise); D.copy(q.userData.but).add(o.prise);
      if (c < .32) { const f = doux(c / .32); trajet(depart, B, f, .35, bout); dir.copy(dirDepart).lerp(BAS, f).normalize(); serre = 0; }
      else { const f = doux(borne((c - .36) / .54)); trajet(B, D, f, o.dir.y ? .7 : .25, bout); dir.copy(BAS).lerp(o.dir, doux(borne(f * 1.25))).normalize(); serre = borne((c - .3) * 14) * borne((1 - c) * 14); }
      o.main = c >= .32; bouge = true;
      if (c >= 1) navigator.vibrate && Q.f[actif] === o.v && actuelle.dataset.vue === 'demande' && navigator.vibrate(8);
    } else {
      encours = ''; A.set(...Q.r); serre = 0;
      if (fige) { bout.copy(A); dir.copy(BAS); }
      else if (bout.distanceTo(A) > .004) { trajet(bout, A, 1 - Math.exp(-dt * 3.4), 0, bout); dir.lerp(BAS, 1 - Math.exp(-dt * 5)).normalize(); bouge = true; }
    }

    for (const [n, o] of Object.entries(ouvrages)) o.p.forEach((q, i) => {
      const c = borne(o.v - i), travaille = n === actif && encours === n + i;
      if (travaille) {
        q.visible = c > .1 || !!o.tapis;
        if (o.main) { enMain(o, q, D.copy(bout).sub(o.prise)); q.scale.setScalar(1); }
        else { const s = o.tapis ? 1 : doux(borne((c - .08) / .22)); enMain(o, q, D.copy(A).setY(A.y - (1 - s) * .45)); q.scale.setScalar(Math.max(.001, s)); }
      } else if (c >= 1) { q.visible = true; q.scale.setScalar(1); q.position.copy(q.userData.pos); }
      else if (o.tapis && presence.ligne > 0 && i >= Math.floor(o.v)) { const f = i - Math.floor(o.v) - (encours.startsWith(n) ? doux(borne((o.v % 1 - .5) * 2)) : 0), x = .78 + Math.max(0, f) * .62; q.visible = x < 3.35; q.scale.setScalar(1); q.position.set(x, .87, 1.95); }
      else { q.visible = c > 0; q.scale.setScalar(Math.max(.001, c)); }
    });
    articuler(bout, dir, serre, presence.bras);

    // caméra
    const i = Math.min(Math.floor(p), Math.max(0, sections.length - 2)), j = Math.min(i + 1, sections.length - 1), f = doux(borne((p - i - .1) / .8));
    const Ca = viseCadre(sections[i], sections[i].dataset.vue === 'demande'), Cb = viseCadre(sections[j], sections[j].dataset.vue === 'demande');
    for (const n in Ca) { const b = mix(Ca[n], Cb[n], f), v = cadre[n] ?? b; cadre[n] = fige ? b : mix(v, b, Math.min(1, k * 1.4)); if (Math.abs(cadre[n] - b) > .0008) bouge = true; else cadre[n] = b; }
    souris.a = mix(souris.a, souris.x, k * .5); souris.b = mix(souris.b, souris.y, k * .5); if (Math.abs(souris.a - souris.x) + Math.abs(souris.b - souris.y) > .002 && !fige) bouge = true;
    const tv = Math.tan(cam.fov * Math.PI / 360), dist = Math.max(cadre.l / (debout ? .98 : .56) / (2 * tv * cam.aspect), cadre.h / (debout ? cadre.place : .84) / (2 * tv));
    const a = cadre.a + souris.a * .22, e = cadre.e - souris.b * .1; cam.position.set(cadre.tx + Math.sin(a) * Math.cos(e) * dist, cadre.ty + Math.sin(e) * dist, cadre.tz + Math.cos(a) * Math.cos(e) * dist);
    cam.lookAt(cadre.tx, cadre.ty, cadre.tz); cam.setViewOffset(LX, HY, -cadre.dx * LX, cadre.dy * HY, LX, HY);
    renderer.render(scene, cam);
    if (bouge) reveiller(); // image immobile : plus aucun calcul
  };
  let visible = true;
  function reveiller() { if (!raf && visible) raf = requestAnimationFrame(image); }
  new IntersectionObserver(([x]) => { visible = x.isIntersecting; reveiller(); }).observe(document.getElementById('atelier'));
  addEventListener('scroll', reveiller, { passive: true });
  if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', x => { souris.x = x.clientX / innerWidth - .5; souris.y = x.clientY / innerHeight - .5; reveiller(); }, { passive: true });
  new MutationObserver(reveiller).observe(racine, { attributes: true, attributeFilter: ['class'] });
  const demande = sections.find(s => s.dataset.vue === 'demande'); if (demande) new MutationObserver(reveiller).observe(demande, { attributes: true, attributeFilter: ['data-choix', 'data-buches'] });
  new ResizeObserver(mesurer).observe(document.body); addEventListener('resize', mesurer);
  mesurer(); p = viser(); if (vueDe(sections[Math.round(p)]).sans) presence.ecran = 0; racine.classList.add('gl');
})();
