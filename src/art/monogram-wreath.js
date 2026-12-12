// Opening monogram: the floral wreath artwork (peacocks, elephant, umbrella,
// domes) with the couple's initials written in dark-green brush ink.
// Coordinates are in the wreath image's own pixels (1369 × 1040).

const W = 1369;
const H = 1040;

export function monogramWreath({ image, first, second, title }) {
  return /* html */ `
<div class="op-mono2" style="aspect-ratio:${W} / ${H}" role="img" aria-label="${title}">
  <img class="mono-wreath" src="${image}" alt="" decoding="async" draggable="false">
  <svg class="mono-letters" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    <defs>
      <linearGradient id="g-ink" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#3b5248"/><stop offset=".55" stop-color="#22352d"/><stop offset="1" stop-color="#2f463c"/>
      </linearGradient>
      <!-- mottled watercolour ink -->
      <filter id="ink-wash" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".008 .012" numOctaves="3" seed="4" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 .55  0 0 0 0 .66  0 0 0 0 .6  0 0 0 .5 -.2" result="spots"/>
        <feComposite in="spots" in2="SourceAlpha" operator="in" result="spotsIn"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="spotsIn"/></feMerge>
      </filter>
    </defs>
    <g class="mono-ink" text-anchor="middle">
      ${[
        { cls: 'ml1', x: 470, y: 585, s: 440, ch: first },
        { cls: 'ml2', x: 688, y: 560, s: 250, ch: '&amp;' },
        { cls: 'ml3', x: 905, y: 585, s: 440, ch: second },
      ]
        .map(
          (l) => `<g class="ml ${l.cls}">
        <text x="${l.x + 9}" y="${l.y + 9}" font-size="${l.s}" fill="#c3ccc7" stroke="#c3ccc7" stroke-width="7">${l.ch}</text>
        <text x="${l.x}" y="${l.y}" font-size="${l.s}" fill="url(#g-ink)" stroke="#2a3f35" stroke-width="7" stroke-linejoin="round" filter="url(#ink-wash)">${l.ch}</text>
      </g>`
        )
        .join('')}
    </g>
  </svg>
</div>`;
}
