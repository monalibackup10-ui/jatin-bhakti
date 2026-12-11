// Guest wishes: saved locally, optionally posted to a configured form backend.
import { esc } from '../lib/util.js';
import { initCarousel } from './carousel.js';

const KEY = 'snehal-rohan-wishes';

const load = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};
const save = (list) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 100)));
  } catch {
    /* storage unavailable (private mode) — keep in memory only */
  }
};

export function initWishes(cfg) {
  const form = document.getElementById('wish-form');
  const list = document.getElementById('wish-track');
  const carRoot = document.getElementById('wish-carousel');
  if (!form || !list) return;
  const car = initCarousel(carRoot);
  const status = document.getElementById('wish-status');
  const count = document.getElementById('wish-count');
  const msg = form.elements.message;
  const name = form.elements.name;
  let wishes = load();

  const when = (iso) => {
    try {
      return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));
    } catch {
      return '';
    }
  };
  const render = () => {
    list.innerHTML = wishes.length
      ? wishes
          .map(
            (w, i) => `<figure class="wish-card slide" aria-label="Wish ${i + 1} of ${wishes.length}">
              <svg class="wish-orn" viewBox="0 0 40 16" aria-hidden="true"><path d="M20 1 C 23 5, 27 7, 20 15 C 13 7, 17 5, 20 1Z" fill="url(#g-gold)"/></svg>
              <blockquote>${esc(w.message)}</blockquote>
              <figcaption>${esc(w.name)}<span>${esc(when(w.createdAt))}</span></figcaption>
            </figure>`,
          )
          .join('')
      : `<figure class="wish-card slide is-empty"><blockquote>Be the first to bless the couple ✦</blockquote><figcaption>Your wish will appear here</figcaption></figure>`;
    car.refresh();
    car.go?.(0);
  };

  msg.addEventListener('input', () => (count.textContent = `${msg.value.length} / ${cfg.maxLength}`));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const entry = { name: name.value.trim(), message: msg.value.trim(), createdAt: new Date().toISOString() };
    status.className = 'wish-status';
    if (!entry.name || !entry.message) {
      status.textContent = 'Please add your name and a wish.';
      status.classList.add('err');
      (!entry.name ? name : msg).focus();
      return;
    }
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    let remoteOk = true;
    if (cfg.endpoint) {
      try {
        const r = await fetch(cfg.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(entry),
        });
        remoteOk = r.ok;
      } catch {
        remoteOk = false;
      }
    }
    wishes = [entry, ...wishes];
    save(wishes);
    render();
    form.reset();
    count.textContent = `0 / ${cfg.maxLength}`;
    btn.disabled = false;
    status.textContent = remoteOk
      ? `Thank you, ${entry.name}! Your wishes mean the world to us.`
      : 'Saved on this device. We could not reach the server, so please try again later.';
    if (!remoteOk) status.classList.add('err');
    const b = btn.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent('petal-burst', { detail: { x: b.left + b.width / 2, y: b.top } }));
  });

  render();

  // Optional: load shared wishes from the endpoint if it returns a JSON list.
  if (cfg.endpoint) {
    fetch(cfg.endpoint, { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const arr = Array.isArray(data) ? data : Array.isArray(data?.wishes) ? data.wishes : null;
        if (!arr) return;
        const seen = new Set(wishes.map((w) => w.createdAt + w.name));
        wishes = [...wishes, ...arr.filter((w) => w && w.name && w.message && !seen.has(w.createdAt + w.name))].sort(
          (a, b) => String(b.createdAt).localeCompare(String(a.createdAt)),
        );
        render();
      })
      .catch(() => {});
  }
}
