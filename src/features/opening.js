// Opening: cloud sky → the two hands slide in and join → the gold monogram
// draws itself → "Tap to begin" is typed out. A tap dissolves the screen like wet
// watercolour and reveals the first page.
import { reducedMotion } from '../lib/util.js';
import { buildWatercolorMask } from './watercolor.js';
import { playSplash } from './splash.js';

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
  const stage = (n, ms) => timers.push(setTimeout(() => el.classList.add(`stage-${n}`), calm ? 0 : ms));
  const begin = () => {
    stage(0, 0); // side frames slide in from the edges
    stage(1, 80); // 0–2 s: the hands glide in from both sides until they almost touch
    stage(2, 1600); // while the hands settle: the gold ring draws, the JB is written in, the scene blooms, a shimmer
    stage(3, 4000); // tap prompt: gold letters drift in, then the lotus divider
    // the tap prompt: one span per letter, each drifting into place (CSS), then a gentle float
    const type = el.querySelector('.op-type');
    if (!type) return;
    const text = type.dataset.text || '';
    type.innerHTML = [...text]
      .map((ch, i) => `<span class="dl" style="--i:${i}">${ch === ' ' ? '&nbsp;' : ch.replace(/[<&>]/g, '')}</span>`)
      .join('');
    const done = () => type.closest('.op-tap')?.classList.add('is-typed');
    if (calm) { done(); return; }
    timers.push(setTimeout(done, 4000 + text.length * 60 + 900));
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

  let opened = false;
  const open = (x = innerWidth / 2, y = innerHeight / 2) => {
    if (opened) return;
    opened = true;
    if (!calm) { try { playSplash(x, y); } catch { /* the dissolve still runs */ } }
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
    // a keyboard "click" has no position: splash from the middle
    const kb = e.detail === 0 && !e.clientX && !e.clientY;
    open(kb ? undefined : e.clientX, kb ? undefined : e.clientY);
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
      e.preventDefault();
      open();
    }
  });
}
