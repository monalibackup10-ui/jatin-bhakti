// Custom floral S&R crest: interlocking antique-gold calligraphy,
// floral vines, beaded rings and a small date inscription.
import { wedding } from '../config/wedding.config.js';
import { formatRange } from '../lib/dates.js';

let uid = 0;
const r2 = (n) => Math.round(n * 100) / 100;
const pt = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};

function beads(cx, cy, r, step, size) {
  let s = '';
  for (let a = 0; a < 360; a += step) {
    const [x, y] = pt(cx, cy, r, a);
    s += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${size}"/>`;
  }
  return `<g fill="url(#g-gold)">${s}</g>`;
}

function rose(x, y, s, color = '#d39a9c') {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = i * 72;
    const [px, py] = pt(x, y, s * 0.55, a - 90);
    petals += `<ellipse cx="${r2(px)}" cy="${r2(py)}" rx="${r2(s * 0.5)}" ry="${r2(s * 0.36)}" transform="rotate(${a} ${r2(px)} ${r2(py)})"/>`;
  }
  return `<g><g fill="${color}" opacity=".92">${petals}</g><circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(s * 0.32)}" fill="#f6e3bf"/><circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(s * 0.14)}" fill="#b98f42"/></g>`;
}

function leaf(x, y, len, deg, color = '#8fa37c') {
  return `<path d="M0 0 C ${len * 0.35} ${-len * 0.32}, ${len * 0.75} ${-len * 0.28}, ${len} 0 C ${len * 0.75} ${len * 0.28}, ${len * 0.35} ${len * 0.32}, 0 0Z" fill="${color}" transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(deg)})"/>`;
}

/** A vine following an arc between two angles, with leaves, buds and roses. */
function arcVine(cx, cy, r, from, to, seed = 0) {
  const steps = 40;
  let d = '';
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = from + (to - from) * t;
    const rr = r + Math.sin(t * Math.PI * 6 + seed) * 4;
    const [x, y] = pt(cx, cy, rr, a);
    pts.push([x, y, a]);
    d += `${i ? 'L' : 'M'}${r2(x)} ${r2(y)} `;
  }
  let deco = '';
  pts.forEach(([x, y, a], i) => {
    if (i % 3 === 1 && i < steps) {
      const side = i % 2 ? 1 : -1;
      deco += leaf(x, y, 11, a + 90 + side * 55 + (to > from ? 0 : 180), i % 4 ? '#8fa37c' : '#a7b894');
    }
  });
  const flowers = [0.22, 0.5, 0.78].map((t, k) => {
    const [x, y] = pt(cx, cy, r, from + (to - from) * t);
    return k === 1 ? rose(x, y, 9, '#c98b8f') : rose(x, y, 6.5, '#e0b2b0');
  });
  return `<path d="${d}" fill="none" stroke="#7f9471" stroke-width="1.3" stroke-linecap="round"/>${deco}${flowers.join('')}`;
}

/** Small sprig curling under the initials. */
function sprig(x, y, dir) {
  const s = dir;
  return `<g>
    <path d="M${x} ${y} c ${s * 14} 6, ${s * 34} 4, ${s * 46} -10" fill="none" stroke="#7f9471" stroke-width="1.2" stroke-linecap="round"/>
    ${leaf(x + s * 12, y + 3, 10, s > 0 ? -20 : 200)}
    ${leaf(x + s * 26, y + 3, 10, s > 0 ? 30 : 150, '#a7b894')}
    ${leaf(x + s * 36, y - 2, 9, s > 0 ? -40 : 220)}
    ${rose(x + s * 47, y - 11, 5.5, '#e0b2b0')}
  </g>`;
}

/**
 * @param {object} o
 * @param {boolean} [o.date=true] show the date inscription
 * @param {string} [o.className]
 * @param {string} [o.title]
 */
export function monogramSVG({ date = true, className = 'monogram', title } = {}) {
  const id = `mg${++uid}`;
  const { first, second } = wedding.couple.monogram;
  const dateText = formatRange(wedding.celebration.startDate, wedding.celebration.endDate).toUpperCase();
  const label = title || `${wedding.couple.bride.firstName} & ${wedding.couple.groom.firstName} monogram`;
  const C = 150;

  return /* svg */ `
<svg class="${className}" viewBox="0 0 300 300" role="img" aria-label="${label}">
  <defs>
    <path id="${id}-bottom" d="M ${C - 118} ${C} A 118 118 0 0 0 ${C + 118} ${C}"/>
    <clipPath id="${id}-weave"><rect x="118" y="150" width="34" height="34"/></clipPath>
  </defs>
  <circle cx="${C}" cy="${C}" r="146" fill="#fffaf0" opacity=".55"/>
  <circle cx="${C}" cy="${C}" r="143" fill="none" stroke="url(#g-gold)" stroke-width="2.4"/>
  ${beads(C, C, 138.5, 5, 1.25)}
  <circle cx="${C}" cy="${C}" r="134" fill="none" stroke="url(#g-gold)" stroke-width=".8"/>
  <circle cx="${C}" cy="${C}" r="100" fill="#fbf3e2" opacity=".6"/>
  <circle cx="${C}" cy="${C}" r="100" fill="none" stroke="url(#g-gold)" stroke-width="1.6"/>
  <circle cx="${C}" cy="${C}" r="95.5" fill="none" stroke="url(#g-gold)" stroke-width=".6" stroke-dasharray="1.5 3"/>

  <!-- floral vines on the upper band -->
  <g filter="url(#wc-edge)">
    ${arcVine(C, C, 117, 192, 268, 0)}
    ${arcVine(C, C, 117, 348, 272, 2)}
  </g>
  <!-- crown ornament -->
  <g transform="translate(${C} ${C - 117})">
    <path d="M0 -12 C 5 -6, 9 -2, 0 9 C -9 -2, -5 -6, 0 -12Z" fill="url(#g-gold)"/>
    <circle r="2.2" cy="-1" fill="#c98b8f"/>
    <path d="M-16 4 c 5 -6, 10 -6, 14 -1 M16 4 c -5 -6, -10 -6, -14 -1" stroke="url(#g-gold)" fill="none" stroke-width="1.2"/>
  </g>
  <!-- side diamonds -->
  <path d="M${C - 117} ${C} l5 -5 5 5 -5 5Z M${C + 117} ${C} l-5 -5 -5 5 5 5Z" fill="url(#g-gold)" transform="translate(-0 0)"/>

  ${
    date
      ? `<text class="mg-date" font-family="Cinzel, serif" font-size="11.5" letter-spacing="2.6" fill="#8d6a2e">
      <textPath href="#${id}-bottom" startOffset="50%" text-anchor="middle">${dateText}</textPath></text>`
      : `${arcVine(C, C, 117, 30, 150, 1)}`
  }

  <!-- interlocking initials -->
  <g font-family="'Great Vibes', cursive" font-size="112" fill="url(#g-gold-ink)">
    <text x="${C - 26}" y="${C + 34}" text-anchor="middle">${first}</text>
    <text x="${C + 24}" y="${C + 38}" text-anchor="middle" stroke="#fffaf0" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${second}</text>
    <text x="${C - 26}" y="${C + 34}" text-anchor="middle" clip-path="url(#${id}-weave)" stroke="#fffaf0" stroke-width="3.5" paint-order="stroke">${first}</text>
  </g>

  ${sprig(C - 6, C + 62, -1)}
  ${sprig(C + 6, C + 62, 1)}
  ${rose(C, C + 62, 6, '#c98b8f')}
</svg>`;
}
