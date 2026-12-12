// Tap splash: watercolour paint bursts out from where the guest tapped.
// A big soft blot blooms first, smaller blots open around it and drops fly
// outwards leaving tapered trails, all in the invitation's colours.
// White and sky-blue paint, drawn on a full-screen canvas over everything.
// The whole splash lasts about 2.6 s, then fades.

// white and sky blues, the colours of the cloud background
const COLOURS = ['#ffffff', '#eef6ff', '#d4e7fb', '#b4d4f5', '#93c0ee', '#ffffff'];
const RIM = '#6fa3d8';
const DUR = 2600;

const rand = (a, b) => a + Math.random() * (b - a);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// an irregular blot outline: radius wobbles smoothly around the circle
function blotShape(points = 56) {
  const k = [rand(0, 6), rand(0, 6), rand(0, 6)];
  return Array.from({ length: points }, (_, i) => {
    const a = (i / points) * Math.PI * 2;
    return 1 + 0.12 * Math.sin(3 * a + k[0]) + 0.08 * Math.sin(5 * a + k[1]) + 0.05 * Math.sin(9 * a + k[2]) + rand(-0.025, 0.025);
  });
}

function drawBlot(ctx, b, r, alpha) {
  if (r <= 0.5 || alpha <= 0) return;
  const n = b.shape.length;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r * b.shape[i % n];
    const x = b.x + Math.cos(a) * rr, y = b.y + Math.sin(a) * rr;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath();
  // watercolour: paler middle, pigment pooling at the edge
  const g = ctx.createRadialGradient(b.x, b.y, r * 0.1, b.x, b.y, r * 1.1);
  g.addColorStop(0, hexA(b.c, 0.42 * alpha));
  g.addColorStop(0.7, hexA(b.c, 0.62 * alpha));
  g.addColorStop(1, hexA(b.c, 0.92 * alpha));
  ctx.fillStyle = g;
  ctx.fill();
  // a soft blue wet rim so white paint reads against white clouds
  ctx.lineWidth = Math.max(1.5, r * 0.035);
  ctx.strokeStyle = hexA(RIM, 0.32 * alpha);
  ctx.stroke();
}

function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
}

export function playSplash(x, y) {
  const W = innerWidth, H = innerHeight;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const cv = document.createElement('canvas');
  cv.className = 'tap-splash';
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  if (!ctx) { cv.remove(); return; }
  ctx.scale(dpr, dpr);

  const diag = Math.hypot(W, H);
  const main = '#ffffff';
  const blots = [{ x, y, R: diag * 0.36, c: main, t0: 0, d: 1000, shape: blotShape() }];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + rand(-0.3, 0.3), dist = diag * rand(0.22, 0.5);
    blots.push({ x: x + Math.cos(a) * dist, y: y + Math.sin(a) * dist, R: diag * rand(0.08, 0.18), c: COLOURS[i % COLOURS.length], t0: rand(100, 450), d: rand(650, 950), shape: blotShape(40) });
  }
  // splatter: drops thrown outwards, each followed by a few smaller specks
  const drops = Array.from({ length: 34 }, (_, i) => {
    const a = rand(0, Math.PI * 2), dist = diag * rand(0.25, 0.62);
    const size = rand(6, 18);
    const specks = Array.from({ length: 3 }, (_, k) => ({ f: 0.55 + k * 0.14 + rand(-0.04, 0.04), s: size * rand(0.25, 0.5), off: rand(-1, 1) * size * 0.6 }));
    return { a, dist, size, specks, shape: blotShape(18), c: COLOURS[i % COLOURS.length], t0: rand(0, 200), d: rand(450, 750) };
  });

  const start = performance.now();
  const frame = (now) => {
    const t = now - start;
    ctx.clearRect(0, 0, W, H);
    // everything fades together in the last second
    const fade = t < 1400 ? 1 : Math.max(0, 1 - (t - 1400) / 1200);
    for (const b of blots) {
      const k = Math.min(1, Math.max(0, (t - b.t0) / b.d));
      if (k > 0) drawBlot(ctx, b, b.R * easeOut(k), fade);
    }
    for (const p of drops) {
      const k = Math.min(1, Math.max(0, (t - p.t0) / p.d));
      if (k <= 0) continue;
      const e = easeOut(k);
      const cos = Math.cos(p.a), sin = Math.sin(p.a);
      // smaller specks trail behind the drop along its path
      for (const sp of p.specks) {
        const dd = p.dist * e * sp.f;
        ctx.fillStyle = hexA(p.c, 0.85 * fade);
        ctx.beginPath(); ctx.arc(x + cos * dd - sin * sp.off, y + sin * dd + cos * sp.off, sp.s, 0, Math.PI * 2); ctx.fill();
      }
      // the drop itself: a small irregular blot, slightly stretched along its flight
      drawBlot(ctx, { x: x + cos * p.dist * e, y: y + sin * p.dist * e, c: p.c, shape: p.shape }, p.size * (0.6 + 0.4 * e), fade * 1.3);
    }
    if (t < DUR) requestAnimationFrame(frame);
    else cv.remove();
  };
  requestAnimationFrame(frame);
}
