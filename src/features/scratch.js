// Interactive pearl scratch card (pointer, touch and pen).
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

  // Blush-and-peach pearl card: gold double border, an arched window like the photo
  // cards, blossom branches in the corners, gold flecks, maroon script and gold capitals.
  // a picture as the scratch surface (the sealed envelope), with the words on its lower flap
  const foilSrc = canvas.dataset.foilImg;
  let foilImg = null;
  if (foilSrc) {
    foilImg = new Image();
    foilImg.decoding = 'async';
    foilImg.onload = () => { if (!revealed && moves === 0 && !drawing) paintFoil(); };
    foilImg.src = foilSrc;
  }
  function paintPicture(w, h) {
    ctx.fillStyle = '#f4e6c8';
    ctx.fillRect(0, 0, w, h);
    if (foilImg?.complete && foilImg.naturalWidth) ctx.drawImage(foilImg, 0, 0, w, h);
    const u = w / 520;
    const cx = w / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(255, 248, 230, 0.95)';
    ctx.shadowBlur = 10 * u;
    ctx.fillStyle = '#7b1e2b';
    ctx.font = `${Math.max(22, 36 * u)}px "Great Vibes", cursive`;
    ctx.fillText(canvas.dataset.foilText || 'A little secret awaits', cx, h * 0.825);
    ctx.fillStyle = '#8a5a2b';
    ctx.font = `600 ${Math.max(8.5, 11 * u)}px Cinzel, serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${3 * u}px`;
    ctx.fillText('✦  SCRATCH TO REVEAL  ✦', cx, h * 0.925);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
  }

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
    if (foilSrc) { paintPicture(w, h); return; }

    // pearl base: blush → peach → rose-lilac, with a soft glow in the middle
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f6d3d6');
    g.addColorStop(0.45, '#fbe4d2');
    g.addColorStop(1, '#efd3e6');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.6);
    glow.addColorStop(0, 'rgba(255,252,245,0.85)');
    glow.addColorStop(1, 'rgba(255,252,245,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    // iridescent sheen bands
    const sheen = ctx.createLinearGradient(0, h, w, 0);
    sheen.addColorStop(0.2, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.32, 'rgba(255,255,255,0.35)');
    sheen.addColorStop(0.4, 'rgba(214,226,255,0.18)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.7, 'rgba(255,236,214,0.25)');
    sheen.addColorStop(0.8, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
    // paper grain and gold flecks
    for (let i = 0; i < (w * h) / 60; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.25})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
    }
    for (let i = 0; i < (w * h) / 900; i++) {
      ctx.fillStyle = `rgba(${200 + Math.random() * 40},${155 + Math.random() * 40},${70 + Math.random() * 30},${0.35 + Math.random() * 0.5})`;
      ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 0.5 + Math.random() * 1.1, 0, Math.PI * 2); ctx.fill();
    }

    const gold = ctx.createLinearGradient(0, 0, w, h);
    gold.addColorStop(0, '#a8792a'); gold.addColorStop(0.35, '#f0d48a'); gold.addColorStop(0.6, '#b8862c'); gold.addColorStop(1, '#e8c56d');
    const rr = (x, y, ww, hh, r) => { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, ww, hh, r) : ctx.rect(x, y, ww, hh); };
    // gold double border
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.8; rr(10, 10, w - 20, h - 20, 12); ctx.stroke();
    ctx.lineWidth = 0.8; rr(16, 16, w - 32, h - 32, 9); ctx.stroke();

    // arched window in the middle
    const aw = Math.min(w * 0.56, h * 0.95);
    const ax = (w - aw) / 2;
    const top = h * 0.11;
    const bottom = h * 0.89;
    const arch = (inset) => {
      const x0 = ax + inset, x1 = ax + aw - inset, r = (x1 - x0) / 2;
      ctx.beginPath();
      ctx.moveTo(x0, bottom - inset);
      ctx.lineTo(x0, top + r * 0.62 + inset);
      ctx.ellipse(x0 + r, top + r * 0.62 + inset, r, r * 0.62, 0, Math.PI, 0);
      ctx.lineTo(x1, bottom - inset);
      ctx.closePath();
    };
    arch(0);
    ctx.fillStyle = 'rgba(255,250,240,0.72)';
    ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = gold; ctx.stroke();
    arch(5 * u); ctx.lineWidth = 0.7; ctx.stroke();

    // blossom branches
    const flower = (x, y, r, col) => {
      ctx.fillStyle = col;
      for (let k = 0; k < 5; k++) {
        const t = (k / 5) * Math.PI * 2 - Math.PI / 2;
        ctx.beginPath(); ctx.ellipse(x + Math.cos(t) * r * 0.62, y + Math.sin(t) * r * 0.62, r * 0.55, r * 0.42, t, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#f7d77e'; ctx.beginPath(); ctx.arc(x, y, r * 0.24, 0, Math.PI * 2); ctx.fill();
    };
    const leaf = (x, y, r, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.fillStyle = 'rgba(122,160,98,0.9)'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.38, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };
    const branch = (sx, sy, flip, scale) => {
      ctx.save(); ctx.translate(sx, sy); ctx.scale(flip * scale * u, scale * u);
      ctx.strokeStyle = '#8a5a44'; ctx.lineCap = 'round';
      ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(40, 8, 80, 4, 128, 30); ctx.stroke();
      ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(60, 7); ctx.bezierCurveTo(70, 26, 76, 40, 72, 58); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(100, 16); ctx.bezierCurveTo(112, 2, 126, -2, 140, 4); ctx.stroke();
      [[18, 6, 9], [44, 10, 11], [70, 58, 9], [88, 12, 12], [116, 26, 10], [140, 6, 8], [62, 30, 8], [132, 38, 7]].forEach(([x, y, r], i) =>
        flower(x, y, r, i % 3 === 0 ? '#f3a9bd' : i % 3 === 1 ? '#f8c6d2' : '#eb93ab'));
      [[30, 16, 8, 0.6], [78, 40, 7, -0.8], [104, 34, 8, 0.9], [126, 14, 7, -0.4]].forEach(([x, y, r, t]) => leaf(x, y, r, t));
      [[150, 30], [52, 46], [96, -2]].forEach(([x, y]) => { ctx.fillStyle = '#e9849f'; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore();
    };
    branch(14, 18, 1, 1);
    branch(w - 14, 18, -1, 1);
    branch(14, h - 30, 1, 0.55);
    branch(w - 14, h - 30, -1, 0.55);

    // words inside the arch
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const cx = w / 2;
    ctx.fillStyle = gold;
    ctx.font = `600 ${Math.max(11, 15 * u)}px Cinzel, serif`;
    ctx.fillText(canvas.dataset.mono || '', cx, h * 0.3);
    ctx.fillStyle = '#7b1e2b';
    ctx.font = `${Math.max(24, 44 * u)}px "Great Vibes", cursive`;
    const words = (canvas.dataset.foilText || 'A little secret awaits').split(' ');
    const mid = Math.ceil(words.length / 2);
    ctx.fillText(words.slice(0, mid).join(' '), cx, h * 0.45);
    ctx.fillText(words.slice(mid).join(' '), cx, h * 0.45 + Math.max(24, 40 * u));
    // gold divider with a diamond
    const dy = h * 0.71;
    const dl = aw * 0.32;
    const line = ctx.createLinearGradient(cx - dl, 0, cx + dl, 0);
    line.addColorStop(0, 'rgba(184,134,44,0)'); line.addColorStop(0.35, '#b8862c'); line.addColorStop(0.65, '#b8862c'); line.addColorStop(1, 'rgba(184,134,44,0)');
    ctx.strokeStyle = line; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - dl, dy); ctx.lineTo(cx - 8, dy); ctx.moveTo(cx + 8, dy); ctx.lineTo(cx + dl, dy); ctx.stroke();
    ctx.fillStyle = gold; ctx.save(); ctx.translate(cx, dy); ctx.rotate(Math.PI / 4); ctx.fillRect(-3.2, -3.2, 6.4, 6.4); ctx.restore();
    ctx.fillStyle = '#a8792a';
    ctx.font = `600 ${Math.max(9, 12 * u)}px Cinzel, serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${3 * u}px`;
    ctx.fillText('SCRATCH TO REVEAL', cx, h * 0.8);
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
