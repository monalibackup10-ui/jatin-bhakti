// Interactive gold-foil scratch card (pointer, touch and pen).
export function initScratch({ onReveal } = {}) {
  const card = document.getElementById('scratch-card');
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
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#173f7a');
    g.addColorStop(0.45, '#2563ad');
    g.addColorStop(0.55, '#2c6fbe');
    g.addColorStop(1, '#163a73');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // silk texture
    for (let i = 0; i < (w * h) / 70; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.07})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1);
    }
    // gold frame
    const gold = ctx.createLinearGradient(0, 0, w, 0);
    gold.addColorStop(0, '#9c7a3c'); gold.addColorStop(0.5, '#f1dca0'); gold.addColorStop(1, '#9c7a3c');
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.setLineDash([2, 4]);
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.setLineDash([]);
    // corner flourishes
    const corner = (x, y, sx, sy) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy);
      ctx.beginPath(); ctx.moveTo(0, 34); ctx.bezierCurveTo(0, 12, 12, 0, 34, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, 40); ctx.bezierCurveTo(10, 22, 22, 10, 40, 8); ctx.stroke();
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(14, 14, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2a7b8'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(14 + Math.cos(k * 1.256) * 6, 14 + Math.sin(k * 1.256) * 6, 3, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(14, 14, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };
    ctx.lineWidth = 1.4;
    corner(22, 22, 1, 1); corner(w - 22, 22, -1, 1); corner(22, h - 22, 1, -1); corner(w - 22, h - 22, -1, -1);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f6e7bd';
    ctx.font = `${Math.max(26, w / 11)}px "Great Vibes", cursive`;
    ctx.fillText(canvas.dataset.foilText || 'A little secret awaits', w / 2, h / 2 - 6);
    ctx.font = `500 ${Math.max(10, w / 40)}px Cinzel, serif`;
    ctx.fillStyle = 'rgba(246,231,189,.85)';
    ctx.fillText('✦  SCRATCH HERE  ✦', w / 2, h / 2 + Math.max(30, w / 13));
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
