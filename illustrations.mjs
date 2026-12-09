/* Illustrations originales du site : compositions conceptuelles, sans réalisation client. */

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
    <g stroke="${accent}" stroke-opacity=".28" stroke-width="1.5"><path d="M434 110v300m-13-287 13-13 13 13m-26 274 13 13 13-13"/><path class="robot-signal illustration-draw" d="m405 259 15 0 15-23h20" stroke-dasharray="3 6"/></g>
    <g class="robot-service-card" data-robot-card="0">
      <rect x="454" y="92" width="280" height="74" rx="12" fill="${surface}" stroke="${accent}" stroke-opacity=".65" stroke-width="1.5"/>
      <rect class="robot-card-highlight" x="454" y="92" width="280" height="74" rx="12" fill="url(#informatique-glass)"/>
      <g transform="translate(474 113)" stroke="${accent}" stroke-width="1.8" stroke-linejoin="round"><path d="m0 8 15-8 15 8-15 8L0 8Zm0 8 15 8 15-8M0 24l15 8 15-8"/></g>
      <text x="522" y="124" fill="${ink}" font-size="25" font-weight="600" letter-spacing="-.5">Logiciels</text><text x="522" y="151" fill="${ink}" font-size="25" font-weight="600" letter-spacing="-.5">métier</text>
      <circle class="robot-card-indicator" cx="712" cy="112" r="3.5" fill="${accent}"/>
    </g>
    <g class="robot-service-card" data-robot-card="1">
      <rect x="454" y="179" width="280" height="74" rx="12" fill="${surface}" stroke="${accent}" stroke-opacity=".4" stroke-width="1.5"/>
      <rect class="robot-card-highlight" x="454" y="179" width="280" height="74" rx="12" fill="url(#informatique-glass)"/>
      <g transform="translate(475 199)" stroke="${accent}" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="4" width="25" height="25" rx="5"/><path d="M10 0v4m13-4v4M10 29v4m13-4v4M0 11h4m-4 12h4m25-12h4m-4 12h4"/><rect x="11" y="11" width="11" height="11" rx="2"/></g>
      <text x="522" y="211" fill="${ink}" font-size="25" font-weight="600" letter-spacing="-.5">Robotique &amp;</text><text x="522" y="238" fill="${ink}" font-size="25" font-weight="600" letter-spacing="-.5">automates</text>
      <circle class="robot-card-indicator" cx="712" cy="199" r="3.5" fill="${accent}"/>
    </g>
    <g class="robot-service-card" data-robot-card="2">
      <rect x="454" y="266" width="280" height="74" rx="12" fill="${surface}" stroke="${accent}" stroke-opacity=".4" stroke-width="1.5"/>
      <rect class="robot-card-highlight" x="454" y="266" width="280" height="74" rx="12" fill="url(#informatique-glass)"/>
      <g transform="translate(474 287)" stroke="${accent}" stroke-width="1.8"><rect width="33" height="28" rx="4"/><path d="M0 8h33m-25-4h1m4 0h1m4 0h1M8 16h17m-17 6h12" stroke-linecap="round"/></g>
      <text x="522" y="311" fill="${ink}" font-size="25" font-weight="600" letter-spacing="-.5">Sites web</text>
      <circle class="robot-card-indicator" cx="712" cy="286" r="3.5" fill="${accent}"/>
    </g>
    <g class="robot-service-card" data-robot-card="3">
      <rect x="454" y="353" width="280" height="74" rx="12" fill="${surface}" stroke="${accent}" stroke-opacity=".4" stroke-width="1.5"/>
      <rect class="robot-card-highlight" x="454" y="353" width="280" height="74" rx="12" fill="url(#informatique-glass)"/>
      <g transform="translate(476 372)" stroke="${accent}" stroke-width="1.8" stroke-linecap="round"><path d="M4 3v8m0 7v15M16 3v18m0 7v5M28 3v3m0 7v20M0 11h8m4 10h8m4-15h8"/></g>
      <text x="522" y="385" fill="${ink}" font-size="25" font-weight="600" letter-spacing="-.5">Évolution</text><text x="522" y="412" fill="${ink}" font-size="25" font-weight="600" letter-spacing="-.5">&amp; suivi</text>
      <circle class="robot-card-indicator" cx="712" cy="373" r="3.5" fill="${accent}"/>
    </g>
    <g stroke="${accent}" stroke-opacity=".5" stroke-width="1.3" stroke-linecap="round"><path d="M95 461h267m-256-7-11 7 11 7m245-14 11 7-11 7"/></g>
    <text x="228" y="490" text-anchor="middle" fill="${muted}" font-size="21" letter-spacing=".7">DES OUTILS À VOTRE MESURE</text>
    <g fill="${accent}" opacity=".45"><circle cx="377" cy="87" r="3"/><circle cx="689" cy="455" r="3"/></g>
  `);
}

function construction() {
  return svg('construction', `
    <g stroke="${muted}" stroke-opacity=".15" stroke-width="1"><path d="m89 177 7-7m0 7-7-7M686 381l7-7m0 7-7-7M658 59h54m-27-13v26"/><path d="m159 398 348 49 216-109M164 413l344 48 216-109" stroke-dasharray="3 8"/></g>
    <path d="m169 400 340 51 215-110-341-48-214 107Z" fill="url(#construction-glass)" stroke="${accent}" stroke-opacity=".17" stroke-linejoin="round"/>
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
    <g class="build-service-labels" fill="${ink}" font-size="25" font-weight="600" text-anchor="middle" letter-spacing="-.5">
      <rect x="65" y="467" width="210" height="40" rx="9" fill="${surface}" stroke="${accent}" stroke-opacity=".28"/><text x="170" y="495">Gros œuvre</text>
      <rect x="288" y="467" width="210" height="40" rx="9" fill="${surface}" stroke="${accent}" stroke-opacity=".28"/><text x="393" y="495">Petit œuvre</text>
      <rect x="511" y="467" width="224" height="40" rx="9" fill="${surface}" stroke="${accent}" stroke-opacity=".28"/><text x="623" y="495">Maçonneries</text>
    </g>
  `);
}

/** Return a decorative, original SVG composition for a public activity. */
export function illustration(sector) {
  if (sector === 'espaces-verts') return espacesVerts();
  if (sector === 'construction') return construction();
  return informatique();
}
