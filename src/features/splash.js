// Tap splash: watercolour paint bursts out from where the guest tapped.
// A big soft blot blooms first, smaller blots open around it and drops fly
// outwards leaving tapered trails, all in the invitation's colours.
// Drawn on a full-screen canvas blended with "multiply", so it looks like
// wet pigment on the page. The whole splash lasts about 2.2 s, then fades.

const COLOURS = ['#e9a3b7', '#f1b46a', '#d9b25c', '#9fc4e8', '#c9a7de', '#f3c7a1'];
const DUR = 2200;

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
  g.addColorStop(0, hexA(b.c, 0.28 * alpha));
  g.addColorStop(0.75, hexA(b.c, 0.45 * alpha));
  g.addColorStop(1, hexA(b.c, 0.7 * alpha));
  ctx.fillStyle = g;
  ctx.fill();
  // a soft wet rim instead of a hard outline
  ctx.lineWidth = Math.max(2, r * 0.06);
  ctx.strokeStyle = hexA(b.c, 0.16 * alpha);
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
  const main = COLOURS[Math.floor(rand(0, COLOURS.length))];
  const blots = [{ x, y, R: diag * 0.2, c: main, t0: 0, d: 900, shape: blotShape() }];
  for (let i = 0; i < 7; i++) {
    const a = rand(0, Math.PI * 2), dist = diag * rand(0.12, 0.42);
    blots.push({ x: x + Math.cos(a) * dist, y: y + Math.sin(a) * dist, R: diag * rand(0.05, 0.13), c: COLOURS[i % COLOURS.length], t0: rand(120, 520), d: rand(600, 900), shape: blotShape(40) });
  }
  // splatter: drops thrown outwards, each followed by a few smaller specks
  const drops = Array.from({ length: 26 }, (_, i) => {
    const a = rand(0, Math.PI * 2), dist = diag * rand(0.14, 0.48);
    const size = rand(4, 13);
    const specks = Array.from({ length: 3 }, (_, k) => ({ f: 0.55 + k * 0.14 + rand(-0.04, 0.04), s: size * rand(0.25, 0.5), off: rand(-1, 1) * size * 0.6 }));
    return { a, dist, size, specks, shape: blotShape(18), c: COLOURS[i % COLOURS.length], t0: rand(0, 200), d: rand(450, 750) };
  });

  const start = performance.now();
  const frame = (now) => {
    const t = now - start;
    ctx.clearRect(0, 0, W, H);
    // everything fades together in the last second
    const fade = t < 1200 ? 1 : Math.max(0, 1 - (t - 1200) / 1000);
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
        ctx.fillStyle = hexA(p.c, 0.55 * fade);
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
