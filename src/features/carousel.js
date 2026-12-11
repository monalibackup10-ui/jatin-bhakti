// Generic swipeable carousel: native touch swipe (scroll-snap), mouse drag,
// prev/next buttons with an "01 / 08" counter, and arrow keys.
export function initCarousel(root) {
  const track = root.querySelector('.car-track');
  const prev = root.querySelector('.prev');
  const next = root.querySelector('.next');
  const count = root.querySelector('.car-count');
  if (!track) return { refresh() {} };
  let slides = [];

  const pad = (n) => String(n).padStart(2, '0');
  const current = () => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestD = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
      if (d < bestD) [best, bestD] = [i, d];
    });
    return best;
  };
  const go = (i) => {
    const s = slides[Math.max(0, Math.min(slides.length - 1, i))];
    if (s) track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: 'smooth' });
  };
  const update = () => {
    const c = current();
    slides.forEach((s, i) => s.classList.toggle('is-active', i === c));
    if (count) count.innerHTML = `<b>${pad(slides.length ? c + 1 : 0)}</b> / <i>${pad(slides.length)}</i>`;
    if (prev) prev.disabled = c <= 0;
    if (next) next.disabled = c >= slides.length - 1;
  };
  const refresh = () => {
    slides = [...track.querySelectorAll('.slide')];
    root.classList.toggle('is-single', slides.length <= 1);
    update();
  };

  prev?.addEventListener('click', () => go(current() - 1));
  next?.addEventListener('click', () => go(current() + 1));
  let raf = 0;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
  }, { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
  });

  // Mouse drag (touch already swipes natively).
  let drag = null;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: 0, from: current() };
    track.classList.add('is-dragging');
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove', (e) => {
    if (!drag) return;
    drag.moved = e.clientX - drag.x;
    track.scrollLeft = drag.left - drag.moved;
  });
  const end = () => {
    if (!drag) return;
    const { moved, from } = drag;
    drag = null;
    track.classList.remove('is-dragging');
    go(Math.abs(moved) > 50 ? from + (moved < 0 ? 1 : -1) : from);
  };
  track.addEventListener('pointerup', end);
  track.addEventListener('pointercancel', end);
  // Don't let a drag "click" through to links inside slides.
  track.addEventListener('click', (e) => track.classList.contains('was-dragged') && e.preventDefault(), true);

  window.addEventListener('resize', update);
  refresh();
  return { refresh, go };
}
