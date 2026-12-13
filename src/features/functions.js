// Function cards: each event's invitation clip plays (muted) once its card is in view,
// pauses when it leaves, and stays on its last frame when done. Tap a card or its ↻ to replay.
// With reduced motion nothing plays on its own: the poster (the clip's last frame) shows
// every detail, and a tap plays it.
export function initFunctionCards(section) {
  const cards = [...(section?.querySelectorAll('.fn-card') || [])].filter((c) => c.querySelector('.fn-video'));
  if (!cards.length) return;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const play = (v, fromStart) => {
    if (fromStart) v.currentTime = 0;
    v.closest('.fn-card').classList.remove('is-done');
    v.play().catch(() => {});
  };
  for (const card of cards) {
    const v = card.querySelector('.fn-video');
    v.addEventListener('ended', () => card.classList.add('is-done'));
    v.addEventListener('playing', () => card.classList.add('is-started'));
    card.querySelector('.fn-frame').addEventListener('click', () => play(v, v.ended || card.classList.contains('is-done') || !v.paused));
  }
  if (calm || !('IntersectionObserver' in window)) {
    cards.forEach((c) => c.classList.add('is-done'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      const v = en.target.querySelector('.fn-video');
      if (en.isIntersecting && en.intersectionRatio >= 0.6) {
        if (!v.ended && v.paused) play(v, false);
      } else if (!v.paused) v.pause();
    }
  }, { threshold: [0, 0.6] });
  cards.forEach((c) => io.observe(c));
}
