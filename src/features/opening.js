// Opening: clouds → the two hands slide in and join → the gold ring draws
// itself → monogram + "Tap to open". A tap parts the clouds and reveals the hero.
import { reducedMotion } from '../lib/util.js';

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
  stage(2, 2100); // gold ring draws
  stage(3, 3000); // monogram + tap prompt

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
    setTimeout(() => el.remove(), calm ? 0 : 1600);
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
