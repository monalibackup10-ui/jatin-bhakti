// Live countdown to the wedding ceremony, computed in the configured timezone.
import { zonedToUtc, splitDuration, formatDate, formatTime } from '../lib/dates.js';

export function initCountdown(W) {
  const root = document.getElementById('countdown-timer');
  if (!root) return;
  const { date, time } = W.countdown;
  const target = zonedToUtc(date, time, W.timezone);
  const nums = Object.fromEntries([...root.querySelectorAll('[data-unit]')].map((n) => [n.dataset.unit, n]));
  const targetLabel = document.getElementById('countdown-target');
  if (targetLabel) {
    targetLabel.textContent = time
      ? `${formatDate(date)} · ${formatTime(time)} (${W.timezone.replace('_', ' ')})`
      : `${formatDate(date)} · ${W.celebration.destination}`;
  }

  let timer;
  const tick = () => {
    const ms = target.getTime() - Date.now();
    if (ms <= 0) {
      Object.values(nums).forEach((n) => (n.textContent = '00'));
      document.getElementById('countdown-done')?.classList.remove('hidden');
      root.classList.add('is-done');
      clearInterval(timer);
      return;
    }
    const d = splitDuration(ms);
    for (const [k, n] of Object.entries(nums)) {
      const v = String(d[k]).padStart(2, '0');
      if (n.textContent !== v) {
        n.textContent = v;
        n.classList.remove('tick');
        void n.offsetWidth;
        n.classList.add('tick');
      }
    }
  };
  tick();
  timer = setInterval(tick, 1000);
  root.dataset.target = target.toISOString();
}
