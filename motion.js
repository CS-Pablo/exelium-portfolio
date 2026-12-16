/* EXELIUM CORP. — scènes illustrées animées (repris de l'ancien scenes.js).
   Chaque élément [data-scene] ne s'anime que s'il est visible, que l'onglet est actif,
   que le mouvement réduit n'est pas demandé et que le bouton « Animations » n'est pas en pause.
   Les animations CSS des scènes sont suspendues par la classe .scene-offscreen (motion.css). */
(() => {
  'use strict';

  const root = document.documentElement;
  // En pause, la transition entre pages (motion.css, @view-transition) est sautée.
  window.addEventListener('pageswap', event => {
    if (root.classList.contains('motion-paused')) event.viewTransition?.skipTransition();
  });

  const hosts = [...document.querySelectorAll('[data-scene]')];
  if (!hosts.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hasTimeline = typeof Animation === 'function' && typeof KeyframeEffect === 'function';
  const duration = 15500;

  // Démontage d'un arbre : temps en secondes, déplacement, angle, visibilité de la corde.
  const pieces = [
    {
      name: 'limb', pivot: [353, 270], pin: [465, 179], anchor: [498, 23],
      poses: [
        [0, 0, 0, 0, 0], [0.2, 0, 0, 0, 0], [0.85, 0, 0, 0, 0.85], [1.45, 0, 0, 0, 0.85],
        [2.05, 19, -6, 8, 0.85], [2.95, 96, 46, 13, 0.85], [4.1, 130, 127, 14, 0.85],
        [4.6, 141, 147, 23, 0],
      ],
    },
    {
      name: 'crown', pivot: [334, 288], pin: [240, 150], anchor: [211, 23],
      poses: [
        [0, 0, 0, 0, 0], [4.2, 0, 0, 0, 0], [4.8, 0, 0, 0, 0.8], [5.4, 0, 0, 0, 0.8],
        [6.05, -18, -5, -7, 0.8], [7, -30, 48, -16, 0.8], [8.45, -24, 114, -24, 0.8],
        [8.95, -20, 133, -29, 0],
      ],
    },
    {
      name: 'log', pivot: [334, 320], pin: [334, 309], anchor: [454, 23],
      poses: [
        [0, 0, 0, 0, 0], [8.5, 0, 0, 0, 0], [9.15, 0, 0, 0, 0.8], [9.8, 0, 0, 0, 0.8],
        [10.5, 65, 16, 5, 0.8], [11.65, 127, 66, 22, 0.8], [12.4, 135, 95, 80, 0],
      ],
    },
  ];

  const offset = seconds => seconds * 1000 / duration;

  function pieceTracks({ name, pivot, pin, anchor, poses }) {
    const piece = [];
    const rope = [];
    // Les deux pistes partagent les mêmes poses : la corde reste accrochée au même point du bois.
    function appendPose([time, x, y, angle, opacity]) {
      const radians = angle * Math.PI / 180;
      const dx = pin[0] - pivot[0];
      const dy = pin[1] - pivot[1];
      const tipX = pivot[0] + x + dx * Math.cos(radians) - dy * Math.sin(radians);
      const tipY = pivot[1] + y + dx * Math.sin(radians) + dy * Math.cos(radians);
      const at = offset(time);
      piece.push({
        offset: at,
        transform: `translate(${pivot[0] + x}px, ${pivot[1] + y}px) rotate(${angle}deg) translate(${-pivot[0]}px, ${-pivot[1]}px)`,
      });
      rope.push({
        offset: at, opacity,
        transform: `matrix(1, 0, ${(tipX - anchor[0]) / 100}, ${(tipY - anchor[1]) / 100}, ${anchor[0]}, ${anchor[1]})`,
      });
    }
    appendPose(poses[0]);
    for (let index = 1; index < poses.length; index++) {
      const before = poses[index - 1];
      const after = poses[index];
      for (let step = 1; step <= 8; step++) {
        const progress = step / 8;
        const eased = progress ** 2 * (3 - 2 * progress);
        const time = before[0] + (after[0] - before[0]) * progress;
        appendPose([time, ...after.slice(1).map((value, i) => before[i + 1] + (value - before[i + 1]) * eased)]);
      }
    }
    piece.push({ ...piece[piece.length - 1], offset: 1 });
    rope.push({ ...rope[rope.length - 1], offset: 1 });
    return [[`.tree-${name}`, piece], [`.tree-rope-${name}`, rope]];
  }

  function treeTracks(tree) {
    const crew = [
      [0, 0, 0, 0], [0.6, 2, -2, 4], [1.45, 2, -1, 5], [2.15, -4, 1, -6],
      [4.3, -4, 1, -6], [5.15, 0, 28, -2], [6.15, -4, 30, -5],
      [8.4, -4, 30, -5], [9.4, 2, 62, 3], [10, 2, 62, 5],
      [10.85, -22, 84, -8], [12.25, -49, 130, 2], [15.5, -49, 130, 2],
    ].map(([time, x, y, angle]) => ({
      offset: offset(time), easing: 'ease-in-out',
      transform: `translate(${x}px, ${y}px) rotate(${angle}deg)`,
      transformOrigin: '299px 254px',
    }));
    const saw = [
      [0, 0], [0.55, -10], [0.94, 6], [1.24, -4], [1.52, 4], [2, -6],
      [4.3, -6], [5.1, 2], [5.65, -5], [6.05, 4], [6.6, -6],
      [9.15, -6], [9.6, 3], [9.95, -3], [10.45, 8], [12.25, 28], [15.5, 28],
    ].map(([time, angle]) => ({ offset: offset(time), transform: `rotate(${angle}deg)`, easing: 'ease-in-out' }));
    const dust = [
      [0, 0, 0], [0.75, 0, 0], [0.99, 0.8, 6], [1.36, 0.55, 14], [1.72, 0, 24], [15.5, 0, 24],
    ].map(([time, opacity, distance]) => ({
      offset: offset(time), opacity, transform: `translate(${distance}px, ${distance * 0.7}px)`,
    }));
    const fade = (start, end) => [
      { offset: 0, opacity: start },
      { offset: offset(14.1), opacity: start, easing: 'ease-in-out' },
      { offset: offset(15.15), opacity: end },
      { offset: 1, opacity: end },
    ];
    const tracks = [
      ...pieces.flatMap(pieceTracks),
      ['.tree-arborist', crew], ['.tree-saw', saw], ['.tree-dust', dust],
      ['.tree-sequence', fade(1, 0)], ['.tree-reset', fade(0, 1)],
    ];
    const timing = { duration, iterations: Infinity, fill: 'both' };
    return tracks
      .map(([selector, frames]) => [tree.querySelector(selector), frames])
      .filter(([element]) => element)
      .map(([element, frames]) => new Animation(new KeyframeEffect(element, frames, timing), document.timeline));
  }

  const scenes = hosts.map(host => ({
    host,
    tree: host.querySelector('.illustration-tree-dismantling'),
    visible: !('IntersectionObserver' in window),
    tracks: [],
    playing: false,
    elapsed: 0,
  }));

  function syncScene(scene) {
    const paused = root.classList.contains('motion-paused');
    const shouldPlay = scene.visible && !document.hidden && !reducedMotion.matches && !paused;
    scene.host.classList.toggle('scene-offscreen', !shouldPlay);
    if (!scene.tree || !hasTimeline) return;
    if (reducedMotion.matches) {
      scene.tracks.forEach(track => track.cancel());
      scene.playing = false;
      scene.elapsed = 0;
      return;
    }
    if (scene.playing === shouldPlay) return;
    scene.playing = shouldPlay;
    if (shouldPlay) {
      if (!scene.tracks.length) scene.tracks = treeTracks(scene.tree);
      const now = document.timeline.currentTime;
      // Une seule origine temporelle évite toute dérive après une pause.
      for (const track of scene.tracks) track.startTime = now - scene.elapsed;
    } else if (scene.tracks.length) {
      scene.elapsed = (scene.tracks[0].currentTime ?? scene.elapsed) % duration;
      for (const track of scene.tracks) {
        track.pause();
        track.currentTime = scene.elapsed;
      }
    }
  }

  const syncAll = () => scenes.forEach(syncScene);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const scene = scenes.find(item => item.host === entry.target);
        if (!scene) continue;
        scene.visible = entry.isIntersecting;
        syncScene(scene);
      }
    });
    hosts.forEach(host => observer.observe(host));
  }
  // app.js pose .motion-paused sur <html> : on suit ce changement.
  new MutationObserver(syncAll).observe(root, { attributes: true, attributeFilter: ['class'] });
  if (typeof reducedMotion.addEventListener === 'function') reducedMotion.addEventListener('change', syncAll);
  document.addEventListener('visibilitychange', syncAll);
  syncAll();
})();
