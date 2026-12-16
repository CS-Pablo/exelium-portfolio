/* Illustrations originales du site (reprises de l’ancien site) : compositions conceptuelles,
   sans réalisation client. Animées par motion.css (CSS) et motion.js (arbre, Web Animations). */

const ink = 'var(--text)';
const accent = 'var(--accent)';
const muted = 'var(--muted)';
const surface = 'var(--surface)';

function svg(sector, content) {
  return `<svg class="sector-illustration illustration-${sector}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" fill="none">
    <defs>
      <radialGradient id="${sector}-halo"><stop stop-color="${accent}" stop-opacity=".2"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${sector}-panel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${surface}"/><stop offset="1" stop-color="${accent}" stop-opacity=".13"/></linearGradient>
      <linearGradient id="${sector}-accent" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${accent}" stop-opacity=".65"/><stop offset="1" stop-color="${accent}" stop-opacity=".12"/></linearGradient>
      <linearGradient id="${sector}-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${accent}" stop-opacity=".18"/><stop offset="1" stop-color="${accent}" stop-opacity=".03"/></linearGradient>
    </defs>
    <ellipse cx="405" cy="270" rx="360" ry="245" fill="url(#${sector}-halo)"/>
    ${content}
  </svg>`;
}

export function treeDismantling() {
  const bark = '#af8762';
  const cut = '#e2c197';
  return svg('tree-dismantling', `
    <defs>
      <clipPath id="tree-dismantling-frame"><rect x="18" y="23" width="764" height="457"/></clipPath>
      <linearGradient id="tree-bark" x2="1" y2="0">
        <stop stop-color="#6c513d"/><stop offset=".45" stop-color="${bark}"/><stop offset="1" stop-color="#896449"/>
      </linearGradient>
      <linearGradient id="tree-arborist-jacket" x2="1" y2="1">
        <stop stop-color="#ffd18c"/><stop offset=".4" stop-color="#e98b55"/><stop offset="1" stop-color="#a74b37"/>
      </linearGradient>
    </defs>
    <path d="M75 385q65-21 138-11m366-3q78-18 155 2" stroke="${accent}" stroke-opacity=".14"/>
    <g fill="${accent}" opacity=".085">
      <path d="M78 371l9-130-26-29 5-7 25 21 5-95 4 95 27-34 7 4-28 48 7 125Z"/>
      <path d="M649 378l8-142-32-37 5-4 30 25 3-113 5 113 31-49 6 6-34 63 8 138Z"/>
      <path d="M689 369l18-43h-10l20-31 13 29h-10l14 46Z"/>
    </g>
    <path d="M66 429c69-34 160-40 270-29 87 9 167 0 234-5 80-7 133 6 169 31-73 47-604 53-673 3Z"
      fill="url(#tree-dismantling-glass)" stroke="${accent}" stroke-opacity=".3" stroke-width="2"/>
    <path d="M99 438c150 32 444 26 608-3" stroke="${accent}" stroke-opacity=".25" stroke-dasharray="4 10"/>
    <g fill="none" stroke="${accent}" stroke-opacity=".45" stroke-width="2" stroke-linecap="round">
      <path d="m118 425 7-14 3 14 9-9m61 28 5-11 5 10 5-16m227 22 5-11 3 10 7-6m227-8 7-9 3 8 4-13"/>
      <path d="M698 96h33m-16-16v32M78 207h33m-16-16v32" opacity=".5"/>
    </g>
    <g fill="${accent}">
      <path class="canopy-leaf" d="M140 230q-5-12-21-9 9 13 21 9Z"/>
      <path class="canopy-leaf" d="M560 203q13-9 25 0-14 8-25 0Z"/>
      <path class="canopy-leaf" d="M594 273q10-10 21-4-10 9-21 4Z"/>
    </g>
    <ellipse cx="327" cy="425" rx="66" ry="15" fill="${accent}" opacity=".11"/>
    <g clip-path="url(#tree-dismantling-frame)">
      <g class="tree-sequence">
      <g class="tree-log"><g id="tree-log-shape">
        <path d="M319 288q14-5 29 0v63q-15 8-29 0Z" fill="url(#tree-bark)" stroke="${cut}" stroke-opacity=".6" stroke-width="2"/>
        <ellipse cx="333.5" cy="288" rx="14.5" ry="4.5" fill="${cut}"/>
        <path d="M326 304l-2 17 2 17m12-39 3 19-2 23" stroke="#573e2f" stroke-opacity=".8" stroke-linecap="round" stroke-width="1.7"/>
      </g></g>
      <g class="tree-crown"><g id="tree-crown-shape">
        <path d="M319 288l1-31-48-70 13-9 35 46-5-94 15-2 11 109 26-44 12 6-31 63v26Z"
          fill="url(#tree-bark)" stroke="${cut}" stroke-opacity=".7" stroke-width="2" stroke-linejoin="round"/>
        <path d="m329 282-1-25-32-53m41 79 1-16m-8-87 4 43"
          stroke="${surface}" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
        <path d="M154 185c-37-4-48-46-21-66-7-30 23-58 52-55 16-25 64-35 86-7 30-19 76-2 81 20 33-10 73 13 71 43 23 22 9 61-19 68-14 27-48 38-79 22-20 19-58 15-77-5-33 13-72 7-94-20Z"
          fill="${surface}" stroke="${accent}" stroke-opacity=".75" stroke-width="2"/>
        <path d="M153 145c0-23 27-39 49-36 11-27 53-39 77-15 18-21 56-17 72 3 25-8 54 7 63 26-14 8-20 19-21 27-31-9-45 0-58 14-22-15-51-6-64 9-28-10-49-9-66 3-16-15-32-26-52-31Z"
          fill="url(#tree-dismantling-accent)" opacity=".8"/>
        <path d="M177 133q27-16 55-2m24-37q26-10 45 4m34 22q20-6 38 3m-122 61q22-16 41-11"
          stroke="${accent}" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
        <path d="M145 151q16-10 32-2l-12 8Zm29 24q14-7 25 2l-12 6Zm39-61q16-8 26-1l-11 7Zm28 48q15-9 28-4l-10 8Zm50-30q14-8 28-3l-10 8Zm29 45q17-9 28 1l-12 7Zm53-49q13-8 24-1l-8 7Zm-169 63q12-6 22 1l-9 5Z" fill="${accent}" opacity=".44"/>
      </g></g>
      <g class="tree-limb"><g id="tree-limb-shape">
        <path d="M347 264q41-41 73-64l-12-31 10-7 19 25 37-39 12 10-42 51-85 67Z"
          fill="${bark}" stroke="${cut}" stroke-opacity=".75" stroke-width="2" stroke-linejoin="round"/>
        <path d="m356 267 78-64m1-5 27-25" stroke="${surface}" stroke-opacity=".6" stroke-width="2"/>
        <ellipse cx="353" cy="270" rx="5" ry="9" transform="rotate(-42 353 270)" fill="${cut}"/>
        <path d="M400 167c-25-14-18-48 5-62 7-24 34-32 58-19 17-22 60-16 68 10 25-4 49 15 49 39 15 22-3 50-28 55-12 25-49 32-76 17-30 15-64-4-76-40Z"
          fill="${surface}" stroke="${accent}" stroke-opacity=".75" stroke-width="2"/>
        <path d="M408 134c14-20 41-24 59-12 19-19 50-17 66 3 16-3 31 5 39 16-20-4-39 5-51 16-24-11-46-7-60 8-19-14-32-20-53-16Z"
          fill="url(#tree-dismantling-accent)" opacity=".85"/>
        <path d="M421 125q18-10 32-3m32-13q18-5 34 8m-52 62q16-10 33-5"
          stroke="${accent}" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>
        <path d="M413 149q13-6 26 0l-10 7Zm41 11q12-11 25-7l-6 9Zm53-31q12-7 24-1l-9 7Zm25 44q13-8 26-2l-8 7Z" fill="${accent}" opacity=".48"/>
      </g></g>
      <g stroke="${cut}" stroke-width="1.5" stroke-linecap="round">
        <path class="tree-rope tree-rope-limb" d="M0 0v100" vector-effect="non-scaling-stroke"/>
        <path class="tree-rope tree-rope-crown" d="M0 0v100" vector-effect="non-scaling-stroke"/>
        <path class="tree-rope tree-rope-log" d="M0 0v100" vector-effect="non-scaling-stroke"/>
      </g>
      <g class="tree-arborist"><g id="tree-arborist-shape" transform="translate(273 205)">
        <path d="M29 48q13 6 19-4" stroke="#dac69b" stroke-width="1.5" stroke-linecap="round"/>
        <path d="m23 47 20 1 5 18-11 13-7-6 7-10-10-3-7 12-10 9-7-6 10-13 3-10Z" fill="#222b2e" stroke="#576866" stroke-width="2" stroke-linejoin="round"/>
        <path d="m9 76 8 4 2 6-14 3-5-3 1-6Zm24-3 9 2 5 6-4 5-11-3-4-5Z" fill="#141b1d" stroke="#95a49b" stroke-opacity=".6" stroke-width="1.25"/>
        <path d="m17 41 3 12 23 5 2-7-16-2-2-9Z" fill="#334741" stroke="#d7bb8a" stroke-width="1.5"/>
        <path d="M19 24q4-6 15-6l9 23-4 11-22-6-4-15Z" fill="url(#tree-arborist-jacket)" stroke="#ffca99" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="m24 22 5 13 3 13m-13-7 22 5" stroke="#303d3a" stroke-width="3" stroke-linecap="round"/>
        <path d="M25 14c0-6 4-10 10-8 7 3 9 13 3 17l-7 2-5-7Z" fill="#cb9573" stroke="#593729" stroke-width="1.2"/>
        <path d="M23 13c-1-8 3-13 12-13 6 0 11 5 12 11l-2 2-21 2Z" fill="#f3bd76" stroke="#ffe0a6" stroke-width="1.4"/>
        <path d="m39 14 7-1-1 6-5 2-4-2Z" fill="#344b45" stroke="#bce0c4" stroke-width="1.2"/>
        <path d="m21 30 12 9 14-1 1 6-17 3-15-9m24-10 8 9 8 1v6l-12-1-10-11" fill="url(#tree-arborist-jacket)" stroke="#e4a77e" stroke-width="1.5" stroke-linejoin="round"/>
        <g transform="translate(53 42)"><g class="tree-saw">
          <path d="M-5-5v-6h10l4 4m-13 2h-6v8h6" stroke="#232c30" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M10-3h27q5 0 5 4t-5 4H10Z" fill="#afbec1" stroke="#253233" stroke-width="1.4"/>
          <path d="M17 5h20" stroke="#172928" stroke-width="1.4" stroke-dasharray="2 2"/>
          <path d="M-5-6H9l6 4v7l-6 3H-4l-2-4v-8Z" fill="#e99a5c" stroke="#ffe1aa" stroke-width="1.4"/>
          <path d="M3-2h6m-6 3h7" stroke="#834c32" stroke-width="1.5" stroke-linecap="round"/>
        </g></g>
      </g></g>
      <g class="tree-dust" fill="#e7c994">
        <circle cx="356" cy="247" r="2"/><circle cx="359" cy="252" r="1.25"/>
        <circle cx="365" cy="250" r="1.5"/><circle cx="363" cy="256" r="1"/>
      </g>
      </g>
      <g class="tree-reset">
        <use href="#tree-log-shape"/><use href="#tree-crown-shape"/><use href="#tree-limb-shape"/>
        <use href="#tree-arborist-shape"/>
      </g>
    </g>
    <path d="M303 418q14-10 15-28l2-39q12-6 28 0l3 44q1 14 13 22-13 12-61 1Z"
      fill="url(#tree-bark)" stroke="${cut}" stroke-opacity=".65" stroke-width="2"/>
    <ellipse cx="334" cy="351" rx="14" ry="5" fill="${cut}"/>
    <path d="m328 365-2 34m14-32 4 41m-29 9 16-6" stroke="${surface}" stroke-opacity=".65" stroke-width="2" stroke-linecap="round"/>
  `);
}

function espacesVerts() {
  return svg('espaces-verts', `
    <g stroke="${muted}" stroke-opacity=".16" stroke-width="1"><circle cx="405" cy="255" r="210" stroke-dasharray="3 12"/><path d="M84 153h75m-46-17v34M650 381h69m-35-16v32M566 77h81"/></g>
    <g transform="translate(610 120)"><g class="illustration-orbit"><circle r="33" stroke="${accent}" stroke-opacity=".2"/><circle r="21" fill="url(#espaces-verts-accent)" opacity=".5"/><path d="M0-48v7M0 41v7m-48-48h7m82 0h7M-34-34l5 5m58 58 5 5M34-34l-5 5m-58 58-5 5" stroke="${accent}" stroke-opacity=".55" stroke-linecap="round"/></g></g>
    <path d="M92 393C171 349 253 346 343 357s199-15 263 3 102 37 97 64-160 65-294 60-283-20-317-48-23-32 0-43Z" fill="url(#espaces-verts-glass)" stroke="${accent}" stroke-opacity=".25"/>
    <path d="M99 416c93 43 249 54 376 41s194-27 220-43" stroke="${accent}" stroke-opacity=".22" stroke-dasharray="4 8"/>
    <g stroke="${muted}" stroke-opacity=".25" stroke-width="1.5" stroke-linejoin="round">
      <path d="M129 296h484M129 327h484"/>
      <path d="M134 349v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67m22 0v-67l10-11 10 11v67"/>
    </g>
    <path d="M462 343c-38 23-80 32-89 58s33 46 58 66h88c-51-26-86-44-78-63s45-35 60-54" fill="${surface}" stroke="${accent}" stroke-opacity=".3" stroke-width="1.5"/>
    <path d="m389 390 58 9m-64 12 62 9m-40 9 64 9m-42 9 63 8" stroke="${accent}" stroke-opacity=".18"/>
    <g stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M228 391c9-52 4-104 15-167 7 64 3 111 13 167" fill="${surface}"/>
      <path d="M242 285 202 250m42 11 44-48m-45 97 40-28m-42-43-22-35" opacity=".7"/>
      <path d="M215 395c17-6 38-7 55-1" opacity=".4"/>
    </g>
    <g transform="translate(242 216)"><g class="illustration-grow">
      <path d="M-103 6c-30-32-3-78 33-84-5-40 49-64 79-43 35-31 87-8 86 31 45 4 60 59 29 85 12 35-20 69-54 66-24 30-73 26-90 4-40 18-88-18-83-59Z" fill="${surface}" stroke="${accent}" stroke-opacity=".55" stroke-width="1.6"/>
      <path d="M-82-9c-20-29 1-59 31-63-1-30 31-47 55-26 26-24 64-12 67 18 32 0 47 35 25 59 9 27-18 50-42 45-23 27-53 20-67 4-29 12-65-5-69-37Z" fill="url(#espaces-verts-accent)" opacity=".6"/>
      <path d="M0 63V-58M-1 27-48-13m48 9 45-44m-45 57 57 1m-56-34-28-25" stroke="${accent}" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M-62-29c5-18 21-26 34-23-4 17-17 27-34 23Zm81-26c2-17 14-27 29-26 0 15-10 28-29 26ZM28 16c12-12 27-12 38-4-10 13-27 15-38 4Z" fill="${accent}" opacity=".3"/>
      <path d="M-81 19c-6-8-7-18-3-27M-31-85c6-9 14-12 22-10M77-16c11-9 20-9 29-6" stroke="${ink}" stroke-opacity=".18" stroke-width="2" stroke-linecap="round"/>
    </g></g>
    <g transform="translate(334 294)"><g class="illustration-grow">
      <path d="M0 56V13M0 35c-26 1-38-14-36-32 22 0 38 11 36 32Zm0-13C3-2 17-12 37-9 34 12 18 25 0 22Z" fill="url(#espaces-verts-accent)" stroke="${accent}" stroke-opacity=".6" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-18 57h35" stroke="${accent}" stroke-opacity=".3" stroke-linecap="round"/>
    </g></g>
    <g transform="translate(502 253)"><g class="illustration-grow">
      <path d="M0 91V17M0 67c-23 0-37-15-35-33 20 1 36 12 35 33Zm0-24C3 20 16 7 36 9 35 30 18 45 0 43ZM0 25C-19 22-27 10-23-6-5-1 3 10 0 25Z" fill="url(#espaces-verts-accent)" stroke="${accent}" stroke-opacity=".55" stroke-width="1.5" stroke-linejoin="round"/>
    </g></g>
    <path d="m117 397 116-17 90 24-119 23-87-30Z" fill="${surface}" stroke="${accent}" stroke-opacity=".5" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="m117 397 1 18 86 31 118-24 1-18M204 427v19" fill="url(#espaces-verts-glass)" stroke="${accent}" stroke-opacity=".4" stroke-width="1.5" stroke-linejoin="round"/>
    <g stroke="${accent}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="m151 400 98-16m-73 25 98-17m-73 25 98-17" opacity=".23"/>
      <path d="M160 398v-15m0 7c-11 0-16-5-15-11 9 0 15 3 15 11Zm0-6c2-10 8-14 16-12-1 8-8 13-16 12M200 389v-15m0 7c-10 0-16-5-15-11 9 0 15 3 15 11Zm0-6c2-10 8-14 16-12-1 8-8 13-16 12M242 401v-15m0 7c-10 0-16-5-15-11 9 0 15 3 15 11Zm0-6c2-10 8-14 16-12-1 8-8 13-16 12" fill="${accent}" fill-opacity=".15"/>
    </g>
    <g transform="translate(588 291) rotate(13)"><g class="illustration-float">
      <path d="M0-75v157" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
      <path d="M-10-88h20v13a10 10 0 0 1-20 0v-13Z" stroke="${accent}" stroke-width="3" fill="${surface}"/>
      <path d="M-16 74h32v29c0 11-16 21-16 21s-16-10-16-21V74Z" fill="url(#espaces-verts-accent)" stroke="${accent}" stroke-width="2"/>
      <path d="M0 82v28" stroke="${accent}" stroke-opacity=".55" stroke-width="1.5"/>
    </g></g>
    <g transform="translate(642 304) rotate(21)"><g class="illustration-float">
      <path d="M0-85V78" stroke="${muted}" stroke-width="4" stroke-linecap="round"/>
      <path d="M-23 78h46m-46 0v17m11-17v17m12-17v17m12-17v17m11-17v17" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M0-85v25" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>
    </g></g>
    <g stroke="${accent}" stroke-opacity=".6" stroke-width="1.5" stroke-linecap="round"><path d="m544 429 3-9 4 9 4-13 3 13m-264 22 3-9 4 9 4-13 3 13m294-11 3-9 4 9 4-13 3 13M135 367l3-9 4 9 4-13 3 13"/></g>
    <g transform="translate(416 161) rotate(-17)"><g class="illustration-float"><path d="M-15 2c1-21 17-29 35-25C19-3 5 10-15 2Z" fill="${accent}" opacity=".25"/><path d="M-19 10 11-15" stroke="${accent}" stroke-width="1.5" stroke-linecap="round"/></g></g>
    <g fill="${accent}" opacity=".5"><circle cx="116" cy="223" r="3"/><circle cx="693" cy="248" r="2.5"/><circle cx="371" cy="92" r="2.5"/></g>
  `);
}

function informatique() {
  return svg('informatique', `
    <g stroke="${muted}" stroke-opacity=".14" stroke-width="1"><path d="M68 425H733M97 405v39m26-39v39m26-39v39m26-39v39m26-39v39m26-39v39m26-39v39m26-39v39m26-39v39"/><circle cx="259" cy="256" r="180" stroke-dasharray="3 12"/><path d="M72 112h84m-42-17v34M650 61h75m-15-13v26"/></g>
    <ellipse cx="240" cy="423" rx="171" ry="29" fill="${accent}" opacity=".075"/>
    <path class="illustration-draw" d="M81 373v-48l31-31h43M86 200h53l26 26m-67-40h36l41 40M332 419h54l27-27h30" stroke="${accent}" stroke-opacity=".4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <g fill="${accent}" opacity=".6"><circle cx="81" cy="377" r="3"/><circle cx="86" cy="200" r="3"/><circle cx="98" cy="186" r="3"/><circle cx="443" cy="392" r="3"/></g>
    <path d="M139 396h119l18 13v13H121v-13l18-13Z" fill="${surface}" stroke="${accent}" stroke-opacity=".65" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M139 396h119l18 13H121l18-13Z" fill="url(#informatique-glass)"/>
    <path d="M157 344h83l10 53h-103l10-53Z" fill="${surface}" stroke="${accent}" stroke-opacity=".55" stroke-width="1.8" stroke-linejoin="round"/>
    <rect x="157" y="365" width="84" height="12" rx="6" fill="${accent}" opacity=".13"/>
    <path d="M168 370h35m-35 5h23" stroke="${accent}" stroke-opacity=".45" stroke-linecap="round"/>
    <g fill="${accent}" opacity=".6"><circle cx="139" cy="414" r="2.5"/><circle cx="259" cy="414" r="2.5"/><circle cx="172" cy="388" r="2"/><circle cx="225" cy="388" r="2"/></g>
    <g class="robot-upper-arm">
      <path d="m175 317 59-112c7-13 25-18 37-9s15 24 7 37l-64 110c-8 12-24 15-35 6s-11-23-4-32Z" fill="${surface}" stroke="${accent}" stroke-width="2" stroke-linejoin="round"/>
      <path d="m188 319 57-108c3-6 10-8 15-5s7 10 3 16l-60 105c-3 6-10 8-14 4s-4-7-1-12Z" fill="url(#informatique-accent)"/>
      <path d="m185 301 29 15m-4-63 28 15m-14-42 27 15" stroke="${accent}" stroke-opacity=".4" stroke-width="1.6"/>
      <path d="m180 324 61-115" stroke="${ink}" stroke-opacity=".12" stroke-width="2" stroke-linecap="round"/>
      <g class="robot-forearm">
        <path d="m264 194 106 36c12 5 17 17 12 28s-16 16-28 11l-105-39c-12-5-17-16-12-27s16-14 27-9Z" fill="${surface}" stroke="${accent}" stroke-width="2" stroke-linejoin="round"/>
        <path d="m270 207 92 31c6 2 9 7 7 12s-7 7-13 5l-93-34c-6-2-9-6-7-11s8-5 14-3Z" fill="url(#informatique-accent)"/>
        <path d="m305 212-10 27m33-19-10 28m32-20-10 27" stroke="${accent}" stroke-opacity=".3" stroke-width="1.5"/>
        <path d="m283 204 65 21" stroke="${ink}" stroke-opacity=".14" stroke-width="2" stroke-linecap="round"/>
        <g class="robot-gripper">
          <path d="m369 237 29 9-7 25-29-9 7-25Z" fill="${surface}" stroke="${accent}" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="m396 246 16-12h14v10h-10l-13 12m-12 15 13 13h14v-10h-10l-9-10" fill="${surface}" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M420 244v-9m-8 39v9" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
          <circle cx="381" cy="254" r="7" fill="url(#informatique-glass)" stroke="${accent}" stroke-opacity=".65"/>
        </g>
        <circle cx="365" cy="250" r="18" fill="${surface}" stroke="${accent}" stroke-width="2"/>
        <circle cx="365" cy="250" r="10" fill="url(#informatique-accent)" stroke="${accent}" stroke-opacity=".6"/>
        <path d="m362 247 6 6m0-6-6 6" stroke="${accent}" stroke-width="1.3"/>
      </g>
      <circle cx="255" cy="213" r="24" fill="${surface}" stroke="${accent}" stroke-width="2"/>
      <circle cx="255" cy="213" r="15" fill="url(#informatique-glass)" stroke="${accent}" stroke-opacity=".65" stroke-width="1.5"/>
      <circle cx="255" cy="213" r="5" fill="${accent}" opacity=".6"/>
      <path d="M255 186v7m0 40v7m-27-27h7m40 0h7" stroke="${accent}" stroke-opacity=".4" stroke-width="1.5"/>
    </g>
    <circle cx="195" cy="330" r="30" fill="${surface}" stroke="${accent}" stroke-width="2"/>
    <circle cx="195" cy="330" r="21" fill="url(#informatique-glass)" stroke="${accent}" stroke-opacity=".65" stroke-width="1.5"/>
    <circle cx="195" cy="330" r="10" fill="url(#informatique-accent)"/>
    <path d="M195 307v7m0 32v7m-23-23h7m32 0h7" stroke="${accent}" stroke-opacity=".5" stroke-width="1.5"/>
    <g stroke="${accent}" stroke-opacity=".28" stroke-width="1.5"><path d="M434 110v300m-13-287 13-13 13 13m-26 274 13 13 13-13"/></g>
    <path class="robot-signal" d="m405 259 15 0 15-23h47" stroke="${accent}" stroke-opacity=".8" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 8"/>
    <g stroke="${accent}" stroke-linejoin="round">
      <path d="M470 316h240v25H470z" fill="${surface}" stroke-opacity=".6"/>
      <path d="M502 341v77m177-77v77M487 418h31m146 0h31" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
      <rect x="474" y="130" width="228" height="149" rx="12" fill="${surface}" stroke-opacity=".7" stroke-width="2"/>
      <rect x="488" y="144" width="200" height="116" rx="6" fill="url(#informatique-glass)" stroke-opacity=".25"/>
      <path d="M490 183h196m-196 38h196m-150-75v112m52-112v112m51-112v112" stroke-opacity=".16"/>
      <path d="M502 224h34l17-33 20 47 26-61 16 24h59" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>
      <path class="robot-screen-scan" d="M498 151v102" stroke-width="3" stroke-linecap="round"/>
      <path d="M577 279h22v24h31v13h-84v-13h31Z" fill="url(#informatique-glass)" stroke-opacity=".55"/>
    </g>
    <g fill="${accent}" opacity=".45"><circle cx="377" cy="87" r="3"/><circle cx="689" cy="455" r="3"/></g>
  `);
}

function construction() {
  return svg('construction', `
    <g stroke="${muted}" stroke-opacity=".15" stroke-width="1"><path d="m89 177 7-7m0 7-7-7M686 381l7-7m0 7-7-7M658 59h54m-27-13v26"/><path d="m159 398 348 49 216-109M164 413l344 48 216-109" stroke-dasharray="3 8"/></g>
    <path d="m169 400 340 51 215-110-341-48-214 107Z" fill="url(#construction-glass)" stroke="${accent}" stroke-opacity=".17" stroke-linejoin="round"/>
    <path class="build-survey" pathLength="100" d="m169 400 340 51 215-110-341-48-214 107Z" stroke="${accent}" stroke-width="1.6" stroke-dasharray="23 77" stroke-linejoin="round"/>
    <g stroke="${accent}" stroke-opacity=".13" stroke-width="1"><path d="m205 383 342 49m-299-70 342 49m-299-70 342 49m-299-70 342 49M228 409l212-107m-151 117 212-107m-151 117 212-107m-151 117 212-107m-151 117 212-107"/></g>
    <g class="crane-structure" stroke="${accent}" stroke-width="1.6" stroke-linejoin="round">
      <path d="M108 116h25v270h-25V116Z" fill="${surface}"/><path d="m108 116 25 27-25 27 25 27-25 27 25 27-25 27 25 27-25 27 25 27-25 27" stroke-opacity=".65"/>
      <path d="M104 116V91h548v25H104Z" fill="${surface}"/>
      <path d="m105 116 25-25 25 25 25-25 25 25 25-25 25 25 25-25 25 25 25-25 25 25 25-25 25 25 25-25 25 25 25-25 25 25 25-25 25 25 25-25 25 25 25-25 23 25" stroke-opacity=".45"/>
      <path d="M104 91H50v25h54M50 104h54M58 91l22 25 24-25" fill="${surface}" stroke-opacity=".65"/><path d="M82 116v26H55v-26h27Z" fill="url(#construction-accent)"/>
      <path d="M121 91V45l-61 46m61-46 182 46m-182-46 484 46" stroke-opacity=".45"/>
      <path d="M95 386h50l16 15H79l16-15Z" fill="${surface}"/><rect x="135" y="119" width="40" height="31" rx="3" fill="${surface}"/><path d="M143 126h22v16h-22v-16Z" fill="url(#construction-glass)" stroke-opacity=".45"/>
    </g>
    <g class="build-foundation">
      <path d="m233 400 274 26 159-80-274-26-159 80Z" fill="url(#construction-panel)" stroke="${accent}" stroke-opacity=".65" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="m233 400 274 26v18l-274-26v-18Zm274 26 159-80v18l-159 80v-18Z" fill="${surface}" stroke="${accent}" stroke-opacity=".65" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="m301 407 0 18m69-12v18m69-12v19m121-39v18m52-44v18" stroke="${accent}" stroke-opacity=".45" stroke-width="1.2"/>
      <path d="m269 382 235 23 124-63-235-22-124 62Z" stroke="${accent}" stroke-opacity=".3" stroke-width="1.2"/>
      <path d="m278 383 119-61m-67 66 119-61m-67 66 119-61m-67 66 119-61m-67 66 119-61m-283-20 235 22m-193-43 235 22" stroke="${accent}" stroke-opacity=".19" stroke-width="1"/>
    </g>
    <g class="build-columns" fill="${surface}" stroke="${accent}" stroke-opacity=".7" stroke-width="1.7" stroke-linejoin="round">
      <path d="m384 176 17-8v160l-17 8V176Z"/><path d="m384 176 13 2v160l-13-2V176Z" fill="url(#construction-glass)"/>
      <path d="m624 203 16-8v151l-16 8V203Z"/><path d="m624 203-10-1v151l10 1V203Z" fill="url(#construction-glass)"/>
      <path d="m264 246 17 2v140l-17-2V246Z"/><path d="m281 248 8-4v140l-8 4V248Z" fill="url(#construction-glass)"/>
      <path d="m494 267 17 2v141l-17-2V267Z"/><path d="m511 269 10-5v141l-10 5V269Z" fill="url(#construction-glass)"/>
      <path d="m277 252 220 21m25-8 100-50" stroke-opacity=".25" stroke-dasharray="3 5"/>
    </g>
    <g class="build-walls">
      <g class="build-wall-front" fill="url(#construction-glass)" stroke="${accent}" stroke-opacity=".6" stroke-width="1.6" stroke-linejoin="round"><path d="m281 292 69 7v85l-69-7v-85Z"/><path d="m416 306 78 7v85l-78-8v-84Z"/><path d="m350 299 66 7v24l-66-7v-24Z"/><path d="m295 318 41 4v28l-41-4v-28Z" fill="${surface}"/><path d="m350 323 66 7v60m-66-67v61" stroke-opacity=".35"/></g>
      <g class="build-masonry-joints" stroke="${accent}" stroke-opacity=".4" stroke-width="1.1"><path d="m281 319 14 1m41 4 14 2m-69 20 14 1m41 4 14 2m-69 20 69 7m-35-85v25m-11 28v28m29-25v28M416 333l78 7m-78 20 78 7m-78 20 78 7m-45-84v26m-16-1v27m31 0v29m-16-1v7M371 301v24m24-22v24"/></g>
      <path class="build-wall-side" d="m521 296 95-48v93l-95 48v-93Z" fill="url(#construction-accent)" fill-opacity=".27" stroke="${accent}" stroke-opacity=".6" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="m541 298 55-28v44l-55 28v-44Z" fill="${surface}" stroke="${accent}" stroke-opacity=".5" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="m567 285 0 44m-46-7 20-10m55-28 20-10m-95 75 20-10m55-28 20-10m-95 75 95-48m-69-69v26m40-46v26m-26 63v26m36-45v26" stroke="${accent}" stroke-opacity=".35" stroke-width="1.1"/>
      <path d="m353 384 58 6m-61-1 67 7" stroke="${accent}" stroke-opacity=".5" stroke-width="1.5"/>
    </g>
    <g class="build-roof">
      <path d="m251 232 254 24 141-71-254-24-141 71Z" fill="url(#construction-panel)" stroke="${accent}" stroke-opacity=".75" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="m251 232 254 24v15l-254-24v-15Zm254 24 141-71v15l-141 71v-15Z" fill="${surface}" stroke="${accent}" stroke-opacity=".7" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="m276 228 115-56 230 22-115 57-230-23Z" fill="url(#construction-glass)" stroke="${accent}" stroke-opacity=".2" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="m333 233 116-56m-58 62 116-56m-58 62 116-56" stroke="${accent}" stroke-opacity=".22" stroke-width="1.1"/>
      <path d="m282 244 21 2m22 2 21 2m22 2 21 2m22 2 21 2m22 2 21 2m45-14 13-6m12-6 13-6m12-6 13-6m12-6 13-6" stroke="${accent}" stroke-opacity=".4" stroke-width="1.5"/>
    </g>
    <g class="crane-trolley" fill="${surface}" stroke="${accent}" stroke-opacity=".7" stroke-width="1.5"><rect x="577" y="103" width="36" height="18" rx="3"/><circle cx="584" cy="108" r="3"/><circle cx="606" cy="108" r="3"/></g>
    <path class="crane-cable" d="M595 121v29" stroke="${accent}" stroke-opacity=".65" stroke-width="1.8"/>
    <g class="crane-load">
      <path d="M595 150v8c0 5 8 5 8 0m-8 0-25 14m25-14 25 14" stroke="${accent}" stroke-opacity=".65" stroke-width="1.5" stroke-linecap="round"/>
      <path d="m565 170 37 4 26-13-37-4-26 13Z" fill="url(#construction-panel)" stroke="${accent}" stroke-opacity=".65" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="m565 170 37 4v19l-37-4v-19Zm37 4 26-13v19l-26 13v-19Z" fill="${surface}" stroke="${accent}" stroke-opacity=".65" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="m577 171v19m13-17v19m23-24v19m-48-8 37 4 26-13" stroke="${accent}" stroke-opacity=".35" stroke-width="1"/>
    </g>
    <g class="build-detail" transform="translate(69 257)"><rect width="130" height="86" rx="7" fill="${surface}" stroke="${accent}" stroke-opacity=".5" stroke-width="1.5"/><path d="M17 18h39v21h20V18h35v52H17V18Z" fill="url(#construction-glass)" stroke="${accent}" stroke-opacity=".65" stroke-width="1.5" stroke-linejoin="round"/><path d="M56 39v31m20-31v31M17 49h17m12 0h10" stroke="${accent}" stroke-opacity=".45" stroke-width="1.2"/><path d="M11 12v64m106-64v64m-106 0h106" stroke="${accent}" stroke-opacity=".25" stroke-width="1"/><path d="M34 49v12a12 12 0 0 0 12-12" stroke="${accent}" stroke-opacity=".4"/></g>
    <g class="build-materials" fill="${surface}" stroke="${accent}" stroke-opacity=".5" stroke-width="1.4" stroke-linejoin="round"><path d="m164 370 44 5 20-10-44-5-20 10Zm0 0v20l44 5 20-10v-20m-20 10v20M164 380l44 5 20-10"/><path d="m174 371v20m12-19v21m12-20v21" stroke-opacity=".3"/></g>
  `);
}

/** Composition décorative originale pour une activité publique. */
export function illustration(sector) {
  if (sector === 'bois') return treeDismantling();
  if (sector === 'espaces-verts') return espacesVerts();
  if (sector === 'construction') return construction();
  return informatique();
}
