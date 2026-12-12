// Watercolour dissolve: builds a vertical sprite of mask frames in which
// soft, blotchy "wet paint" holes open from the centre and spread across the
// screen. CSS steps through the frames with mask-position.

function valueNoise(w, h, cell, rand) {
  const gw = Math.ceil(w / cell) + 2, gh = Math.ceil(h / cell) + 2;
  const g = new Float32Array(gw * gh).map(() => rand());
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const gy = y / cell, y0 = Math.floor(gy), fy = gy - y0, sy = fy * fy * (3 - 2 * fy);
    for (let x = 0; x < w; x++) {
      const gx = x / cell, x0 = Math.floor(gx), fx = gx - x0, sx = fx * fx * (3 - 2 * fx);
      const a = g[y0 * gw + x0], b = g[y0 * gw + x0 + 1], c = g[(y0 + 1) * gw + x0], d = g[(y0 + 1) * gw + x0 + 1];
      out[y * w + x] = (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
    }
  }
  return out;
}

export function buildWatercolorMask({ frames = 28, w = 160, h = 284, cx = 0.5, cy = 0.55, seed = 7 } = {}) {
  let s = seed >>> 0;
  const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  // fractal noise: large blooms + medium lobes + fine granulation
  const n1 = valueNoise(w, h, 46, rand), n2 = valueNoise(w, h, 18, rand), n3 = valueNoise(w, h, 5, rand);
  const field = new Float32Array(w * h);
  const maxD = Math.hypot(Math.max(cx, 1 - cx), Math.max(cy, 1 - cy) * (h / w));
  let lo = Infinity, hi = -Infinity;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const d = Math.hypot(x / w - cx, ((y / h - cy) * h) / w) / maxD;
      const v = 0.5 * d + 0.3 * n1[i] + 0.15 * n2[i] + 0.05 * n3[i];
      field[i] = v;
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
  }
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h * frames;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const img = ctx.createImageData(w, h * frames);
  const edge = 0.075; // wide, soft wet edge: frame-to-frame changes blend
  for (let f = 0; f < frames; f++) {
    // gentle start and finish, steady spread in between
    const k = f / (frames - 1);
    const t = lo - edge + (hi - lo + 2 * edge) * (k * k * (3 - 2 * k) * 0.6 + k * 0.4);
    const base = f * w * h * 4;
    for (let i = 0; i < w * h; i++) {
      const e = (field[i] - (t - edge)) / (2 * edge);
      const a = e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e);
      img.data[base + i * 4 + 3] = f === frames - 1 ? 0 : Math.round(a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b ? URL.createObjectURL(b) : null), 'image/png'));
}
