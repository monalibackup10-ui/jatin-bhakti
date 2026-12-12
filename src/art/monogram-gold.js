// Opening monogram: a thin gold circle draws itself, gold flourishes and a
// floral laurel bloom around it, then the initials appear in gold serif
// capitals over a watercolour city skyline with a bridge.
// Everything is drawn in a 400 × 400 box centred on (200, 200).

const C = 200;
const R = 128; // the gold circle

const rad = (deg) => (deg * Math.PI) / 180;
const at = (r, deg) => [C + r * Math.cos(rad(deg)), C + r * Math.sin(rad(deg))];
const f = (n) => n.toFixed(1);

// Laurel: leaves along both sides, from the bottom up to the shoulders.
function laurel() {
  const leaves = [];
  const flowers = [];
  const STEPS = 15;
  for (const side of [-1, 1]) {
    for (let i = 0; i < STEPS; i++) {
      // angle measured from straight down (90°), climbing up each side
      const a = 90 + side * (14 + i * 9.4);
      const tangent = a + side * 90; // points up the branch
      for (const [dr, tilt] of [[9, -32], [-1, 32]]) {
        const r = R + 11 + dr * 0.6;
        const [x, y] = at(r, a);
        const len = 19 - i * 0.36;
        const rot = tangent + side * tilt;
        const tint = (i + (dr > 0 ? 1 : 0)) % 3 === 0 ? 'url(#mg-leaf2)' : 'url(#mg-leaf)';
        leaves.push(
          `<path class="mg-leaf" style="--i:${i}" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" d="M0 0 C ${f(len * 0.25)} ${f(-len * 0.32)}, ${f(len * 0.75)} ${f(-len * 0.32)}, ${f(len)} 0 C ${f(len * 0.75)} ${f(len * 0.3)}, ${f(len * 0.25)} ${f(len * 0.3)}, 0 0Z" fill="${tint}"/>`
        );
      }
      if (i % 4 === 2) {
        const [x, y] = at(R + 13, a + side * 4);
        flowers.push(blossom(x, y, i, i % 8 === 2 ? '#f6d2cf' : '#fbeee0'));
      }
    }
  }
  // the stems
  const stem = (side) => {
    const a0 = 90 + side * 8;
    const a1 = 90 + side * (14 + (STEPS - 1) * 9.4 + 6);
    const [x0, y0] = at(R + 11, a0);
    const [x1, y1] = at(R + 11, a1);
    return `<path class="mg-draw mg-stem" pathLength="1" d="M${f(x0)} ${f(y0)} A ${R + 11} ${R + 11} 0 0 ${side > 0 ? 1 : 0} ${f(x1)} ${f(y1)}"/>`;
  };
  return { leaves: leaves.join(''), flowers: flowers.join(''), stems: stem(-1) + stem(1) };
}

function blossom(x, y, i, fill) {
  const petals = Array.from({ length: 5 }, (_, k) => {
    const a = k * 72 - 90;
    return `<ellipse cx="0" cy="-4.2" rx="3.3" ry="4.6" transform="rotate(${a + 90})" fill="${fill}" stroke="#d4a94e" stroke-width=".5"/>`;
  }).join('');
  return `<g class="mg-flower" style="--i:${i}" transform="translate(${f(x)} ${f(y)})">${petals}<circle r="2.1" fill="url(#g-gold)"/></g>`;
}

// Gold scrollwork above and below the circle.
const SCROLL_TOP = [
  'M200 58 C 186 50, 166 52, 160 64 C 155 74, 166 82, 174 75 C 179 70, 174 63, 168 66',
  'M200 58 C 214 50, 234 52, 240 64 C 245 74, 234 82, 226 75 C 221 70, 226 63, 232 66',
  'M160 64 C 146 68, 130 72, 118 84',
  'M240 64 C 254 68, 270 72, 282 84',
  'M186 66 C 192 70, 196 70, 200 66 C 204 70, 208 70, 214 66',
];
const SCROLL_BOTTOM = SCROLL_TOP.map((d) => d.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (_, x, y) => `${x} ${f(400 - Number(y))}`));

// Watercolour city: buildings, a domed monument and an arched bridge over water.
function skyline() {
  const back = [
    [96, 236, 14, 30], [110, 228, 10, 38], [122, 240, 16, 26], [262, 236, 14, 30], [276, 226, 11, 40], [289, 240, 16, 26],
  ]
    .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1"/>`)
    .join('');
  const front = [
    [84, 246, 18, 22], [102, 240, 12, 28], [138, 244, 18, 24], [244, 244, 18, 24], [286, 240, 12, 28], [298, 248, 18, 20],
  ]
    .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1"/>`)
    .join('');
  // central monument: a raised plinth, onion dome and four minarets
  const monument = `
    <rect x="160" y="246" width="80" height="22"/>
    <rect x="176" y="232" width="48" height="16"/>
    <path d="M184 233 C 182 216, 192 206, 200 200 C 208 206, 218 216, 216 233Z"/>
    <path d="M199 200 L200 191 L201 200Z"/>
    ${[163, 176, 224, 237].map((x) => `<rect x="${x - 1.6}" y="${x === 163 || x === 237 ? 222 : 228}" width="3.2" height="${x === 163 || x === 237 ? 26 : 6}"/><circle cx="${x}" cy="${x === 163 || x === 237 ? 221 : 227}" r="2.4"/>`).join('')}`;
  const arches = [0, 1, 2, 3, 4]
    .map((k) => {
      const x = 92 + k * 46;
      return `M${x} 290 Q ${x + 23} 270, ${x + 46} 290`;
    })
    .join(' ');
  return `
  <g class="mg-city" clip-path="url(#mg-clip)">
    <rect x="60" y="150" width="280" height="150" fill="url(#mg-dusk)"/>
    <g filter="url(#mg-wc)">
      <g fill="#b9c8dc" opacity=".7">${back}</g>
      <g fill="#9fb3cf" opacity=".85">${monument}</g>
      <g fill="#8fa6c6" opacity=".8">${front}</g>
      <rect x="60" y="266" width="280" height="60" fill="#a9c4dd" opacity=".75"/>
      <path d="M60 262 H 340 V 270 H 60Z" fill="#7d93b4" opacity=".9"/>
      <path d="${arches}" fill="none" stroke="#7d93b4" stroke-width="4.5" opacity=".9"/>
      ${[92, 138, 184, 230, 276, 322].map((x) => `<rect x="${x - 2.5}" y="268" width="5" height="26" fill="#7d93b4" opacity=".85"/>`).join('')}
      <path d="M70 302 C 110 298, 150 306, 200 302 S 290 298, 330 304" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/>
      <path d="M86 312 C 130 309, 170 315, 214 311 S 290 309, 318 313" fill="none" stroke="#fff" stroke-width="1.2" opacity=".4"/>
    </g>
  </g>`;
}

export function monogramGold({ first, second, title }) {
  const L = laurel();
  return /* html */ `
<div class="op-mono3" role="img" aria-label="${title}">
  <svg viewBox="0 0 400 400" aria-hidden="true">
    <defs>
      <linearGradient id="mg-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f6e2a4"/><stop offset=".35" stop-color="#d2a548"/><stop offset=".6" stop-color="#b88a2c"/><stop offset="1" stop-color="#e9cc84"/>
      </linearGradient>
      <linearGradient id="mg-letter" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f3dc9a"/><stop offset=".45" stop-color="#c9973a"/><stop offset=".55" stop-color="#a87a22"/><stop offset="1" stop-color="#d9b462"/>
      </linearGradient>
      <linearGradient id="mg-leaf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b98c32"/><stop offset="1" stop-color="#ecd28e"/></linearGradient>
      <linearGradient id="mg-leaf2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa77a"/><stop offset="1" stop-color="#cdd3a8"/></linearGradient>
      <linearGradient id="mg-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fdf6ea" stop-opacity="0"/><stop offset=".45" stop-color="#fbe9dc" stop-opacity=".7"/><stop offset="1" stop-color="#e6eef7" stop-opacity=".9"/>
      </linearGradient>
      <radialGradient id="mg-disc"><stop offset="0" stop-color="#fffdf7" stop-opacity=".92"/><stop offset=".8" stop-color="#fdf8ee" stop-opacity=".85"/><stop offset="1" stop-color="#f6ecd8" stop-opacity=".8"/></radialGradient>
      <clipPath id="mg-clip"><circle cx="${C}" cy="${C}" r="${R - 6}"/></clipPath>
      <!-- watercolour: wobbly edges, uneven pigment -->
      <filter id="mg-wc" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="7" result="t"/>
        <feDisplacementMap in="SourceGraphic" in2="t" scale="4" result="d"/>
        <feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="2" result="p"/>
        <feColorMatrix in="p" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -.9 .75" result="pa"/>
        <feComposite in="d" in2="pa" operator="in" result="pig"/>
        <feGaussianBlur in="d" stdDeviation=".6" result="soft"/>
        <feMerge><feMergeNode in="soft"/><feMergeNode in="pig"/></feMerge>
      </filter>
      <filter id="mg-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.4"/><feOffset dy="1.2"/>
        <feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .32  0 0 0 0 .1  0 0 0 .45 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    <circle class="mg-disc" cx="${C}" cy="${C}" r="${R}" fill="url(#mg-disc)"/>
    ${skyline()}
    <circle class="mg-draw mg-ring" pathLength="1" cx="${C}" cy="${C}" r="${R}" transform="rotate(-90 ${C} ${C})"/>
    <circle class="mg-draw mg-ring2" pathLength="1" cx="${C}" cy="${C}" r="${R - 6}" transform="rotate(90 ${C} ${C})"/>

    <g class="mg-flourish">
      ${[...SCROLL_TOP, ...SCROLL_BOTTOM].map((d) => `<path class="mg-draw mg-scroll" pathLength="1" d="${d}"/>`).join('')}
      <path class="mg-gem" d="M200 40 C 205 47, 207 51, 200 58 C 193 51, 195 47, 200 40Z" fill="url(#mg-gold)"/>
      <path class="mg-gem" d="M200 360 C 205 353, 207 349, 200 342 C 193 349, 195 353, 200 360Z" fill="url(#mg-gold)"/>
    </g>

    <g class="mg-laurel">${L.stems}${L.leaves}${L.flowers}</g>

    <g class="mg-letters" filter="url(#mg-glow)" fill="url(#mg-letter)" text-anchor="middle">
      <text class="mg-l mg-l1" x="152" y="198">${first}</text>
      <path class="mg-l mg-dot" d="M200 158 l5 6 -5 6 -5 -6Z"/>
      <text class="mg-l mg-l2" x="250" y="198">${second}</text>
    </g>
  </svg>
</div>`;
}
