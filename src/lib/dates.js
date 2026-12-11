// Timezone-aware date helpers. All wedding dates are wall-clock values
// in the configured IANA timezone (e.g. Asia/Kolkata).

/** Offset (ms) of `timeZone` from UTC at the given instant. */
function tzOffsetMs(instant, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(instant);
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  const asUTC = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
  return asUTC - Math.floor(instant.getTime() / 1000) * 1000;
}

/** Convert a wall-clock date ("YYYY-MM-DD") + time ("HH:MM") in a timezone to a UTC Date. */
export function zonedToUtc(date, time, timeZone) {
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mm] = (time || '00:00').split(':').map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let offset = tzOffsetMs(new Date(guess), timeZone);
  let result = guess - offset;
  // Re-check once in case the offset differs at the resulting instant (DST edges).
  const offset2 = tzOffsetMs(new Date(result), timeZone);
  if (offset2 !== offset) result = guess - offset2;
  return new Date(result);
}

/** Calendar parts for an ISO date (no timezone math needed for pure dates). */
export function dateParts(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  const fmt = (o) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(dt);
  return {
    year: y,
    day: d,
    month: fmt({ month: 'long' }),
    monthShort: fmt({ month: 'short' }),
    weekday: fmt({ weekday: 'long' }),
  };
}

/** "23 February 2027" */
export function formatDate(iso) {
  const p = dateParts(iso);
  return `${p.day} ${p.month} ${p.year}`;
}

/** "23–24 February 2027" (or a full range across months/years). */
export function formatRange(startIso, endIso) {
  const a = dateParts(startIso);
  const b = dateParts(endIso);
  if (startIso === endIso) return formatDate(startIso);
  if (a.year === b.year && a.month === b.month) return `${a.day}–${b.day} ${a.month} ${a.year}`;
  if (a.year === b.year) return `${a.day} ${a.month} – ${b.day} ${b.month} ${a.year}`;
  return `${formatDate(startIso)} – ${formatDate(endIso)}`;
}

/** "18:30" -> "6:30 PM" */
export function formatTime(hhmm) {
  if (!hhmm) return null;
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

/** Split a millisecond span into days/hours/minutes/seconds. */
export function splitDuration(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}
