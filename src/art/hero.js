// Hero scene, blossom branches, family tree, section ornaments and clouds.
import { coupleSVG } from './couple.js';

const r2 = (n) => Math.round(n * 100) / 100;

/** Deterministic pseudo-random numbers so the art is identical on every load. */
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function flower(x, y, s, color = '#f2a7b8', center = '#f7d47a') {
  let p = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * (Math.PI / 180);
    const px = x + Math.cos(a) * s * 0.55;
    const py = y + Math.sin(a) * s * 0.55;
    p += `<ellipse cx="${r2(px)}" cy="${r2(py)}" rx="${r2(s * 0.48)}" ry="${r2(s * 0.36)}" transform="rotate(${i * 72} ${r2(px)} ${r2(py)})"/>`;
  }
  return `<g><g fill="${color}">${p}</g><circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(s * 0.22)}" fill="${center}"/></g>`;
}
const leaf = (x, y, len, deg, color = '#7ea06a') =>
  `<path d="M0 0 C ${len * 0.35} ${-len * 0.3}, ${len * 0.75} ${-len * 0.25}, ${len} 0 C ${len * 0.75} ${len * 0.25}, ${len * 0.35} ${len * 0.3}, 0 0Z" fill="${color}" transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(deg)})"/>`;

/** A blossom branch growing from the top-left corner (mirror with CSS for the right). */
export function blossomSVG({ className = 'blossom', seed = 4 } = {}) {
  const rand = rng(seed);
  const main = 'M-10 -10 C 40 30, 70 60, 120 80 C 160 96, 200 100, 240 120';
  const twigs = ['M60 48 C 70 80, 66 110, 80 140', 'M120 80 C 130 60, 150 40, 176 34', 'M170 98 C 178 126, 196 146, 214 170', 'M20 20 C 10 60, 14 100, 6 140'];
  let deco = '';
  const pts = [[30, 22], [60, 48], [92, 68], [120, 80], [150, 90], [180, 100], [210, 108], [238, 120], [70, 96], [76, 132], [140, 58], [170, 36], [186, 128], [210, 166], [12, 70], [8, 120]];
  pts.forEach(([x, y], i) => {
    deco += leaf(x, y, 18 + rand() * 8, rand() * 360, i % 3 ? '#86a873' : '#a7c08f');
  });
  pts.forEach(([x, y], i) => {
    const dx = (rand() - 0.5) * 18;
    const dy = (rand() - 0.5) * 18;
    const c = ['#f2a7b8', '#f7c3cf', '#e98aa3', '#fbe1e7'][i % 4];
    deco += flower(x + dx, y + dy, 9 + rand() * 7, c);
    if (i % 2) deco += `<circle cx="${r2(x - dx)}" cy="${r2(y - dy + 8)}" r="3" fill="#f7c3cf"/>`;
  });
  return `<svg class="${className}" viewBox="0 0 260 190" aria-hidden="true" focusable="false">
    <g filter="url(#wc-edge)">
      <path d="${main}" stroke="#7a5a44" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${twigs.map((d) => `<path d="${d}" stroke="#7a5a44" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join('')}
      ${deco}
    </g>
  </svg>`;
}

/** Deepmal: the traditional Maharashtrian lamp tower. */
function deepmal(x, base, h) {
  const tiers = 7;
  let s = `<path d="M${x - 13} ${base} L ${x - 9} ${base - h} L ${x + 9} ${base - h} L ${x + 13} ${base}Z" fill="url(#g-stone)"/>`;
  for (let i = 0; i < tiers; i++) {
    const y = base - 18 - i * ((h - 26) / (tiers - 1));
    const w = 20 - i * 1.4;
    s += `<path d="M${r2(x - w)} ${r2(y)} h${r2(w * 2)} l -3 4 h${r2(-(w * 2 - 6))}Z" fill="#c79e74"/>`;
    for (const side of [-1, 1]) {
      const fx = x + side * (w - 2);
      s += `<circle cx="${r2(fx)}" cy="${r2(y - 6)}" r="6" fill="url(#g-light)"/><path d="M${r2(fx)} ${r2(y - 11)} c 2.4 3, 2 5, 0 6 c -2 -1, -2.4 -3, 0 -6Z" fill="#ffb02e"/>`;
    }
  }
  s += `<path d="M${x - 8} ${base - h} h16 l -8 -12Z" fill="#c79e74"/><circle cx="${x}" cy="${base - h - 14}" r="3" fill="url(#g-gold)"/>`;
  s += `<path d="M${x - 20} ${base} h40 v6 h-40Z" fill="#b98c62"/>`;
  return s;
}

/** Stone temple with a curvilinear shikhara, mandapa, kalash and saffron flag. */
function temple() {
  // shikhara bands
  let bands = '';
  for (let i = 0; i < 9; i++) {
    const y = 330 - i * 22;
    const half = 92 - i * 7.5 - (i > 6 ? (i - 6) * 6 : 0);
    bands += `<path d="M${r2(300 - half)} ${y} C ${r2(300 - half + 4)} ${y - 12}, ${r2(300 - half + 6)} ${y - 18}, ${r2(300 - half + 8)} ${y - 22} L ${r2(300 + half - 8)} ${y - 22} C ${r2(300 + half - 6)} ${y - 18}, ${r2(300 + half - 4)} ${y - 12}, ${r2(300 + half)} ${y}Z" fill="${i % 2 ? '#e2bd92' : '#d8ae80'}"/>`;
    bands += `<path d="M${r2(300 - half + 6)} ${y - 4} H ${r2(300 + half - 6)}" stroke="#b98c62" stroke-width="1.2"/>`;
    // little miniature spires (urushringa) on the sides of the lower bands
    if (i < 4) for (const side of [-1, 1]) bands += `<path d="M${r2(300 + side * (half - 6))} ${y - 2} l ${side * -8} 0 l ${side * 4} -14Z" fill="#cfa274"/>`;
  }
  return `
  <g class="temple">
    <!-- central rib of the spire -->
    ${bands}
    <path d="M286 334 L 292 140 H 308 L 314 334Z" fill="#cf9f6f" opacity=".55"/>
    <!-- amalaka + kalash + flag -->
    <ellipse cx="300" cy="134" rx="24" ry="8" fill="#c99868"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${280 + i * 5} 128 v 12" stroke="#a97c52" stroke-width="1"/>`).join('')}
    <path d="M286 126 h28 l -6 -8 h-16Z" fill="#d8ae80"/>
    <path d="M300 92 C 312 100, 312 112, 300 118 C 288 112, 288 100, 300 92Z" fill="url(#g-gold)"/>
    <path d="M300 92 v -10" stroke="url(#g-gold)" stroke-width="2"/>
    <path d="M306 120 L 330 40" stroke="#7a5a44" stroke-width="2"/>
    <path d="M330 40 L 368 54 L 326 68Z" fill="#f08a24"/>
    <path d="M330 40 L 368 54 L 352 56Z" fill="#f5a64a"/>
    <!-- sanctum walls -->
    <path d="M198 334 H 402 V 400 H 198Z" fill="url(#g-stone)"/>
    <!-- mandapa (front hall) -->
    <path d="M168 330 H 432 L 420 318 H 180Z" fill="#c99868"/>
    <path d="M176 340 C 210 306, 390 306, 424 340Z" fill="#dcb488"/>
    <path d="M168 340 H 432 V 350 H 168Z" fill="#c79e74"/>
    ${[186, 226, 266, 334, 374, 414].map((x) => `<rect x="${x - 6}" y="350" width="12" height="62" fill="#e8c9a0"/><rect x="${x - 9}" y="350" width="18" height="6" fill="#c79e74"/><rect x="${x - 9}" y="404" width="18" height="8" fill="#c79e74"/>`).join('')}
    <!-- garbhagriha door with toran -->
    <path d="M276 412 V 372 C 276 356, 324 356, 324 372 V 412Z" fill="#7a4a2c"/>
    <path d="M282 412 V 374 C 282 362, 318 362, 318 374 V 412Z" fill="#a7663a"/>
    <circle cx="300" cy="392" r="10" fill="url(#g-light)"/>
    <path d="M300 384 c 3 4, 3 7, 0 9 c -3 -2, -3 -5, 0 -9Z" fill="#ffb02e"/>
    <path d="M172 356 C 200 370, 240 370, 266 356 M334 356 C 360 370, 400 370, 428 356" stroke="#f39c1e" stroke-width="5" stroke-dasharray="1 5" stroke-linecap="round" fill="none"/>
    <!-- plinth & steps -->
    <path d="M150 412 H 450 V 426 H 150Z" fill="#c79e74"/>
    <path d="M250 426 H 350 V 434 H 250Z M240 434 H 360 V 442 H 240Z" fill="#d8ae80"/>
  </g>`;
}

/** Full hero scene: temple, deepmals, flowers and the couple. */
export function heroSceneSVG() {
  const rand = rng(9);
  let bushes = '';
  for (const [cx, dir] of [[40, 1], [560, -1]]) {
    for (let i = 0; i < 16; i++) {
      const x = cx + dir * rand() * 90;
      const y = 470 + rand() * 46;
      bushes += leaf(x, y, 16 + rand() * 10, rand() * 360, rand() > 0.5 ? '#7ea06a' : '#9cba84');
    }
    for (let i = 0; i < 9; i++) {
      const x = cx + dir * rand() * 86;
      const y = 468 + rand() * 44;
      bushes += i % 3 ? flower(x, y, 9 + rand() * 4, rand() > 0.5 ? '#f2a7b8' : '#fbe1e7') : `<g>${Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; return `<circle cx="${r2(x + Math.cos(a) * 5)}" cy="${r2(y + Math.sin(a) * 5)}" r="3.6" fill="#f39c1e"/>`; }).join('')}<circle cx="${r2(x)}" cy="${r2(y)}" r="4.5" fill="#f7c53b"/></g>`;
    }
  }
  const couple = coupleSVG({ variant: 'hero', background: false })
    .replace('<svg class="couple"', '<svg class="couple" x="200" y="226" width="200" height="270"');
  return /* svg */ `
<svg class="hero-scene" viewBox="0 0 600 520" role="img" aria-label="Watercolour scene of a stone temple with a saffron flag and lamp towers, flowering branches, and the bride and groom standing in the courtyard">
  <defs>
    <linearGradient id="g-stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8ae80"/><stop offset=".5" stop-color="#ecd1ac"/><stop offset="1" stop-color="#c99868"/></linearGradient>
    <linearGradient id="g-court" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e4cc"/><stop offset="1" stop-color="#e6cfa9"/></linearGradient>
  </defs>
  <g filter="url(#wc-wash)" opacity=".7">
    <ellipse cx="300" cy="300" rx="260" ry="170" fill="#fdf1dc"/>
    <ellipse cx="300" cy="470" rx="900" ry="70" fill="#f1dcc0"/>
  </g>
  <path d="M-1400 446 C -400 430, 120 424, 300 424 C 480 424, 1000 430, 2000 446 V 560 H -1400Z" fill="url(#g-court)"/>
  <path d="M200 520 L 250 442 H 350 L 400 520Z" fill="#ead6b6" opacity=".9"/>
  <g filter="url(#wc-edge)">
    ${deepmal(110, 446, 190)}
    ${deepmal(490, 446, 190)}
    ${temple()}
  </g>
  <ellipse cx="300" cy="494" rx="80" ry="9" fill="#a88a64" opacity=".25"/>
  ${couple}
  <g filter="url(#wc-edge)">${bushes}</g>
</svg>`;
}

/** Gold family tree with intertwined trunks, roots and blossoms. */
export function treeSVG() {
  const rand = rng(21);
  let leaves = '';
  for (let i = 0; i < 460; i++) {
    const a = rand() * Math.PI;
    const rr = Math.sqrt(rand());
    const x = 300 + Math.cos(a) * 230 * rr * (rand() > 0.5 ? 1 : -1);
    const y = 190 - Math.sin(a) * 140 * rr + rand() * 30;
    const c = ['url(#g-gold)', '#e9d29a', '#c9a45c', '#f4e3ad', '#a7c08f'][i % 5];
    leaves += leaf(x, y, 10 + rand() * 9, rand() * 360, c);
  }
  for (let i = 0; i < 44; i++) {
    const a = rand() * Math.PI;
    const rr = Math.sqrt(rand()) * 0.95;
    leaves += flower(300 + Math.cos(a) * 220 * rr * (rand() > 0.5 ? 1 : -1), 180 - Math.sin(a) * 130 * rr + rand() * 30, 6 + rand() * 4, i % 2 ? '#f7c3cf' : '#ffffff', '#c9a45c');
  }
  const branches = [
    'M296 300 C 280 250, 240 220, 170 200', 'M300 290 C 300 240, 310 190, 300 110', 'M304 300 C 330 250, 370 220, 440 196',
    'M250 228 C 220 200, 190 170, 150 150', 'M350 228 C 380 200, 410 170, 452 150', 'M300 200 C 270 170, 250 140, 236 100', 'M300 200 C 330 170, 350 140, 366 100',
    'M210 210 C 180 214, 140 220, 100 214', 'M390 210 C 420 214, 460 220, 500 214',
  ];
  return /* svg */ `
<svg class="tree-art" viewBox="0 0 600 440" role="img" aria-label="A golden tree with two intertwined trunks and deep roots, symbolising two families growing together">
  <g filter="url(#wc-edge)">
    <!-- roots -->
    <g stroke="url(#g-gold)" fill="none" stroke-linecap="round">
      <path d="M296 380 C 260 396, 200 402, 140 412" stroke-width="4"/><path d="M304 380 C 340 396, 400 402, 460 412" stroke-width="4"/>
      <path d="M298 384 C 280 404, 250 420, 220 430" stroke-width="3"/><path d="M302 384 C 320 404, 350 420, 380 430" stroke-width="3"/>
      <path d="M300 386 V 432" stroke-width="2.5"/>
    </g>
    <!-- two trunks twisting together -->
    <path d="M276 384 C 262 340, 318 316, 300 272 C 290 248, 280 230, 284 200 L 296 200 C 294 228, 302 246, 312 270 C 332 320, 276 340, 292 384Z" fill="url(#g-gold)"/>
    <path d="M324 384 C 338 340, 282 316, 300 272 C 310 248, 320 230, 316 200 L 304 200 C 306 228, 298 246, 288 270 C 268 320, 324 340, 308 384Z" fill="url(#g-gold-ink)" opacity=".95"/>
    <g stroke="url(#g-gold)" fill="none" stroke-linecap="round">${branches.map((d, i) => `<path d="${d}" stroke-width="${i < 3 ? 7 : 4}"/>`).join('')}</g>
    ${leaves}
    <path d="M200 386 H 400" stroke="url(#g-gold)" stroke-width="1.5"/>
  </g>
</svg>`;
}

/** Small gold floral ornament used above section titles. */
export function ornamentSVG(className = 'ornament') {
  return `<svg class="${className}" viewBox="0 0 160 60" aria-hidden="true" focusable="false">
    <g filter="url(#wc-edge)">
      <path d="M80 44 C 60 44, 44 36, 18 40 M80 44 C 100 44, 116 36, 142 40" stroke="url(#g-gold)" stroke-width="1.6" fill="none"/>
      <path d="M18 40 c -6 -1, -10 -6, -6 -10 M142 40 c 6 -1, 10 -6, 6 -10" stroke="url(#g-gold)" stroke-width="1.4" fill="none"/>
      ${leaf(52, 40, 14, -160, '#a7c08f')}${leaf(108, 40, 14, -20, '#a7c08f')}${leaf(62, 34, 12, -130)}${leaf(98, 34, 12, -50)}
      ${flower(64, 38, 11, '#fbe1e7')}${flower(96, 38, 11, '#fbe1e7')}
      ${flower(80, 30, 15, '#f2a7b8')}
      <path d="M80 6 l 4 8 -4 6 -4 -6Z" fill="url(#g-gold)"/>
    </g>
  </svg>`;
}

/** Fluffy watercolour cloud. */
export function cloudSVG(seed = 1, className = 'cloud') {
  const rand = rng(seed);
  let puffs = '';
  for (let i = 0; i < 9; i++) {
    const x = 40 + i * 22 + rand() * 10;
    const y = 70 - Math.sin((i / 8) * Math.PI) * 26 + rand() * 10;
    puffs += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(22 + rand() * 18)}"/>`;
  }
  return `<svg class="${className}" viewBox="0 0 280 130" aria-hidden="true" focusable="false">
    <g fill="#ffffff" filter="url(#cloud-blur)">${puffs}<ellipse cx="140" cy="92" rx="118" ry="24"/></g>
    <g fill="#dbeaf6" opacity=".55" filter="url(#cloud-blur)"><ellipse cx="150" cy="104" rx="100" ry="12"/></g>
  </svg>`;
}
