// Cinematic invitation opening: two ivory doors part to reveal the site.
import { reducedMotion } from '../lib/util.js';

export function initOpening({ onOpen }) {
  const el = document.getElementById('opening');
  if (!el) return;
  const main = document.getElementById('main');
  document.documentElement.classList.add('is-locked');
  main?.setAttribute('inert', '');

  const open = (withMusic) => {
    if (el.classList.contains('is-open')) return;
    el.classList.add('is-open');
    document.documentElement.classList.remove('is-locked');
    main?.removeAttribute('inert');
    onOpen?.(withMusic);
    const done = () => {
      el.remove();
      document.body.classList.add('is-ready');
    };
    if (reducedMotion()) done();
    else setTimeout(done, 1700);
  };

  document.getElementById('open-invite')?.addEventListener('click', () => open(true));
  document.getElementById('open-silent')?.addEventListener('click', () => open(false));
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') open(false);
  });
  requestAnimationFrame(() => document.getElementById('open-invite')?.focus({ preventScroll: true }));
}
