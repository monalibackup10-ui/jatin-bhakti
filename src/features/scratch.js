// Interactive gold-foil scratch card (pointer, touch and pen).
export function initScratch() {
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
    g.addColorStop(0, '#a47b34');
    g.addColorStop(0.3, '#e7cd8a');
    g.addColorStop(0.5, '#f7e9bd');
    g.addColorStop(0.7, '#c9a25a');
    g.addColorStop(1, '#8c6a2e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // brushed sparkle
    for (let i = 0; i < (w * h) / 90; i++) {
      ctx.fillStyle = `rgba(255,250,230,${Math.random() * 0.25})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
    }
    // ornamental border + paisley dots
    ctx.strokeStyle = 'rgba(255,248,225,.75)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.setLineDash([2, 5]);
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(92,64,22,.85)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `500 ${Math.max(13, w / 26)}px Cinzel, serif`;
    ctx.fillText('SCRATCH HERE', w / 2, h / 2 - 14);
    ctx.font = `italic ${Math.max(15, w / 22)}px "Cormorant Garamond", serif`;
    ctx.fillText('to reveal our date ✦', w / 2, h / 2 + 16);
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
