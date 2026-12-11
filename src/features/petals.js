// Floating flower petals (rose + marigold + jasmine) on a fixed canvas.
import { reducedMotion } from '../lib/util.js';

const COLORS = ['#f7c3cf', '#f2a7b8', '#fbe1e7', '#ffffff', '#fff6dc', '#f1dca0', '#e98aa3'];

export function initPetals() {
  const canvas = document.getElementById('petals');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let dpr = 1;
  let petals = [];
  let running = true;
  const calm = reducedMotion();

  const make = (x, y, burst = false) => ({
    x: x ?? Math.random() * w,
    y: y ?? -20 - Math.random() * h,
    s: 6 + Math.random() * 8,
    vy: burst ? -2 - Math.random() * 3 : 0.35 + Math.random() * 0.7,
    vx: burst ? (Math.random() - 0.5) * 6 : (Math.random() - 0.3) * 0.5,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.03,
    sway: Math.random() * Math.PI * 2,
    flip: Math.random() * Math.PI * 2,
    color: COLORS[(Math.random() * COLORS.length) | 0],
    burst,
    life: burst ? 260 : Infinity,
  });

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = calm ? 0 : w < 640 ? 12 : 22;
    while (petals.filter((p) => !p.burst).length < target) petals.push(make());
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(p.flip)));
    ctx.globalAlpha = p.burst ? Math.min(1, p.life / 80) * 0.9 : 0.78;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.s);
    ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.6, p.s * 0.7, p.s * 0.7, 0, p.s);
    ctx.bezierCurveTo(-p.s * 0.7, p.s * 0.7, -p.s * 0.9, -p.s * 0.6, 0, -p.s);
    ctx.fill();
    ctx.globalAlpha *= 0.35;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -p.s * 0.6);
    ctx.lineTo(0, p.s * 0.6);
    ctx.stroke();
    ctx.restore();
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      p.sway += 0.012;
      p.flip += 0.02;
      if (p.burst) {
        p.vy += 0.06;
        p.vx *= 0.985;
        p.life--;
      }
      p.x += p.vx + (p.burst ? 0 : Math.sin(p.sway) * 0.45);
      p.y += p.vy;
      p.rot += p.vr;
      if (!p.burst && (p.y > h + 20 || p.x < -30 || p.x > w + 30)) Object.assign(p, make(undefined, -20));
      drawPetal(p);
    }
    petals = petals.filter((p) => p.life > 0);
    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('petal-burst', (e) => {
    const { x = w / 2, y = h / 2 } = e.detail || {};
    for (let i = 0; i < (calm ? 0 : 40); i++) petals.push(make(x, y, true));
  });
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(frame);
  });
  resize();
  requestAnimationFrame(frame);
}
