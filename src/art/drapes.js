// Side frames for the opening: a strip of banana leaves on the left and the
// bride's red saree with its gold lace border on the right. Both are tall,
// narrow SVGs anchored to the screen edges.

const r = (n) => Math.round(n * 10) / 10;

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** One banana leaf pointing "up" in local space, base at 0,0. */
function leaf(len, w, fill, rib) {
  const veins = Array.from({ length: Math.floor(len / 26) }, (_, i) => {
    const y = -18 - i * 26;
    const k = Math.sin(((i + 1) / (len / 26 + 1)) * Math.PI); // width along the leaf
    return `M0 ${y} q ${r(w * 0.5 * k)} -10 ${r(w * 0.86 * k)} -24 M0 ${y} q ${r(-w * 0.5 * k)} -10 ${r(-w * 0.86 * k)} -24`;
  }).join(' ');
  return `
    <path d="M0 0 C ${w} ${r(-len * 0.25)}, ${r(w * 1.05)} ${r(-len * 0.75)}, 0 ${-len} C ${r(-w * 1.05)} ${r(-len * 0.75)}, ${-w} ${r(-len * 0.25)}, 0 0Z" fill="${fill}"/>
    <path d="${veins}" stroke="${rib}" stroke-width="1.1" fill="none" opacity=".35"/>
    <path d="M0 0 Q 3 ${r(-len * 0.5)} 0 ${-len}" stroke="${rib}" stroke-width="2.4" fill="none" opacity=".7"/>`;
}

export function leafStripSVG(className = 'op-side op-side-l') {
  const rand = rng(7);
  const leaves = [
    // x, y (base), angle, length, half-width, gradient
    [10, 1030, 18, 600, 86, 'g-leaf-a'],
    [-30, 880, 38, 470, 78, 'g-leaf-b'],
    [40, 800, 10, 420, 70, 'g-leaf-a'],
    [-20, 660, 44, 380, 72, 'g-leaf-b'],
    [0, 540, 26, 360, 66, 'g-leaf-a'],
    [-30, 420, 50, 320, 62, 'g-leaf-b'],
    [-10, 330, 20, 300, 58, 'g-leaf-a'],
    [-30, 200, 46, 260, 54, 'g-leaf-b'],
    [-20, 110, 28, 200, 46, 'g-leaf-a'],
  ];
  const art = leaves
    .map(([x, y, a, len, w, g]) => `<g transform="translate(${x} ${y}) rotate(${a + r(rand() * 6 - 3)})">${leaf(len, w, `url(#${g})`, '#2f6a22')}</g>`)
    .join('');
  return /* svg */ `
<svg class="${className}" viewBox="0 0 170 1000" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="g-leaf-a" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#4d8a2c"/><stop offset=".55" stop-color="#8dbf45"/><stop offset="1" stop-color="#c9e27a"/></linearGradient>
    <linearGradient id="g-leaf-b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3f7a26"/><stop offset=".6" stop-color="#74ab3b"/><stop offset="1" stop-color="#b4d66a"/></linearGradient>
  </defs>
  <g filter="url(#wc-edge)">${art}</g>
</svg>`;
}

export function sareeDrapeSVG(className = 'op-side op-side-r') {
  const folds = [56, 70, 84, 98, 112, 126]
    .map((x, i) => `<path d="M${x} 0 C ${x + (i % 2 ? 8 : -6)} 260, ${x + (i % 2 ? -6 : 10)} 620, ${x + 4} 1000" stroke="${i % 2 ? '#7d1426' : '#e2575f'}" stroke-width="${i % 2 ? 7 : 4}" fill="none" opacity="${i % 2 ? 0.35 : 0.25}"/>`)
    .join('');
  const buttis = Array.from({ length: 16 }, (_, i) => {
    const x = 72 + (i % 2) * 34;
    const y = 40 + i * 62;
    return `<path d="M${x} ${y - 7} c 5 4, 5 10, 0 14 c -5 -4, -5 -10, 0 -14Z" />`;
  }).join('');
  return /* svg */ `
<svg class="${className}" viewBox="0 0 130 1000" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="g-saree-r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c22d3d"/><stop offset=".5" stop-color="#a51d32"/><stop offset="1" stop-color="#8a1528"/></linearGradient>
    <pattern id="p-lace" width="40" height="24" patternUnits="userSpaceOnUse">
      <rect x="12" width="28" height="24" fill="#f6e3b0"/>
      <circle cx="12" cy="12" r="11" fill="#f6e3b0" stroke="#c49a3c" stroke-width="1.6"/>
      <circle cx="12" cy="12" r="5" fill="none" stroke="#c49a3c" stroke-width="1"/>
      <circle cx="12" cy="12" r="1.8" fill="#b8862c"/>
      <circle cx="27" cy="0" r="2.2" fill="#c49a3c"/><circle cx="27" cy="24" r="2.2" fill="#c49a3c"/>
      <path d="M34 0 V24" stroke="#b8862c" stroke-width="1.4"/>
    </pattern>
  </defs>
  <g filter="url(#wc-edge)">
    <rect x="38" y="-10" width="180" height="1020" fill="url(#g-saree-r)"/>
    ${folds}
    <g fill="#e9be5c" opacity=".8">${buttis}</g>
    <!-- gold lace border with scallops facing the sky -->
    <rect x="0" y="-10" width="40" height="1020" fill="url(#p-lace)"/>
    <path d="M40 -10 V 1010" stroke="#9b7322" stroke-width="2"/>
    <path d="M46 -10 V 1010" stroke="#e8c770" stroke-width="3"/>
  </g>
</svg>`;
}
