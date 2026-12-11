// Flip-style countdown to the wedding ceremony, computed in the configured timezone.
import { zonedToUtc, splitDuration, formatDate, formatTime } from '../lib/dates.js';
import { reducedMotion } from '../lib/util.js';

function makeDigit(ch) {
  const d = document.createElement('span');
  d.className = 'flip';
  d.innerHTML = `<span class="f-half f-top"><span>${ch}</span></span><span class="f-half f-bot"><span>${ch}</span></span>`;
  d.dataset.v = ch;
  return d;
}

function setDigit(d, ch) {
  const old = d.dataset.v;
  if (old === ch) return;
  d.dataset.v = ch;
  const top = d.querySelector('.f-top span');
  const bot = d.querySelector('.f-bot span');
  if (reducedMotion()) {
    top.textContent = bot.textContent = ch;
    return;
  }
  // Static halves: top shows the new value, bottom keeps the old until the flap lands.
  top.textContent = ch;
  const flapTop = document.createElement('span');
  flapTop.className = 'f-half f-top f-flap-top';
  flapTop.innerHTML = `<span>${old}</span>`;
  const flapBot = document.createElement('span');
  flapBot.className = 'f-half f-bot f-flap-bot';
  flapBot.innerHTML = `<span>${ch}</span>`;
  d.append(flapTop, flapBot);
  flapBot.addEventListener('animationend', () => {
    bot.textContent = ch;
    flapTop.remove();
    flapBot.remove();
  }, { once: true });
}

let started = false;
export function initFlipCountdown(W) {
  const wrap = document.getElementById('countdown-wrap');
  const clock = document.getElementById('flipclock');
  if (!wrap || !clock || started) return;
  started = true;
  wrap.hidden = false;
  requestAnimationFrame(() => wrap.classList.add('is-in'));

  const { date, time } = W.countdown;
  const target = zonedToUtc(date, time, W.timezone);
  clock.dataset.target = target.toISOString();
  const label = document.getElementById('fc-target');
  if (label) label.textContent = time ? `${formatDate(date)} · ${formatTime(time)} IST` : `${formatDate(date)} · ${W.celebration.destination}`;

  const units = [...clock.querySelectorAll('.fc-unit')].map((u) => ({ key: u.dataset.unit, box: u.querySelector('.fc-digits'), digits: [] }));
  let timer;
  const tick = () => {
    const ms = target.getTime() - Date.now();
    const d = splitDuration(ms);
    for (const u of units) {
      const str = String(d[u.key]).padStart(2, '0');
      while (u.digits.length < str.length) {
        const dg = makeDigit(str[u.digits.length]);
        u.digits.push(dg);
        u.box.appendChild(dg);
      }
      str.split('').forEach((ch, i) => setDigit(u.digits[i], ch));
    }
    clock.setAttribute('aria-label', `${d.days} days, ${d.hours} hours, ${d.minutes} minutes and ${d.seconds} seconds until the wedding ceremony`);
    if (ms <= 0) {
      clearInterval(timer);
      document.getElementById('fc-done')?.removeAttribute('hidden');
    }
  };
  tick();
  timer = setInterval(tick, 1000);
}
