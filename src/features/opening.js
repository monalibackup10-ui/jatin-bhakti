// Opening: cloud sky → the two hands slide in and join → the gold monogram
// draws itself → "Tap to begin" drifts in. A tap makes one soft splash and dissolves the screen like wet
// watercolour and reveals the first page.
import { reducedMotion } from '../lib/util.js';
import { buildWatercolorMask } from './watercolor.js';
import { initMonogramVideo } from '../art/monogram-video.js';

const WC_FRAMES = 60; // ~25 frames a second: a smooth wash
const WC_MS = 2400;

// mask frames follow the screen's shape so the blots stay round
function maskSize() {
  const ar = Math.min(Math.max(innerWidth / Math.max(innerHeight, 1), 0.4), 2.4);
  return ar < 1 ? { w: 150, h: Math.round(150 / ar) } : { w: Math.round(200 * ar), h: 200 };
}

export function initOpening({ music }) {
  const el = document.getElementById('opening');
  if (!el) return;
  const main = document.getElementById('main');
  const html = document.documentElement;
  html.classList.add('is-locked');
  main?.setAttribute('inert', '');

  const calm = reducedMotion();
  const timers = [];
  const monoVideo = initMonogramVideo(el, { calm });
  const stage = (n, ms) => timers.push(setTimeout(() => el.classList.add(`stage-${n}`), calm ? 0 : ms));
  const begin = () => {
    stage(0, 0); // side frames slide in from the edges
    stage(1, 80); // 0–2 s: the hands glide in from both sides until they almost touch
    stage(2, 1600); // while the hands settle: the gold ring draws, the JB is written in, the scene blooms, a shimmer
    if (monoVideo) timers.push(setTimeout(() => monoVideo.play(), calm ? 0 : 1600)); // the watercolour monogram paints itself in
    const tapAt = monoVideo ? 5600 : 4000; // with the watercolour clip: once its JB is painted in
    stage(3, tapAt); // tap prompt: gold letters drift in, then the lotus divider
    // the tap prompt: one span per letter, each drifting into place (CSS), then a gentle float
    const type = el.querySelector('.op-type');
    if (!type) return;
    const text = type.dataset.text || '';
    type.innerHTML = [...text]
      .map((ch, i) => `<span class="dl" style="--i:${i}">${ch === ' ' ? '&nbsp;' : ch.replace(/[<&>]/g, '')}</span>`)
      .join('');
    const done = () => type.closest('.op-tap')?.classList.add('is-typed');
    if (calm) { done(); return; }
    timers.push(setTimeout(done, tapAt + text.length * 60 + 900));
  };
  // start only once the hands and monogram are decoded, so nothing pops in half-drawn
  // (never wait longer than 1.5 s)
  const imgs = [...el.querySelectorAll('img')];
  let started = false;
  const go = () => { if (!started) { started = true; requestAnimationFrame(() => requestAnimationFrame(begin)); } };
  Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()))).then(go);
  timers.push(setTimeout(go, 1500));

  // prepare the watercolour dissolve while the guest watches the opening
  if (!calm) {
    const prep = () =>
      buildWatercolorMask({ frames: WC_FRAMES, ...maskSize() })?.then((url) => {
        if (!url || !el.isConnected) return;
        el.style.setProperty('--wc-mask', `url("${url}")`);
        el.style.setProperty('--wc-frames', WC_FRAMES);
        el.style.setProperty('--wc-steps', WC_FRAMES - 1);
        el.style.setProperty('--wc-dur', `${WC_MS}ms`);
        el.classList.add('has-wc');
      });
    (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(() => { try { prep(); } catch { /* falls back to a fade */ } });
  }

  // one soft white-and-sky-blue splash where the guest taps (centre of the prompt for keys)
  const splash = (x, y) => {
    if (calm) return;
    const s = document.createElement('div');
    s.className = 'tap-splash';
    s.setAttribute('aria-hidden', 'true');
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.innerHTML = '<i class="ts-blot"></i><i class="ts-ring"></i>' +
      Array.from({ length: 9 }, (_, i) => `<i class="ts-drop" style="--a:${i * 40 + Math.round(Math.random() * 18)}deg;--d:${(0.75 + Math.random() * 0.5).toFixed(2)}"></i>`).join('');
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1400);
  };

  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    timers.forEach(clearTimeout);
    el.classList.add('stage-0', 'stage-1', 'stage-2', 'stage-3', 'is-leaving');
    music?.start();
    html.classList.remove('is-locked');
    main?.removeAttribute('inert');
    document.body.classList.add('is-open');
    // the first page's own animated artwork (if any) plays as the clouds clear;
    // the final frame stays underneath as a still if the phone will not play it
    const vid = document.querySelector('.hf-video');
    if (vid) {
      if (calm) vid.remove();
      else {
        // when it ends, ease into the sharper still underneath
        vid.addEventListener('ended', () => { vid.classList.add('is-done'); setTimeout(() => vid.remove(), 1200); }, { once: true });
        setTimeout(() => vid.play?.()?.catch(() => vid.remove()), 800);
      }
    }
    window.scrollTo(0, 0);
    setTimeout(() => el.remove(), calm ? 0 : WC_MS + 600); // + the 0.45 s melt before the clouds dissolve
  };

  el.addEventListener('click', (e) => {
    if (e.target.closest('.music-btn')) return;
    if (!opened) {
      const r = el.querySelector('.op-type')?.getBoundingClientRect();
      const kb = !e.clientX && !e.clientY;
      splash(kb && r ? r.left + r.width / 2 : e.clientX, kb && r ? r.top + r.height / 2 : e.clientY);
    }
    open();
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
      e.preventDefault();
      const r = el.querySelector('.op-type')?.getBoundingClientRect();
      if (!opened && r) splash(r.left + r.width / 2, r.top + r.height / 2);
      open();
    }
  });
}
