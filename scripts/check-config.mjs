// Validates src/config/wedding.config.js — run with `npm test`.
import { wedding as W } from '../src/config/wedding.config.js';
import { zonedToUtc, formatRange } from '../src/lib/dates.js';

const errors = [];
const warn = [];
const iso = /^\d{4}-\d{2}-\d{2}$/;
const hhmm = /^([01]\d|2[0-3]):[0-5]\d$/;
const check = (cond, msg) => cond || errors.push(msg);

check(iso.test(W.celebration.startDate) && iso.test(W.celebration.endDate), 'celebration dates must be YYYY-MM-DD');
check(W.celebration.startDate <= W.celebration.endDate, 'celebration startDate must be on/before endDate');
check(iso.test(W.countdown.date), 'countdown.date must be YYYY-MM-DD');
check(W.countdown.time === null || hhmm.test(W.countdown.time), 'countdown.time must be null or HH:MM');
try { new Intl.DateTimeFormat('en', { timeZone: W.timezone }); } catch { errors.push(`invalid timezone ${W.timezone}`); }

const ceremony = W.events.find((e) => e.id === 'wedding');
check(ceremony, 'a "wedding" event is required');
if (ceremony) check(W.countdown.date === ceremony.date, `countdown.date (${W.countdown.date}) must match the wedding ceremony date (${ceremony.date})`);

const mapsOk = (u) => u === null || /^https:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps|share\.google\/)/.test(u);
for (const e of W.events) {
  check(iso.test(e.date), `${e.id}: date must be YYYY-MM-DD`);
  check(e.date >= W.celebration.startDate && e.date <= W.celebration.endDate, `${e.id}: date ${e.date} is outside the celebration range`);
  check(e.time === null || hhmm.test(e.time), `${e.id}: time must be null or HH:MM`);
  check(mapsOk(e.venue.mapsUrl), `${e.id}: venue.mapsUrl must be null or a real Google Maps link`);
  if (!e.time) warn.push(`${e.id}: time pending`);
  if (!e.venue.name) warn.push(`${e.id}: venue pending`);
}
check(mapsOk(W.venue.mapsUrl), 'venue.mapsUrl must be null or a real Google Maps link');
if (!W.venue.name) warn.push('main venue name pending');
if (!W.venue.address) warn.push('main venue address pending');
if (!W.venue.mapsUrl) warn.push('main venue Google Maps link pending');
for (const s of ['bride', 'groom']) {
  if (!W.family[s].parents) warn.push(`${s}'s parents' names pending`);
  if (!W.family[s].familyName) warn.push(`${s}'s family name (thank-you sign-off) pending`);
}
if (!W.family.blessings) warn.push('blessings (grandparents) pending');
const noPhotos = W.moments.photos.filter((p) => !p.image).length;
if (noPhotos) warn.push(`${noPhotos} of ${W.moments.photos.length} "Our Moments" photos not added yet`);
const imgOk = (u) => u === null || (typeof u === 'string' && !/^\//.test(u));
for (const [k, u] of [['hero.image', W.hero.image], ...W.moments.photos.map((p, i) => [`moments.photos[${i}].image`, p.image]), ...W.events.flatMap((e) => ['image', 'video', 'poster'].map((k) => [`${e.id}.${k}`, e[k] ?? null]))])
  check(imgOk(u), `${k}: use a relative path like './photos/name.jpg' (not starting with '/')`);

const target = zonedToUtc(W.countdown.date, W.countdown.time, W.timezone);
console.log(`Celebration: ${formatRange(W.celebration.startDate, W.celebration.endDate)} · ${W.celebration.destination}`);
console.log(`Countdown target: ${target.toISOString()} (= ${W.countdown.date} ${W.countdown.time || '00:00'} ${W.timezone})`);
for (const e of W.events) console.log(`  · ${e.name.padEnd(17)} ${e.date}`);
if (warn.length) console.log(`\nPending (shown as "to be announced"):\n  - ${warn.join('\n  - ')}`);
if (errors.length) {
  console.error(`\n✗ ${errors.length} config error(s):\n  - ${errors.join('\n  - ')}`);
  process.exit(1);
}
console.log('\n✓ Config valid');
