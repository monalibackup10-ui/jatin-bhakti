// Top bar: appears after the hero; highlights the current section.
export function initNav() {
  const bar = document.getElementById('topbar');
  if (!bar) return;
  const onScroll = () => bar.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const links = [...bar.querySelectorAll('nav a')];
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.removeAttribute('aria-current'));
          const a = map.get(e.target.id);
          if (a) {
            a.setAttribute('aria-current', 'true');
            a.scrollIntoView?.({ block: 'nearest', inline: 'center', behavior: 'smooth' });
          }
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  map.forEach((_, id) => {
    const s = document.getElementById(id);
    if (s) io.observe(s);
  });
}
