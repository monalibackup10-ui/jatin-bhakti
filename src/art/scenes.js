// Watercolour scene illustrations: the four event cards + gallery vignettes.
const r2 = (n) => Math.round(n * 100) / 100;

function catenary(x1, x2, y, sag, n) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    pts.push([x1 + (x2 - x1) * t, y + sag * 4 * t * (1 - t)]);
  }
  return pts;
}
const pathOf = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r2(x)} ${r2(y)}`).join(' ');

function marigold(x, y, r, c1 = '#f39c1e', c2 = '#f7c53b') {
  let p = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    p += `<circle cx="${r2(x + Math.cos(a) * r * 0.62)}" cy="${r2(y + Math.sin(a) * r * 0.62)}" r="${r2(r * 0.42)}"/>`;
  }
  return `<g><g fill="${c1}">${p}</g><circle cx="${x}" cy="${y}" r="${r2(r * 0.6)}" fill="${c2}"/><circle cx="${x}" cy="${y}" r="${r2(r * 0.22)}" fill="#d9771b"/></g>`;
}

function leafShape(x, y, len, deg, color = '#6f8a4c') {
  return `<path d="M0 0 C ${len * 0.35} ${-len * 0.3}, ${len * 0.75} ${-len * 0.25}, ${len} 0 C ${len * 0.75} ${len * 0.25}, ${len * 0.35} ${len * 0.3}, 0 0Z" fill="${color}" transform="translate(${r2(x)} ${r2(y)}) rotate(${deg})"/>`;
}

/** Marigold toran with hanging strands. */
function toran(x1, x2, y, sag, n, strandLen = 3, colors) {
  const pts = catenary(x1, x2, y, sag, n);
  let s = `<path d="${pathOf(pts)}" stroke="#8a6a2f" stroke-width="1" fill="none"/>`;
  pts.forEach(([x, py], i) => {
    s += marigold(x, py, 5.5, ...(colors || (i % 2 ? ['#f39c1e', '#f7c53b'] : ['#f6b51e', '#fbd864'])));
    if (i % 2 === 0 && i > 0 && i < n - 1) {
      for (let k = 1; k <= strandLen; k++) s += marigold(x, py + k * 9, 4.2, k % 2 ? '#f6b51e' : '#f39c1e', '#fbd864');
      s += leafShape(x, py + strandLen * 9 + 5, 9, 90);
    }
  });
  return s;
}

function wash(colors, opts = '') {
  return `<g filter="url(#wc-wash)" ${opts}>${colors.map(([cx, cy, rx, ry, c, o = 1]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`).join('')}</g>`;
}

function svg(label, body, vb = '0 0 320 220', cls = 'scene') {
  return `<svg class="${cls}" viewBox="${vb}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
}

/* ───────────── EVENT: HALDI ───────────── */
export function haldiSVG() {
  return svg(
    'Haldi illustration: marigold garlands, a brass urli of turmeric, a brass kalash and bright sunshine',
    `
    <rect width="320" height="220" fill="#fff6d8"/>
    ${wash([[160, 120, 190, 130, '#fbe39a'], [60, 170, 90, 70, '#f6cf5c', 0.6], [270, 60, 80, 60, '#fff0b5']])}
    <circle cx="258" cy="66" r="52" fill="url(#g-sun)"/>
    <g stroke="#f4c542" stroke-width="2" opacity=".55" stroke-linecap="round">
      ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<path d="M${r2(258 + Math.cos(a) * 34)} ${r2(66 + Math.sin(a) * 34)} L${r2(258 + Math.cos(a) * 46)} ${r2(66 + Math.sin(a) * 46)}"/>`; }).join('')}
    </g>
    <g filter="url(#wc-edge)">
      ${toran(-6, 326, 8, 22, 17, 3)}
      <!-- kalash -->
      <g transform="translate(62 120)">
        <path d="M-18 30 C -30 20, -26 0, -10 -6 L 10 -6 C 26 0, 30 20, 18 30 C 12 40, -12 40, -18 30Z" fill="url(#g-brass)"/>
        <path d="M-12 -6 h24 v-6 h-24Z" fill="url(#g-brass)"/>
        <path d="M-20 14 C -6 20, 6 20, 20 14" stroke="#f3dd9a" stroke-width="1.4" fill="none"/>
        <path d="M-6 6 l6 -6 6 6 -6 6Z" fill="#d2342b" opacity=".7"/>
        ${leafShape(-2, -12, 22, -150)}${leafShape(2, -12, 22, -30)}${leafShape(0, -12, 20, -110, '#7f9a52')}${leafShape(0, -12, 20, -70, '#7f9a52')}
        <ellipse cx="0" cy="-20" rx="10" ry="11" fill="#8c5a2b"/>
        <path d="M-4 -30 C -2 -36, 2 -36, 4 -30" stroke="#6f8a4c" stroke-width="2" fill="none"/>
      </g>
      <!-- urli with turmeric -->
      <g transform="translate(176 178)">
        <ellipse cx="0" cy="0" rx="64" ry="13" fill="#f2c230"/>
        <path d="M-64 0 C -58 26, 58 26, 64 0 C 50 10, -50 10, -64 0Z" fill="url(#g-brass)"/>
        <ellipse cx="0" cy="0" rx="64" ry="13" fill="none" stroke="#e5c06a" stroke-width="2"/>
        <ellipse cx="-6" cy="1" rx="44" ry="8" fill="#f7cf3a"/>
        <ellipse cx="-14" cy="-1" rx="18" ry="3" fill="#fff1a1" opacity=".7"/>
        ${marigold(24, -2, 7)}${marigold(-30, 2, 6, '#f6b51e')}${marigold(42, 4, 5)}
      </g>
      <!-- diya -->
      <g transform="translate(270 186)">
        <path d="M-16 0 C -10 12, 10 12, 16 0Z" fill="url(#g-brass)"/>
        <path d="M0 -18 C 6 -10, 5 -3, 0 -1 C -5 -3, -6 -10, 0 -18Z" fill="url(#g-flame)"/>
      </g>
      ${marigold(116, 200, 6)}${marigold(240, 205, 5, '#f6b51e')}${marigold(18, 205, 6)}
    </g>`,
  );
}

/* ───────────── EVENT: SANGEET ───────────── */
export function sangeetSVG() {
  const lights1 = catenary(-10, 330, 16, 36, 16);
  const lights2 = catenary(-10, 330, 4, 60, 14);
  const bulbs = (pts) =>
    pts.map(([x, y]) => `<circle cx="${r2(x)}" cy="${r2(y + 4)}" r="11" fill="url(#g-light)"/><circle cx="${r2(x)}" cy="${r2(y + 4)}" r="2.6" fill="#fff4cf"/>`).join('');
  const note = (x, y, s, rot) =>
    `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="#e9d6ae" opacity=".85"><ellipse cx="0" cy="0" rx="5" ry="3.6" transform="rotate(-20)"/><path d="M4 -1 V -22 Q 10 -18 14 -12" stroke="#e9d6ae" stroke-width="1.6" fill="none"/></g>`;
  return svg(
    'Sangeet illustration: two dancers in silhouette under glowing string lights with music notes on a royal plum background',
    `
    <defs><linearGradient id="g-plum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1834"/><stop offset="1" stop-color="#6e3159"/></linearGradient></defs>
    <rect width="320" height="220" fill="url(#g-plum)"/>
    ${wash([[160, 150, 120, 70, '#8a4a72', 0.7], [70, 80, 70, 50, '#5a2550', 0.6], [260, 110, 70, 60, '#7b3d66', 0.5]])}
    <ellipse cx="160" cy="205" rx="130" ry="22" fill="#e9d6ae" opacity=".18"/>
    <path d="${pathOf(lights2)}" stroke="#c9a45c" stroke-width=".8" fill="none" opacity=".7"/>
    <path d="${pathOf(lights1)}" stroke="#c9a45c" stroke-width=".8" fill="none" opacity=".7"/>
    ${bulbs(lights2)}${bulbs(lights1)}
    <g filter="url(#wc-edge)" fill="url(#g-gold-v)">
      <!-- dancer 1: twirling skirt, arms up -->
      <g transform="translate(130 100) scale(.82)">
        <circle cx="0" cy="0" r="9"/>
        <path d="M6 -6 C 10 -10, 14 -8, 12 -2Z"/>
        <path d="M-6 10 C -12 -4, -18 -18, -22 -30 L -18 -32 C -12 -20, -6 -8, 0 6Z"/>
        <path d="M6 10 C 14 0, 22 -10, 30 -14 L 31 -10 C 24 -4, 16 6, 6 18Z"/>
        <path d="M-6 10 L 6 10 L 8 44 L -8 44Z"/>
        <path d="M-8 42 C -30 70, -40 104, -46 114 C -10 120, 26 120, 50 108 C 36 92, 22 66, 8 42Z"/>
        <path d="M-40 112 C -26 104, 20 104, 46 106" stroke="#fff0c8" stroke-width="1.2" fill="none" opacity=".7"/>
      </g>
      <!-- dancer 2: kurta, one arm raised -->
      <g transform="translate(204 96) scale(.82)">
        <circle cx="0" cy="0" r="9"/>
        <path d="M-8 -4 C -6 -14, 6 -14, 8 -4Z"/>
        <path d="M-9 12 L 9 12 L 14 70 L -14 70Z"/>
        <path d="M-8 14 C -16 4, -22 -10, -24 -26 L -20 -27 C -16 -14, -10 -2, -2 8Z"/>
        <path d="M9 14 C 18 22, 26 30, 34 30 L 34 34 C 24 36, 16 30, 7 24Z"/>
        <path d="M-12 68 L -18 124 L -10 124 L -2 76Z"/>
        <path d="M12 68 L 22 122 L 14 124 L 2 76Z"/>
      </g>
      <!-- dholki -->
      <g transform="translate(54 186)">
        <path d="M-24 -10 C -28 0, -28 10, -24 18 L 24 18 C 28 10, 28 0, 24 -10Z"/>
        <ellipse cx="-24" cy="4" rx="4" ry="14" fill="#f3e2b2"/>
        <ellipse cx="24" cy="4" rx="4" ry="14" fill="#f3e2b2"/>
        <path d="M-20 -8 L 20 16 M-20 16 L 20 -8" stroke="#6e3159" stroke-width="1.2"/>
      </g>
    </g>
    ${note(258, 120, 1, 10)}${note(280, 160, 0.8, -8)}${note(86, 120, 0.9, -12)}${note(240, 176, 0.7, 4)}
    <g fill="#fff4cf">${[[30, 110], [296, 90], [150, 40], [190, 150], [100, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>`,
  );
}

/* ───────────── EVENT: PHERE ───────────── */
export function phereSVG({ label } = {}) {
  const diyas = Array.from({ length: 7 }, (_, i) => {
    const t = i / 6;
    const x = 60 + 200 * t;
    const y = 196 - Math.sin(t * Math.PI) * 8;
    return `<g transform="translate(${r2(x)} ${r2(y)})"><path d="M-8 0 C -5 6, 5 6, 8 0Z" fill="url(#g-brass)"/><path d="M0 -10 C 4 -5, 3 -1, 0 0 C -3 -1, -4 -5, 0 -10Z" fill="url(#g-flame)"/><circle cy="-4" r="7" fill="url(#g-light)" opacity=".7"/></g>`;
  }).join('');
  const garland = (x, y1, y2) => {
    let s = '';
    for (let y = y1; y <= y2; y += 8) s += marigold(x, y, 4, (y / 8) % 2 ? '#f39c1e' : '#e46c3b', '#fbd864');
    return s + `<circle cx="${x}" cy="${y2 + 7}" r="3.6" fill="#e3a7a7"/>`;
  };
  return svg(
    label || 'Phere illustration: a floral mandap with the sacred fire at its centre and seven lamps for the seven promises',
    `
    <rect width="320" height="220" fill="#fdf1e2"/>
    ${wash([[160, 130, 170, 110, '#f8dcc0'], [160, 150, 60, 50, '#ffd38a', 0.7], [40, 60, 70, 60, '#efd4d0', 0.6], [290, 70, 70, 60, '#dfe6d2', 0.6]])}
    <g filter="url(#wc-edge)">
      <!-- canopy -->
      <path d="M40 58 C 70 12, 250 12, 280 58Z" fill="#f3e2c6" stroke="url(#g-gold)" stroke-width="2"/>
      <path d="M40 58 C 70 30, 250 30, 280 58" stroke="#c98b8f" stroke-width="1.4" fill="none"/>
      <path d="M160 6 l5 12 -5 6 -5 -6Z" fill="url(#g-gold)"/>
      <path d="M34 58 H 286 V 66 H 34Z" fill="url(#g-gold)"/>
      ${toran(40, 280, 66, 18, 15, 2, ['#c98b8f', '#f3dcd4'])}
      <!-- pillars -->
      <g fill="url(#g-gold-v)">
        <rect x="40" y="66" width="10" height="130" rx="2"/><rect x="270" y="66" width="10" height="130" rx="2"/>
        <rect x="36" y="192" width="18" height="8" rx="1"/><rect x="266" y="192" width="18" height="8" rx="1"/>
      </g>
      ${garland(45, 76, 150)}${garland(275, 76, 150)}
      ${leafShape(36, 120, 14, 160)}${leafShape(284, 120, 14, 20)}
      <!-- havan kund + fire -->
      <ellipse cx="160" cy="150" rx="54" ry="40" fill="url(#g-light)"/>
      <path d="M160 92 C 176 110, 182 130, 174 150 C 186 138, 190 126, 186 114 C 196 130, 196 150, 182 164 L 138 164 C 124 150, 124 130, 134 114 C 130 126, 134 138, 146 150 C 138 130, 144 110, 160 92Z" fill="url(#g-flame)"/>
      <path d="M160 118 C 168 130, 170 142, 164 156 L 156 156 C 150 142, 152 130, 160 118Z" fill="#fff2b8" opacity=".9"/>
      <path d="M128 162 H 192 L 186 178 H 134Z" fill="url(#g-brass)"/>
      <path d="M120 176 H 200 L 196 186 H 124Z" fill="#a8792a"/>
      <path d="M134 168 h52" stroke="#f3dd9a" stroke-width="1"/>
      ${diyas}
      ${marigold(100, 182, 5)}${marigold(220, 182, 5, '#f6b51e')}
    </g>
    <g fill="#ffcf6e" opacity=".8">${[[150, 80], [172, 70], [160, 60], [140, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>`,
  );
}

/* ───────────── EVENT: WEDDING CEREMONY ───────────── */
export function weddingSVG() {
  const bell = (x, len) => `
    <g transform="translate(${x} 0)">
      <path d="M0 0 V ${len}" stroke="url(#g-gold)" stroke-width="1.6" stroke-dasharray="3 1.5"/>
      <g transform="translate(0 ${len})">
        <path d="M-3 0 h6 v4 h-6Z" fill="url(#g-brass)"/>
        <path d="M0 3 C 10 3, 12 14, 13 24 L -13 24 C -12 14, -10 3, 0 3Z" fill="url(#g-brass)"/>
        <path d="M-15 24 h30 v3 h-30Z" fill="#a8792a"/>
        <circle cy="30" r="3" fill="#8a6420"/>
        <path d="M-6 10 C -4 8, 4 8, 6 10" stroke="#f3dd9a" stroke-width="1" fill="none"/>
      </g>
    </g>`;
  const akshata = Array.from({ length: 26 }, (_, i) => {
    const x = (i * 53) % 300 + 10;
    const y = (i * 37) % 70 + 20;
    return `<ellipse cx="${x}" cy="${y}" rx="1.6" ry=".8" fill="${i % 3 ? '#fff8e6' : '#f3cf6a'}" transform="rotate(${(i * 47) % 180} ${x} ${y})"/>`;
  }).join('');
  return svg(
    'Wedding ceremony illustration: an antarpat cloth held between the bride and groom, temple bells and showers of akshata in ivory and gold',
    `
    <rect width="320" height="220" fill="#fbf5e8"/>
    ${wash([[160, 120, 170, 120, '#f4e6c8'], [70, 150, 70, 60, '#efd9cf', 0.6], [260, 150, 70, 60, '#e3e8d6', 0.6]])}
    <g filter="url(#wc-edge)">
      ${toran(-6, 326, 4, 14, 19, 1, ['#f6b51e', '#fbd864'])}
      ${bell(28, 42)}${bell(292, 42)}${bell(60, 22)}${bell(260, 22)}
      <!-- groom (left) pheta peeking above the antarpat -->
      <g transform="translate(116 70)">
        <path d="M-26 34 C -30 10, -16 -6, 0 -6 C 18 -6, 30 8, 26 34Z" fill="url(#g-pheta)"/>
        <path d="M-24 20 C -10 10, 12 8, 25 18" stroke="#f2c98e" stroke-width="1.6" fill="none"/>
        <path d="M14 -2 C 14 -14, 20 -22, 28 -24 C 26 -14, 24 -8, 20 0Z" fill="url(#g-pheta)" stroke="url(#g-gold)" stroke-width="1"/>
        <path d="M-26 34 C -10 28, 10 28, 26 34" stroke="url(#g-gold)" stroke-width="2.6" fill="none"/>
      </g>
      <!-- bride (right) hair, gajra and mundavalya peeking -->
      <g transform="translate(204 78)">
        <path d="M-22 30 C -24 6, -12 -4, 0 -4 C 14 -4, 24 6, 22 30Z" fill="url(#g-hair)"/>
        <ellipse cx="18" cy="8" rx="11" ry="11" fill="url(#g-hair)"/>
        ${Array.from({ length: 7 }, (_, i) => `<circle cx="${r2(10 + Math.cos(-1.2 + i * 0.45) * 13)}" cy="${r2(8 + Math.sin(-1.2 + i * 0.45) * 13)}" r="2.6" fill="#fffdf6"/>`).join('')}
        ${Array.from({ length: 9 }, (_, i) => `<circle cx="${-18 + i * 4.5}" cy="${r2(24 - Math.sin((i / 8) * Math.PI) * 3)}" r="1.6" fill="#fffdf6"/>`).join('')}
      </g>
      <!-- antarpat -->
      <path d="M46 102 C 110 96, 210 96, 274 102 L 276 196 C 210 192, 110 192, 44 196Z" fill="#fffaf0" stroke="url(#g-gold)" stroke-width="2"/>
      <path d="M56 112 C 116 106, 204 106, 264 112 L 266 186 C 204 182, 116 182, 54 186Z" fill="none" stroke="url(#g-gold)" stroke-width="1.2" stroke-dasharray="4 2"/>
      <path d="M50 110 C 112 104, 208 104, 270 110" stroke="#c98b8f" stroke-width="3" fill="none" opacity=".75"/>
      <path d="M48 188 C 112 184, 208 184, 272 188" stroke="#c98b8f" stroke-width="3" fill="none" opacity=".75"/>
      <!-- central kalash & lotus motif -->
      <g transform="translate(160 148)">
        <path d="M-14 14 C -22 4, -18 -10, -6 -14 L 6 -14 C 18 -10, 22 4, 14 14 C 8 20, -8 20, -14 14Z" fill="none" stroke="#b0262f" stroke-width="2"/>
        <path d="M-8 -14 h16" stroke="#b0262f" stroke-width="2"/>
        <path d="M0 -16 C -8 -26, -18 -26, -22 -22 C -16 -18, -8 -16, 0 -16 C 8 -16, 16 -18, 22 -22 C 18 -26, 8 -26, 0 -16Z" fill="#c9a45c" opacity=".8"/>
        <circle cy="-22" r="5" fill="none" stroke="#b0262f" stroke-width="1.6"/>
        <circle cy="2" r="3" fill="#b0262f"/>
      </g>
      ${[[-40, 0], [40, 0]].map(([dx]) => `<g transform="translate(${160 + dx} 148)">${marigold(0, 0, 6, '#c98b8f', '#f3dcd4')}</g>`).join('')}
      <!-- fringe -->
      <g stroke="url(#g-gold)" stroke-width="1">${Array.from({ length: 24 }, (_, i) => { const x = 50 + i * 9.6; return `<path d="M${r2(x)} ${r2(194 + Math.sin((i / 23) * Math.PI) * -3)} v8"/>`; }).join('')}</g>
    </g>
    ${akshata}`,
  );
}

/* ───────────── GALLERY VIGNETTES ───────────── */
const sky = (a, b) => `<rect width="320" height="220" fill="${a}"/>${wash([[160, 80, 200, 90, b], [60, 160, 120, 60, '#f3dcd4', 0.5], [280, 170, 100, 60, '#dfe6d2', 0.6]])}`;

export function puneSVG() {
  // A fortress gateway in the Peshwa style — a nod to Pune.
  return svg(
    'Watercolour of a grand Maratha fortress gateway, inspired by Pune',
    `${sky('#fbf1e2', '#f7dcc1')}
    <g filter="url(#wc-edge)">
      <path d="M0 190 H 320 V 220 H 0Z" fill="#d9c4a0"/>
      <path d="M20 190 V 110 H 300 V 190Z" fill="#c58f6a"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${24 + i * 20} 110 v-8 h12 v8" fill="#c58f6a"/>`).join('')}
      <path d="M90 190 V 82 C 90 70, 102 62, 112 62 H 208 C 218 62, 230 70, 230 82 V 190Z" fill="#b97c58"/>
      ${[100, 220].map((x) => `<path d="M${x - 14} 190 V 74 C ${x - 14} 64, ${x + 14} 64, ${x + 14} 74 V 190Z" fill="#a86b4b"/><path d="M${x - 16} 74 h32 v-5 h-32Z" fill="#8f5a3e"/>`).join('')}
      <path d="M130 190 V 120 C 130 96, 190 96, 190 120 V 190Z" fill="#6b4130"/>
      <path d="M136 190 V 122 C 136 104, 184 104, 184 122 V 190Z" fill="#8a5a3c"/>
      <g stroke="#c9a45c" stroke-width="1.2">${[146, 160, 174].map((x) => `<path d="M${x} 116 V 190"/>`).join('')}</g>
      <g fill="#d9bf86">${[124, 196].map((x) => `<circle cx="${x}" cy="150" r="2"/>`).join('')}</g>
      <path d="M160 62 V 30" stroke="#6b4130" stroke-width="1.5"/>
      <path d="M160 30 L 184 38 L 160 46Z" fill="#e9893e"/>
      ${toran(90, 230, 84, 10, 11, 0)}
    </g>`,
  );
}

export function mumbaiSVG() {
  // A seaside triumphal arch with waves — a nod to Mumbai.
  return svg(
    'Watercolour of a grand seaside arch at sunset with boats on the water, inspired by Mumbai',
    `${sky('#fbefe6', '#f3c9b8')}
    <circle cx="250" cy="96" r="30" fill="#f7c58a" opacity=".8"/>
    <g filter="url(#wc-edge)">
      <path d="M0 160 H 320 V 220 H 0Z" fill="#9fb8bf"/>
      ${[170, 182, 196].map((y, i) => `<path d="M0 ${y} C 40 ${y - 4}, 80 ${y + 4}, 120 ${y} S 200 ${y - 4}, 240 ${y} S 300 ${y + 4}, 320 ${y}" stroke="#e8f1f0" stroke-width="${1.6 - i * 0.3}" fill="none" opacity=".8"/>`).join('')}
      <path d="M70 160 V 70 H 210 V 160Z" fill="#e2c9a2"/>
      <path d="M118 160 V 104 C 118 82, 162 82, 162 104 V 160Z" fill="#b99a74"/>
      ${[86, 194].map((x) => `<path d="M${x - 8} 160 V 116 C ${x - 8} 106, ${x + 8} 106, ${x + 8} 116 V 160Z" fill="#c9ab84"/>`).join('')}
      <path d="M66 70 H 214 V 60 H 66Z" fill="#d1b48a"/>
      ${[78, 110, 140, 170, 202].map((x) => `<path d="M${x - 8} 60 V 46 C ${x - 8} 38, ${x + 8} 38, ${x + 8} 46 V 60Z" fill="#d8bd93"/><circle cx="${x}" cy="38" r="3" fill="#d8bd93"/>`).join('')}
      <g fill="#a98a65">${[82, 138, 194].map((x) => `<rect x="${x - 3}" y="78" width="6" height="10" rx="3"/>`).join('')}</g>
      <path d="M232 182 l 30 0 l -6 8 h -20Z" fill="#7a5a3c"/><path d="M247 182 V 156 L 266 178Z" fill="#fffaf0"/>
      <path d="M40 190 l 22 0 l -4 6 h -14Z" fill="#7a5a3c"/><path d="M51 190 V 172 L 64 188Z" fill="#f3dcd4"/>
    </g>
    <g stroke="#7a5a3c" stroke-width="1" fill="none" opacity=".6"><path d="M200 40 q4 -4 8 0 q4 -4 8 0"/><path d="M224 52 q3 -3 6 0 q3 -3 6 0"/></g>`,
  );
}

export function sambhajinagarSVG() {
  // A white-marble domed monument with minarets — a nod to Sambhaji Nagar.
  const minaret = (x, h) => `<g><rect x="${x - 5}" y="${190 - h}" width="10" height="${h}" fill="#f6efe2" stroke="#b9a382" stroke-width=".9"/><path d="M${x - 8} ${190 - h} h16 v-4 h-16Z" fill="#e8dcc4"/><path d="M${x - 6} ${186 - h} C ${x - 6} ${176 - h}, ${x + 6} ${176 - h}, ${x + 6} ${186 - h}Z" fill="#f6efe2" stroke="#b9a382" stroke-width=".9"/><path d="M${x} ${176 - h} v-6" stroke="url(#g-gold)" stroke-width="1.4"/></g>`;
  return svg(
    'Watercolour of a white marble domed monument with four minarets beside a reflecting pool, celebrating Sambhaji Nagar',
    `${sky('#f4e4d4', '#e7c9b8')}
    <g filter="url(#wc-edge)">
      <path d="M0 190 H 320 V 220 H 0Z" fill="#cfdcc0"/>
      <path d="M130 190 H 190 L 200 220 H 120Z" fill="#b7cfd3"/>
      <path d="M90 190 V 150 H 230 V 190Z" fill="#f6efe2" stroke="#b9a382" stroke-width="1"/>
      <path d="M140 190 V 160 C 140 148, 180 148, 180 160 V 190Z" fill="#e2d4bb"/>
      ${[108, 212].map((x) => `<path d="M${x - 8} 186 V 166 C ${x - 8} 158, ${x + 8} 158, ${x + 8} 166 V 186Z" fill="#e8dcc4"/>`).join('')}
      <path d="M126 150 V 118 H 194 V 150Z" fill="#f6efe2" stroke="#b9a382" stroke-width="1"/>
      <path d="M124 120 C 118 70, 140 54, 160 44 C 180 54, 202 70, 196 120Z" fill="#fbf7ef" stroke="#b9a382" stroke-width="1.2"/>
      <path d="M134 112 C 132 80, 146 64, 160 56" stroke="#e8dcc4" stroke-width="2" fill="none"/>
      <path d="M160 44 V 26" stroke="url(#g-gold)" stroke-width="2"/><circle cx="160" cy="34" r="3" fill="url(#g-gold)"/>
      ${minaret(76, 92)}${minaret(244, 92)}${minaret(100, 70)}${minaret(220, 70)}
      <g opacity=".35" transform="translate(0 380) scale(1 -1)"><path d="M140 190 C 136 160, 150 152, 160 146 C 170 152, 184 160, 180 190Z" fill="#fbf7ef"/></g>
    </g>`,
  );
}

export function mandapSVG() {
  return phereSVG({ label: 'Watercolour of a floral wedding mandap with the sacred fire and seven lamps' });
}

export const eventArt = { haldi: haldiSVG, sangeet: sangeetSVG, phere: phereSVG, wedding: weddingSVG };
export const sceneArt = { pune: puneSVG, mumbai: mumbaiSVG, sambhajinagar: sambhajinagarSVG, mandap: mandapSVG };

export function preview() {
  return [haldiSVG, sangeetSVG, phereSVG, weddingSVG, puneSVG, mumbaiSVG, sambhajinagarSVG].map((f) => f()).join('');
}
