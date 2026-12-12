// Opening: cloud sky → the two hands slide in and join → the gold initials
// draw themselves → "Tap to open". A tap dissolves the screen like wet
// watercolour and reveals the first page.
import { reducedMotion } from '../lib/util.js';
import { buildWatercolorMask } from './watercolor.js';

const WC_FRAMES = 28;
const WC_MS = 1900;

// mask frames follow the screen's shape so the blots stay round
function maskSize() {
  const ar = Math.min(Math.max(innerWidth / Math.max(innerHeight, 1), 0.4), 2.4);
  return ar < 1 ? { w: 170, h: Math.round(170 / ar) } : { w: Math.round(240 * ar), h: 240 };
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
  const stage = (n, ms) => timers.push(setTimeout(() => el.classList.add(`stage-${n}`), calm ? 0 : ms));
  stage(0, 60); // side frames slide in from the edges
  stage(1, 450); // hands slide in
  stage(2, 3500); // wreath blooms, then J & B are written in ink
  stage(3, 7000); // tap prompt, once J & B are written
  // typewriter: the tap prompt is typed out letter by letter
  const type = el.querySelector('.op-type');
  if (type) {
    const text = type.dataset.text || '';
    if (calm) type.textContent = text;
    else timers.push(setTimeout(() => {
      let i = 0;
      const tick = () => { type.textContent = text.slice(0, ++i); if (i < text.length) timers.push(setTimeout(tick, 95)); };
      tick();
    }, 7200));
  }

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
    window.scrollTo(0, 0);
    setTimeout(() => el.remove(), calm ? 0 : WC_MS + 150);
  };

  el.addEventListener('click', (e) => {
    if (e.target.closest('.music-btn')) return;
    open();
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
      e.preventDefault();
      open();
    }
  });
}
