// The date keepsake: a sealed envelope that opens when tapped, or a pearl scratch card.
export function initScratch({ onReveal } = {}) {
  const card = document.getElementById('scratch-card');
  if (card?.classList.contains('envelope')) return initEnvelope(card, onReveal);
  const canvas = card?.querySelector('canvas');
  if (!card || !canvas) return;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let revealed = false;
  let drawing = false;
  let last = null;
  let moves = 0;
  let dpr = 1;

  function paintFoil() {
    const rect = card.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width;
    const h = rect.height;
    const u = w / 520; // scale unit
    ctx.globalCompositeOperation = 'source-over';
    ctx.setLineDash([]);

    // Royal blue card with gold corner flourishes, a gold lotus and "Scratch Here" in cream.
    const gold = ctx.createLinearGradient(0, 0, w, h);
    gold.addColorStop(0, '#c99a45'); gold.addColorStop(0.3, '#f4dc98'); gold.addColorStop(0.55, '#d4a752'); gold.addColorStop(0.8, '#f1d48a'); gold.addColorStop(1, '#c39236');
    ctx.fillStyle = '#163a73';
    ctx.fillRect(0, 0, w, h);
    // thin cream rule near the edge
    const e = Math.max(8, 14 * u);
    ctx.strokeStyle = 'rgba(246, 228, 180, 0.85)'; ctx.lineWidth = 1;
    ctx.strokeRect(e, e, w - 2 * e, h - 2 * e);
    // inner panel: a soft glow in the middle
    const m = Math.max(16, 30 * u);
    const pw = w - 2 * m, ph = h - 2 * m;
    const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(pw, ph) * 0.62);
    glow.addColorStop(0, '#4a8ad6'); glow.addColorStop(0.55, '#2c66b3'); glow.addColorStop(1, '#1b4589');
    ctx.fillStyle = glow;
    ctx.fillRect(m, m, pw, ph);
    // faint grain
    for (let i = 0; i < (w * h) / 90; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.07})`;
      ctx.fillRect(m + Math.random() * pw, m + Math.random() * ph, 1, 1);
    }

    // one corner flourish, drawn for the top-left corner and mirrored into the others
    const S = Math.min(pw, ph) * 0.44; // flourish size
    const drop = (x, y, len, ang, wid = 0.36) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.bezierCurveTo(len * 0.35, -len * wid, len * 0.8, -len * wid * 0.5, len, 0);
      ctx.bezierCurveTo(len * 0.8, len * wid * 0.5, len * 0.35, len * wid, 0, 0);
      ctx.fill(); ctx.restore();
    };
    const spiral = (cx, cy, R, start, turns, dir) => {
      ctx.beginPath();
      const n = 60;
      for (let i = 0; i <= n; i++) {
        const t = (i / n) * turns * Math.PI * 2;
        const r = R * (1 - (i / n) * 0.82);
        const a = start + dir * t;
        const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.stroke();
    };
    const dots = (pts) => pts.forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); });
    const flourishHalf = () => {
      // edge rule with a finial
      ctx.lineWidth = Math.max(1, 1.4 * u);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(S * 0.92, 0); ctx.stroke();
      drop(S * 0.92, 0, S * 0.1, 0, 0.3); drop(S * 0.84, 0, S * 0.07, -0.9, 0.3);
      // main sweeping curl ending in a spiral
      ctx.lineWidth = Math.max(1.6, 2.6 * u);
      ctx.beginPath(); ctx.moveTo(S * 0.06, S * 0.06);
      ctx.bezierCurveTo(S * 0.3, S * 0.02, S * 0.55, S * 0.12, S * 0.64, S * 0.3);
      ctx.stroke();
      spiral(S * 0.58, S * 0.38, S * 0.1, -0.6, 0.85, 1);
      // a smaller inner curl
      ctx.lineWidth = Math.max(1.2, 1.8 * u);
      ctx.beginPath(); ctx.moveTo(S * 0.12, S * 0.1);
      ctx.bezierCurveTo(S * 0.28, S * 0.14, S * 0.36, S * 0.22, S * 0.36, S * 0.34);
      ctx.stroke();
      spiral(S * 0.31, S * 0.37, S * 0.06, -0.3, 0.9, 1);
      // leaves along the curls
      drop(S * 0.26, S * 0.06, S * 0.13, -0.5); drop(S * 0.42, S * 0.1, S * 0.13, -0.25);
      drop(S * 0.52, S * 0.17, S * 0.11, 0.25); drop(S * 0.7, S * 0.24, S * 0.12, -0.15);
      drop(S * 0.72, S * 0.44, S * 0.1, 0.55); drop(S * 0.2, S * 0.17, S * 0.09, 0.85);
      // pearl dots
      dots([[S * 0.36, S * 0.03, 1.6 * u + 0.6], [S * 0.46, S * 0.04, 1.4 * u + 0.6], [S * 0.55, S * 0.07, 1.3 * u + 0.5], [S * 0.62, S * 0.12, 1.2 * u + 0.5],
            [S * 0.44, S * 0.26, 1.3 * u + 0.5], [S * 0.48, S * 0.32, 1.2 * u + 0.5], [S * 0.5, S * 0.39, 1.1 * u + 0.5]]);
    };
    const corner = (ox, oy, sx, sy) => {
      ctx.save(); ctx.translate(ox, oy); ctx.scale(sx, sy);
      ctx.strokeStyle = gold; ctx.fillStyle = gold; ctx.lineCap = 'round';
      flourishHalf();
      ctx.save(); ctx.transform(0, 1, 1, 0, 0, 0); flourishHalf(); ctx.restore(); // mirrored across the diagonal
      drop(S * 0.03, S * 0.03, S * 0.16, Math.PI / 4, 0.42);
      ctx.restore();
    };
    const ci = m + Math.max(6, 10 * u);
    corner(ci, ci, 1, 1); corner(w - ci, ci, -1, 1); corner(ci, h - ci, 1, -1); corner(w - ci, h - ci, -1, -1);

    // gold lotus above the words
    const cx = w / 2;
    const lx = cx, ly = h * 0.44, L = Math.min(w, h) * 0.22;
    const petal = (ang, len, wid) => {
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(ang);
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.bezierCurveTo(wid, -len * 0.3, wid * 0.8, -len * 0.8, 0, -len);
      ctx.bezierCurveTo(-wid * 0.8, -len * 0.8, -wid, -len * 0.3, 0, 0);
      ctx.fillStyle = gold; ctx.fill();
      ctx.lineWidth = Math.max(1, 1.5 * u); ctx.strokeStyle = '#2a5ea8'; ctx.stroke();
      // inner vein cut-out
      ctx.beginPath(); ctx.moveTo(0, -len * 0.18);
      ctx.bezierCurveTo(wid * 0.42, -len * 0.38, wid * 0.36, -len * 0.7, 0, -len * 0.82);
      ctx.bezierCurveTo(-wid * 0.36, -len * 0.7, -wid * 0.42, -len * 0.38, 0, -len * 0.18);
      ctx.fillStyle = '#2c66b3'; ctx.fill();
      ctx.restore();
    };
    petal(-1.25, L * 0.7, L * 0.2); petal(1.25, L * 0.7, L * 0.2);
    petal(-0.62, L * 0.86, L * 0.24); petal(0.62, L * 0.86, L * 0.24);
    petal(0, L, L * 0.28);
    ctx.fillStyle = gold;
    ctx.beginPath(); ctx.ellipse(lx, ly + 1, L * 0.5, L * 0.07, 0, 0, Math.PI * 2); ctx.fill();

    // the words
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(10, 30, 70, 0.45)'; ctx.shadowBlur = 8 * u; ctx.shadowOffsetY = 1;
    ctx.fillStyle = '#fbf1d6';
    ctx.font = `500 ${Math.max(30, 54 * u)}px "Cormorant Garamond", serif`;
    ctx.fillText(canvas.dataset.foilText || 'Scratch Here', cx, h * 0.6);
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#f0d48a';
    ctx.font = `600 ${Math.max(8, 10 * u)}px Cinzel, serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${2.6 * u}px`;
    ctx.fillText('TO REVEAL THE DATE', cx, h * 0.71);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  }

  function scratchAt(x, y) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = '#000'; // must be opaque so the foil is fully erased
    ctx.setLineDash([]);
    const r = Math.max(18, card.clientWidth / 14);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = r * 2;
    ctx.beginPath();
    if (last) ctx.moveTo(last.x, last.y);
    else ctx.moveTo(x - 0.1, y);
    ctx.lineTo(x, y);
    ctx.stroke();
    last = { x, y };
    if (++moves % 8 === 0) checkCleared();
  }

  function checkCleared() {
    const { width, height } = canvas;
    if (!width || !height) return;
    const data = ctx.getImageData(0, 0, width, height).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) {
      total++;
      if (data[i] < 40) clear++;
    }
    if (clear / total > 0.5) reveal();
  }

  function reveal() {
    if (revealed) return;
    revealed = true;
    card.classList.add('is-revealed');
    const b = card.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent('petal-burst', { detail: { x: b.left + b.width / 2, y: b.top + b.height / 2 } }));
    document.getElementById('scratch-reveal')?.setAttribute('hidden', '');
    setTimeout(() => onReveal?.(), 500);
  }

  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  card.addEventListener('pointerdown', (e) => {
    if (revealed) return;
    e.preventDefault();
    drawing = true;
    card.classList.add('is-scratching');
    last = null;
    card.setPointerCapture?.(e.pointerId);
    const p = pos(e);
    scratchAt(p.x, p.y);
  });
  card.addEventListener('pointermove', (e) => {
    if (!drawing || revealed) return;
    const p = pos(e);
    scratchAt(p.x, p.y);
  });
  const end = () => {
    if (drawing) checkCleared();
    drawing = false;
    last = null;
  };
  card.addEventListener('pointerup', end);
  card.addEventListener('pointercancel', end);
  document.getElementById('scratch-reveal')?.addEventListener('click', reveal);

  let rw = 0;
  const ro = new ResizeObserver(() => {
    if (revealed || drawing) return;
    const w = card.clientWidth;
    if (Math.abs(w - rw) > 2) {
      rw = w;
      paintFoil();
    }
  });
  ro.observe(card);
  // Repaint once fonts are ready so the foil text uses the right typeface.
  document.fonts?.ready.then(() => !revealed && moves === 0 && !drawing && paintFoil());
}

// Tap (or Enter/Space) the envelope: the wax seal pops, the flap swings open,
// the letter rises out and comes forward while the envelope sinks away.
function initEnvelope(card, onReveal) {
  let opened = false;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const open = () => {
    if (opened) return;
    opened = true;
    card.classList.add('is-opening');
    card.removeAttribute('role');
    card.removeAttribute('tabindex');
    const burst = calm ? 300 : 3100;
    setTimeout(() => {
      card.classList.add('is-revealed');
      const b = card.getBoundingClientRect();
      window.dispatchEvent(new CustomEvent('petal-burst', { detail: { x: b.left + b.width / 2, y: b.top + b.height / 2 } }));
      setTimeout(() => onReveal?.(), 500);
    }, burst);
  };
  card.addEventListener('click', open);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });
}
