// Opening illustration: the groom's hand (palm up, rudraksha bracelet) and the
// bride's hand (palm down, haath-phool, gold and red bangles) meeting.
// Fingers are built from curved centre-lines so they taper, bend and carry
// soft shading, knuckle creases and nails, instead of flat geometric shapes.
// Each hand is its own <g> so CSS can slide them in separately.

const f1 = (n) => Math.round(n * 10) / 10;

/* ── geometry helpers ── */
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];

function quad(B, C, T) {
  const at = (t) => {
    const u = 1 - t;
    return [u * u * B[0] + 2 * u * t * C[0] + t * t * T[0], u * u * B[1] + 2 * u * t * C[1] + t * t * T[1]];
  };
  const tan = (t) => {
    const d = [2 * (1 - t) * (C[0] - B[0]) + 2 * t * (T[0] - C[0]), 2 * (1 - t) * (C[1] - B[1]) + 2 * t * (T[1] - C[1])];
    const l = Math.hypot(d[0], d[1]) || 1;
    return [d[0] / l, d[1] / l];
  };
  return { at, tan, nrm: (t) => { const d = tan(t); return [-d[1], d[0]]; } };
}

/** Closed Catmull-Rom spline through points → smooth cubic path. */
function smooth(pts) {
  const n = pts.length;
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + 'Z';
}

/** Open Catmull-Rom spline. */
function smoothOpen(pts) {
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d;
}

/** Open polyline along the centre-line, shifted sideways by k(t)*width. */
function offsetLine(q, w, k, t0 = 0.05, t1 = 0.95) {
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const t = t0 + ((t1 - t0) * i) / 10;
    pts.push(add(q.at(t), mul(q.nrm(t), k * w(t))));
  }
  return 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(' L');
}

/** Outline of a tapered tube along q from t0 to 1 with a rounded tip. */
function tube(q, w, t0 = 0, tipStretch = 1.1, scale = 1) {
  const left = [], right = [];
  for (let i = 0; i <= 9; i++) {
    const t = t0 + ((1 - t0) * i) / 9;
    const c = q.at(t), n = q.nrm(t), hw = (w(t) * scale) / 2;
    left.push(add(c, mul(n, hw)));
    right.unshift(add(c, mul(n, -hw)));
  }
  const T = q.at(1), d = q.tan(1), n = q.nrm(1), r = (w(1) * scale) / 2;
  const cap = [];
  for (let i = 1; i < 6; i++) {
    const a = (i / 6) * Math.PI;
    cap.push(add(T, add(mul(n, r * Math.cos(a)), mul(d, r * Math.sin(a) * tipStretch))));
  }
  return [...left, ...cap, ...right];
}

let uid = 0;

/**
 * One finger. B base, T tip, wb/wt widths, bend = sideways pull of the curve.
 * pal = palette, nail = { color, shine } or null, light = which side is lit (1 / -1).
 */
function finger({ B, T, wb, wt, bend = 0, pal, nail, light = -1, creases = true, nailScale = 0.62 }) {
  const mid = mul(add(B, T), 0.5);
  const dx = T[0] - B[0], dy = T[1] - B[1], L = Math.hypot(dx, dy);
  const C = add(mid, mul([-dy / L, dx / L], bend));
  const q = quad(B, C, T);
  const w = (t) =>
    wb + (wt - wb) * t + wb * 0.05 * Math.exp(-(((t - 0.38) / 0.08) ** 2)) + wb * 0.04 * Math.exp(-(((t - 0.7) / 0.07) ** 2));
  const outline = smooth(tube(q, w));
  const id = `hd-f${++uid}`;
  let s = `<clipPath id="${id}"><path d="${outline}"/></clipPath>`;
  s += `<path d="${outline}" fill="${pal.base}"/>`;
  s += `<g clip-path="url(#${id})">
    <path d="${offsetLine(q, w, -light * 0.55, 0, 1)}" stroke="${pal.shade}" stroke-width="${f1(wb * 0.55)}" fill="none" opacity=".75" filter="url(#hd-blur)"/>
    <path d="${offsetLine(q, w, light * 0.2, 0.08, 0.86)}" stroke="${pal.light}" stroke-width="${f1(wb * 0.2)}" fill="none" opacity=".85" stroke-linecap="round" filter="url(#hd-blur-s)"/>
  </g>`;
  if (creases) {
    for (const t of [0.42, 0.72]) {
      const c = q.at(t), n = q.nrm(t), d = q.tan(t), hw = w(t) * 0.3;
      const a = add(c, mul(n, hw)), b = add(c, mul(n, -hw)), k = add(c, mul(d, -4));
      s += `<path d="M${f1(a[0])} ${f1(a[1])} Q${f1(k[0])} ${f1(k[1])} ${f1(b[0])} ${f1(b[1])}" stroke="${pal.line}" stroke-width="1.3" fill="none" opacity=".4" stroke-linecap="round"/>`;
    }
  }
  if (nail) {
    const T = q.at(1), d = q.tan(1), wt0 = w(1);
    const c = add(T, mul(d, -wt0 * 0.22));
    const ang = (Math.atan2(d[1], d[0]) * 180) / Math.PI;
    const rx = wt0 * 0.4 * nailScale / 0.62, ry = wt0 * 0.3 * nailScale / 0.62;
    s += `<g transform="translate(${f1(c[0])} ${f1(c[1])}) rotate(${f1(ang)})">
      <path d="M${f1(-rx)} ${f1(-ry)} L ${f1(rx * 0.35)} ${f1(-ry)} C ${f1(rx * 1.05)} ${f1(-ry)}, ${f1(rx * 1.05)} ${f1(ry)}, ${f1(rx * 0.35)} ${f1(ry)} L ${f1(-rx)} ${f1(ry)} C ${f1(-rx * 1.15)} ${f1(ry * 0.5)}, ${f1(-rx * 1.15)} ${f1(-ry * 0.5)}, ${f1(-rx)} ${f1(-ry)}Z" fill="${nail.color}" stroke="${nail.edge}" stroke-width=".9"/>
      <path d="M${f1(-rx * 0.6)} ${f1(-light * ry * 0.45)} L ${f1(rx * 0.45)} ${f1(-light * ry * 0.45)}" stroke="${nail.shine}" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>
      <path d="M${f1(-rx * 1.02)} ${f1(-ry * 0.8)} C ${f1(-rx * 1.12)} 0, ${f1(-rx * 1.12)} 0, ${f1(-rx * 1.02)} ${f1(ry * 0.8)}" stroke="${nail.color}" stroke-width="2.4" fill="none" opacity=".35"/>
    </g>`;
  }
  const pts = tube(q, w);
  s += `<path d="${smoothOpen(pts.slice(1, -1))}" fill="none" stroke="${pal.line}" stroke-width="1.3" stroke-opacity=".55" stroke-linejoin="round"/>`;
  return s;
}

/** A shaded body shape (palm, back of hand, arm). */
function body(id, d, pal, shades = '', contour = d) {
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="${pal.base}"/>
    <g clip-path="url(#${id})">${shades}</g>
    <path d="${contour}" fill="none" stroke="${pal.line}" stroke-width="1.4" stroke-opacity=".6"/>`;
}

/* ── palettes ── */
const PAL = {
  blue: { base: '#6a8fe6', light: '#b7cdf8', shade: '#3a5cb8', line: '#2b4593', nail: { color: '#cdb3ea', edge: '#8f74b8', shine: '#f1e8fb' } },
  natural: { base: '#d99b74', light: '#f3c9aa', shade: '#a9673f', line: '#8a5230', nail: { color: '#f0c7b8', edge: '#b9826d', shine: '#fff3ec' } },
  her: { base: '#f0a47d', light: '#fbd2b6', shade: '#c8714a', line: '#a85a37', nail: { color: '#d7202d', edge: '#9c1420', shine: '#ff8a8a' } },
};

/* ── his hand: palm up, coming down from the top left ── */
function hisHand(skin) {
  const p = PAL[skin] || PAL.blue;
  // forearm + palm, seen from the thumb side, ending where the fingers begin
  const top = 'M-760 -330 L 160 36 C 214 60, 262 98, 304 140 C 334 172, 360 204, 384 232';
  const knuckles = 'C 396 262, 392 300, 372 330 C 352 356, 322 376, 290 386';
  const bottom = 'C 240 380, 186 344, 138 292 C 104 254, 80 222, 64 196 L -760 -60 Z';
  const palm = `${top} ${knuckles} ${bottom}`;
  const contour = `${top} M290 386 ${bottom.replace(' Z', '')}`;
  const shades = `
    <path d="M-760 -110 L 80 200 C 150 300, 220 360, 300 392" stroke="${p.shade}" stroke-width="96" fill="none" opacity=".55" filter="url(#hd-blur-l)"/>
    <path d="M-760 -300 L 156 56 C 220 90, 280 140, 330 192" stroke="${p.light}" stroke-width="30" fill="none" opacity=".7" filter="url(#hd-blur)"/>
    <ellipse cx="300" cy="300" rx="70" ry="40" transform="rotate(34 300 300)" fill="${p.light}" opacity=".35" filter="url(#hd-blur-l)"/>
    <path d="M384 236 C 396 270, 388 312, 362 340 C 340 362, 312 378, 286 386" stroke="${p.shade}" stroke-width="16" fill="none" opacity=".45" filter="url(#hd-blur)"/>`;
  const fingers = [
    // pinky, ring, middle, index (drawn back to front); bases tuck under the palm edge
    { B: [300, 358], T: [540, 404], wb: 40, wt: 30, bend: 18 },
    { B: [336, 336], T: [612, 366], wb: 46, wt: 34, bend: 20 },
    { B: [352, 304], T: [656, 316], wb: 50, wt: 37, bend: 18 },
    { B: [364, 258], T: [630, 262], wb: 48, wt: 35, bend: 14 },
  ];
  const palmLines = `<g stroke="${p.line}" stroke-width="1.4" fill="none" opacity=".3" stroke-linecap="round">
    <path d="M250 214 C 288 262, 322 300, 354 312"/><path d="M226 262 C 262 310, 300 340, 336 352"/></g>`;
  // the thumb rises from the near side of the palm and curls down over it
  const thumb = finger({ B: [214, 132], T: [352, 286], wb: 70, wt: 42, bend: -30, pal: p, nail: p.nail, light: 1, nailScale: 0.68 });

  return `<g class="hand hand-him">
    ${fingers.map((f) => finger({ ...f, pal: p, nail: p.nail, light: -1 })).join('')}
    ${body('hd-him-palm', palm, p, shades, contour)}
    ${palmLines}
    ${thumb}
    <path d="M226 116 C 250 150, 262 180, 268 206" stroke="${p.shade}" stroke-width="10" opacity=".35" fill="none" filter="url(#hd-blur)"/>
    ${rudraksha([118, 112], [0.93, 0.37], 160)}
  </g>`;
}

function rudraksha(center, dir, width) {
  const nrm = [-dir[1], dir[0]];
  let s = '';
  for (const off of [-16, 14]) {
    const c = add(center, mul(dir, off));
    const count = Math.round(width / 17);
    for (let i = 0; i <= count; i++) {
      const k = -width / 2 + (width * i) / count;
      const [x, y] = add(c, mul(nrm, k));
      const edge = Math.abs(k) / (width / 2); // beads at the edges turn away
      const rx = 11 * (1 - edge * 0.35);
      s += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1((Math.atan2(dir[1], dir[0]) * 180) / Math.PI)})">
        <ellipse rx="${f1(rx)}" ry="11" fill="url(#hd-rud)" stroke="#3d1f0e" stroke-width=".9"/>
        <path d="M${f1(-rx * 0.6)} -4 q ${f1(rx * 0.6)} -3 ${f1(rx * 1.2)} 0 M${f1(-rx * 0.7)} 2 q ${f1(rx * 0.7)} -3 ${f1(rx * 1.4)} 0" stroke="#4a240f" stroke-width="1" fill="none" opacity=".7"/>
        <circle cx="${f1(-rx * 0.3)}" cy="-4" r="2.4" fill="#e0a070" opacity=".55"/></g>`;
    }
  }
  return `<g class="mala">${s}</g>`;
}

/* ── her hand: palm down, coming in from the right ── */
function herHand() {
  const p = PAL.her;
  const bTop = 'M1800 348 L 900 294 C 850 280, 800 248, 762 220 C 754 214, 746 212, 738 214';
  const bKnuckles = 'C 728 232, 732 246, 726 254 C 720 266, 726 278, 722 288 C 716 300, 722 312, 718 322 C 712 334, 716 346, 716 354';
  const bBottom = 'C 750 384, 792 420, 834 446 C 864 462, 886 466, 904 464 L 1800 512 Z';
  const back = `${bTop} ${bKnuckles} ${bBottom}`;
  const backContour = `${bTop} M716 354 ${bBottom.replace(' Z', '')}`;
  const shades = `
    <path d="M1800 500 L 900 450 C 840 424, 770 390, 712 344" stroke="${p.shade}" stroke-width="70" fill="none" opacity=".55" filter="url(#hd-blur-l)"/>
    <path d="M1800 362 L 900 312 C 850 300, 800 270, 740 236" stroke="${p.light}" stroke-width="30" fill="none" opacity=".75" filter="url(#hd-blur)"/>
    <g stroke="${p.shade}" stroke-width="8" opacity=".25" fill="none" filter="url(#hd-blur-s)" stroke-linecap="round">
      <path d="M860 318 L 740 244"/><path d="M860 340 L 734 282"/><path d="M858 364 L 728 318"/><path d="M852 388 L 722 344"/></g>`;
  const fingers = [
    // pinky, ring, middle, index
    { B: [764, 336], T: [552, 330], wb: 38, wt: 28, bend: 8 },
    { B: [768, 304], T: [494, 296], wb: 42, wt: 31, bend: 10 },
    { B: [770, 272], T: [470, 262], wb: 44, wt: 32, bend: 10 },
    { B: [770, 242], T: [526, 232], wb: 40, wt: 30, bend: 9 },
  ];
  const thumb = finger({ B: [836, 432], T: [602, 404], wb: 54, wt: 36, bend: -12, pal: p, nail: p.nail, light: 1 });

  // haath-phool: a ring on the middle finger, a chain of pink stones to the wrist
  const stones = [[640, 263], [706, 284], [768, 308], [828, 334]]
    .map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(18)">
        <ellipse rx="${i ? 17 : 13}" ry="${i ? 10 : 9}" fill="#d4a43a" stroke="#8a6414" stroke-width="1"/>
        ${Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; return `<circle cx="${f1(Math.cos(a) * (i ? 16 : 12))}" cy="${f1(Math.sin(a) * (i ? 9.5 : 8.5))}" r="2" fill="#f0cc6a" stroke="#8a6414" stroke-width=".5"/>`; }).join('')}
        <ellipse rx="${i ? 12 : 9}" ry="${i ? 6.5 : 5.5}" fill="url(#hd-gem)"/>
        <ellipse cx="-3" cy="-2" rx="3.5" ry="1.8" fill="#fff" opacity=".7"/></g>`)
    .join('');
  const chain = `<path d="M652 266 L 690 279 M722 289 L 752 302 M784 315 L 812 327 M844 340 L 880 352" stroke="#c89a2e" stroke-width="3" stroke-dasharray="3 2"/>`;
  const ring = `<path d="M628 246 C 634 258, 636 270, 630 282" stroke="#c89a2e" stroke-width="7" fill="none" stroke-linecap="round"/>`;

  // bangles: gold beaded first, then red glass with gold edges
  const bangle = (x, kind) => {
    const top = 300 + (x - 900) * 0.06, bot = 456 + (x - 900) * 0.06;
    if (kind === 'gold') {
      const beads = Array.from({ length: 12 }, (_, k) => `<circle cx="${x}" cy="${f1(top + 4 + ((bot - top - 8) * k) / 11)}" r="7.5" fill="url(#hd-goldbead)" stroke="#8a6414" stroke-width=".7"/>`).join('');
      return `<path d="M${x - 7} ${f1(top - 6)} C ${x - 14} ${f1((top + bot) / 2)}, ${x - 14} ${f1((top + bot) / 2)}, ${x - 7} ${f1(bot + 6)} L ${x + 7} ${f1(bot + 6)} C ${x} ${f1((top + bot) / 2)}, ${x} ${f1((top + bot) / 2)}, ${x + 7} ${f1(top - 6)}Z" fill="#b8862c"/>${beads}`;
    }
    return `<rect x="${x - 8}" y="${f1(top - 8)}" width="16" height="${f1(bot - top + 16)}" rx="8" fill="url(#hd-redbangle)"/>
      <path d="M${x - 8} ${f1(top - 2)} V ${f1(bot + 2)} M${x + 8} ${f1(top - 2)} V ${f1(bot + 2)}" stroke="#e8b84a" stroke-width="2"/>
      <path d="M${x - 2} ${f1(top + 6)} V ${f1(bot - 30)}" stroke="#ff9a9a" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>`;
  };
  const bangles = [904, 920, 936].map((x) => bangle(x, 'gold')).join('') + [956, 974, 992].map((x) => bangle(x, 'red')).join('');

  return `<g class="hand hand-her">
    ${fingers.map((f) => finger({ ...f, pal: p, nail: p.nail, light: 1 })).join('')}
    ${thumb}
    ${body('hd-her-back', back, p, shades, backContour)}
    <g stroke="${p.line}" stroke-width="1.2" fill="none" opacity=".35" stroke-linecap="round">
      <path d="M736 236 c 8 6, 8 14, 2 20 M732 272 c 8 6, 8 14, 2 20 M728 306 c 8 6, 8 12, 2 18"/></g>
    ${ring}${chain}${stones}
    <g class="bangles">${bangles}</g>
  </g>`;
}

export function handsSVG({ groomSkin = 'blue' } = {}) {
  uid = 0;
  return /* svg */ `
<svg class="hands-art" viewBox="0 0 1000 560" role="img" aria-label="Illustration of the groom's hand with a rudraksha bracelet and the bride's hand with bangles and a hand chain, reaching for each other">
  <defs>
    <filter id="hd-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="hd-blur-s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="hd-blur-l" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="hd-drop" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#1d3a6e" flood-opacity=".22"/></filter>
    <radialGradient id="hd-rud" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#b8693a"/><stop offset=".55" stop-color="#7d3a1a"/><stop offset="1" stop-color="#4a210c"/></radialGradient>
    <radialGradient id="hd-gem" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffd6e4"/><stop offset=".6" stop-color="#ec8fb0"/><stop offset="1" stop-color="#c25a84"/></radialGradient>
    <radialGradient id="hd-goldbead" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#e2b246"/><stop offset="1" stop-color="#9a6d16"/></radialGradient>
    <linearGradient id="hd-redbangle" x1="0" x2="1"><stop offset="0" stop-color="#8e0f1c"/><stop offset=".45" stop-color="#e0303c"/><stop offset="1" stop-color="#8e0f1c"/></linearGradient>
  </defs>
  <g filter="url(#hd-drop)">
    ${hisHand(groomSkin)}
    ${herHand()}
  </g>
</svg>`;
}
