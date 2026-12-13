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
// pointed leaf with a midrib, from (x,y) pointing at deg
const oLeaf = (x, y, len, deg, fill, w = 0.32, vein = 'rgba(255,255,255,.35)') =>
  `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(deg)})"><path d="M0 0 C ${r2(len * 0.3)} ${r2(-len * w)}, ${r2(len * 0.72)} ${r2(-len * w * 0.9)}, ${len} 0 C ${r2(len * 0.72)} ${r2(len * w * 0.9)}, ${r2(len * 0.3)} ${r2(len * w)}, 0 0Z" fill="${fill}"/><path d="M${r2(len * 0.08)} 0 L${r2(len * 0.9)} 0" stroke="${vein}" stroke-width=".7"/></g>`;
const oStem = (d, c = '#6f7f78') => `<path d="${d}" stroke="${c}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
function oBlossom(x, y, s, fill = '#f3c9bd', edge = '#e3a594') {
  let p = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * Math.PI / 180, px = x + Math.cos(a) * s * 0.5, py = y + Math.sin(a) * s * 0.5;
    p += `<ellipse cx="${r2(px)}" cy="${r2(py)}" rx="${r2(s * 0.46)}" ry="${r2(s * 0.38)}" transform="rotate(${i * 72} ${r2(px)} ${r2(py)})"/>`;
  }
  return `<g><g fill="${fill}" stroke="${edge}" stroke-width=".5">${p}</g><circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(s * 0.2)}" fill="#e7b85c"/></g>`;
}
function oRose(cx, cy, R) {
  let s = '';
  const ring = (n, dist, rad, off, fill, stroke, sy = 0.86) => {
    for (let i = 0; i < n; i++) {
      const t = ((i * 360) / n + off) * Math.PI / 180;
      const px = cx + Math.cos(t) * R * dist, py = cy + Math.sin(t) * R * dist * sy;
      s += `<circle cx="${r2(px)}" cy="${r2(py)}" r="${r2(R * rad)}" fill="${fill}" stroke="${stroke}" stroke-width=".7"/>`;
    }
  };
  ring(8, 0.6, 0.44, 10, 'url(#orn-rose-o)', '#1c2a4d');
  ring(6, 0.36, 0.38, 35, 'url(#orn-rose-m)', '#22335d');
  ring(5, 0.17, 0.3, 0, 'url(#orn-rose-i)', '#25375f');
  s += `<circle cx="${cx}" cy="${r2(cy - R * 0.02)}" r="${r2(R * 0.2)}" fill="#22325a"/>`;
  // curled petal edges in the heart of the rose
  const arc = (dx1, dy1, dx2, dy2, h, c, w) => `<path d="M${r2(cx + R * dx1)} ${r2(cy + R * dy1)} Q ${r2(cx + R * (dx1 + dx2) / 2)} ${r2(cy + R * (Math.min(dy1, dy2) - h))} ${r2(cx + R * dx2)} ${r2(cy + R * dy2)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  s += arc(-0.2, 0.06, 0.2, 0.04, 0.26, '#8ea4cf', 1.1) + arc(-0.1, 0.1, 0.12, 0.08, 0.16, '#7d95c4', 1) + arc(-0.3, 0.2, 0.32, 0.18, 0.12, 'rgba(160,182,222,.55)', 0.9);
  // rims of the outer petals catching the light
  s += arc(-0.78, -0.12, 0.05, -0.8, 0.12, 'rgba(176,196,232,.55)', 1) + arc(0.12, -0.8, 0.8, -0.1, 0.1, 'rgba(176,196,232,.45)', 1);
  return s;
}
/** Section separator: a watercolour spray with a navy rose, blush blossoms and leaves. */
export function ornamentSVG(className = 'ornament') {
  const cx = 160, cy = 44;
  const half = (m) => { // one side; m = 1 right, -1 left
    const X = (x) => cx + m * x, A = (a) => (m === 1 ? a : 180 - a);
    let g = oStem(`M${X(8)} ${cy + 1} C ${X(50)} ${cy - 3}, ${X(96)} ${cy + 3}, ${X(150)} ${cy - 1}`);
    // [distance from centre, offset from stem, length, angle (0 = outward), colour, width]
    const L = [
      [142, -1, 18, -10, '#4a5772'], [140, 1, 16, 16, '#5b6883'], [130, -2, 20, -32, '#66728d'], [128, 2, 19, 34, '#56637e'],
      [114, -3, 22, -44, '#7fa79a'], [112, 3, 21, 46, '#e8bca9', .34], [100, -3, 24, -58, '#e3b19d', .34], [98, 3, 22, 56, '#5f8f84'],
      [84, -4, 26, -66, '#4e5b77'], [82, 4, 25, 64, '#6e9a8e'], [66, -4, 28, -74, '#e6b6a3', .34], [64, 4, 27, 70, '#4a5772'],
      [50, -3, 28, -82, '#5f8f84'], [48, 4, 28, 80, '#ebc2b0', .34], [34, -3, 28, -94, '#e2ab96', .34], [32, 3, 26, 96, '#3f4b66'],
    ];
    for (const [d, o, len, a, c, w] of L) g += oLeaf(X(d), cy + o, len, A(a * 0.62), c, w || 0.3);
    g += oBlossom(X(76), cy - 9, 10) + oBlossom(X(90), cy + 8, 9.5, '#f6d6cb') + oBlossom(X(62), cy + 10, 8, '#f6d6cb') + oBlossom(X(104), cy - 7, 7.5) + oBlossom(X(118), cy + 6, 6, '#f6d6cb');
    g += `<circle cx="${X(126)}" cy="${cy - 9}" r="2.3" fill="#eebfae"/><circle cx="${X(132)}" cy="${cy + 8}" r="1.9" fill="#eebfae"/><circle cx="${X(96)}" cy="${cy - 18}" r="1.8" fill="#eebfae"/>`;
    return g;
  };
  return `<svg class="${className}" viewBox="0 0 320 88" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="orn-rose-o" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#5a74a8"/><stop offset=".6" stop-color="#34497a"/><stop offset="1" stop-color="#1f2f55"/></radialGradient>
    <radialGradient id="orn-rose-m" cx="50%" cy="25%" r="75%"><stop offset="0" stop-color="#7189bb"/><stop offset="1" stop-color="#2b3e6b"/></radialGradient>
    <radialGradient id="orn-rose-i" cx="50%" cy="20%" r="80%"><stop offset="0" stop-color="#6880b3"/><stop offset="1" stop-color="#26385f"/></radialGradient>
    <filter id="orn-wc" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale=".9"/></filter>
  </defs>
  <g filter="url(#orn-wc)">
  <g opacity=".93">${half(1)}${half(-1)}</g>
  ${oLeaf(cx - 8, cy - 16, 22, -116, '#e9bba8', .34)}${oLeaf(cx + 8, cy - 16, 22, -64, '#e9bba8', .34)}${oLeaf(cx - 2, cy - 20, 18, -96, '#5f8f84')}${oLeaf(cx - 6, cy + 18, 22, 114, '#3f4b66')}${oLeaf(cx + 6, cy + 18, 22, 66, '#4b5873')}${oLeaf(cx, cy + 20, 18, 92, '#56637e')}
  ${oRose(cx, cy, 25)}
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
