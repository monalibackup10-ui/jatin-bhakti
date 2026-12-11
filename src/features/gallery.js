// Swipeable gallery: native touch swipe (scroll-snap) + mouse drag + buttons + dots + keyboard.
export function initGallery() {
  const track = document.getElementById('gallery-track');
  if (!track) return;
  const root = track.closest('.gallery');
  const slides = [...track.querySelectorAll('.slide')];
  const dotsWrap = root.querySelector('.gal-dots');
  const prev = root.querySelector('.prev');
  const next = root.querySelector('.next');

  const dots = slides.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', `Slide ${i + 1}`);
    b.addEventListener('click', () => go(i));
    dotsWrap.appendChild(b);
    return b;
  });

  const current = () => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestD = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  };
  const go = (i) => {
    const idx = Math.max(0, Math.min(slides.length - 1, i));
    const s = slides[idx];
    track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: 'smooth' });
  };
  const update = () => {
    const c = current();
    dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === c)));
    slides.forEach((s, i) => s.classList.toggle('is-active', i === c));
    prev.disabled = c === 0;
    next.disabled = c === slides.length - 1;
  };

  prev.addEventListener('click', () => go(current() - 1));
  next.addEventListener('click', () => go(current() + 1));
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current() - 1); }
  });

  // Mouse drag (touch devices already swipe natively).
  let dragging = false;
  let startX = 0;
  let startScroll = 0;
  let moved = 0;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    dragging = true;
    moved = 0;
    startX = e.clientX;
    startScroll = track.scrollLeft;
    track.classList.add('is-dragging');
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    moved = e.clientX - startX;
    track.scrollLeft = startScroll - moved;
  });
  const stop = () => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('is-dragging');
    // Snap to the nearest slide, nudging one step for a decisive drag.
    const c = current();
    const nudge = Math.abs(moved) > 60 ? (moved < 0 ? 1 : -1) : 0;
    const settled = slides[c].offsetLeft - (track.clientWidth - slides[c].offsetWidth) / 2;
    go(Math.abs(track.scrollLeft - settled) < 20 ? c + nudge : c);
  };
  track.addEventListener('pointerup', stop);
  track.addEventListener('pointercancel', stop);
  window.addEventListener('resize', update);
  update();
}
