import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cinzel/400.css';
import '@fontsource/cinzel/500.css';
import '@fontsource/great-vibes/400.css';
import './styles/main.css';

import { wedding } from './config/wedding.config.js';
import { formatRange, formatDate, formatTime, dateParts } from './lib/dates.js';
import { esc, isSafeUrl } from './lib/util.js';
import { sharedDefs } from './art/defs.js';
import { monogramSVG } from './art/monogram.js';
import { coupleSVG } from './art/couple.js';
import { eventArt, sceneArt } from './art/scenes.js';

import { initOpening } from './features/opening.js';
import { initPetals } from './features/petals.js';
import { initReveal } from './features/reveal.js';
import { initCountdown } from './features/countdown.js';
import { initScratch } from './features/scratch.js';
import { initGallery } from './features/gallery.js';
import { initWishes } from './features/wishes.js';
import { initMusic } from './features/music.js';
import { initNav } from './features/nav.js';

const W = wedding;
const P = W.placeholders;
const bride = W.couple.bride.firstName;
const groom = W.couple.groom.firstName;
const names = W.couple.displayOrder.map((k) => W.couple[k].firstName);
const range = formatRange(W.celebration.startDate, W.celebration.endDate);

/** A confirmed value, or a clearly labelled "to be announced" placeholder. */
const field = (value, placeholder, cls = '') =>
  value
    ? `<span class="${cls}">${esc(value)}</span>`
    : `<span class="${cls} tba" data-pending="true"><span class="tba-dot" aria-hidden="true"></span>${esc(placeholder)}</span>`;

const divider = `<div class="divider" aria-hidden="true"><span></span><svg viewBox="0 0 40 16"><path d="M20 1 C 23 5, 27 7, 20 15 C 13 7, 17 5, 20 1Z" fill="url(#g-gold)"/></svg><span></span></div>`;

function mapsButton(url, label = 'Open in Google Maps') {
  if (!isSafeUrl(url)) return `<p class="map-pending">${field(null, P.map)}</p>`;
  return `<a class="btn btn-gold" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

/* ───────────── SECTIONS ───────────── */

const opening = `
<div class="opening" id="opening" role="dialog" aria-modal="true" aria-labelledby="opening-title">
  <div class="door door-left" aria-hidden="true"><div class="door-pattern"></div></div>
  <div class="door door-right" aria-hidden="true"><div class="door-pattern"></div></div>
  <div class="opening-card">
    <p class="eyebrow">Shubh Vivah</p>
    <div class="opening-monogram">${monogramSVG()}</div>
    <div class="opening-couple">${coupleSVG({ variant: 'opening', background: false })}</div>
    <h1 id="opening-title" class="script">${esc(names[0])} <span class="amp">&amp;</span> ${esc(names[1])}</h1>
    <p class="opening-date">${esc(range.toUpperCase())}</p>
    <p class="opening-sub">You are warmly invited</p>
    <button class="btn btn-gold btn-open" id="open-invite" type="button">Open the Invitation</button>
    <button class="link-btn" id="open-silent" type="button">Open without music</button>
  </div>
</div>`;

const nav = `
<header class="topbar" id="topbar">
  <a href="#home" class="topbar-mono" aria-label="Back to top">${monogramSVG({ date: false, className: 'monogram mini' })}</a>
  <nav aria-label="Sections">
    <ul>
      <li><a href="#countdown">Countdown</a></li>
      <li><a href="#events">Events</a></li>
      <li><a href="#family">Family</a></li>
      <li><a href="#venue">Venue</a></li>
      <li><a href="#gallery">Gallery</a></li>
      <li><a href="#wishes">Wishes</a></li>
    </ul>
  </nav>
</header>`;

const hero = `
<section class="hero" id="home" aria-label="Wedding invitation">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-inner">
    <div class="hero-text">
      <div class="hero-monogram reveal">${monogramSVG()}</div>
      <p class="eyebrow reveal">Together with their families</p>
      <h1 class="hero-names reveal">
        <span class="script">${esc(names[0])}</span>
        <span class="amp">&amp;</span>
        <span class="script">${esc(names[1])}</span>
      </h1>
      <p class="hero-date reveal">${esc(range.toUpperCase())}</p>
      <p class="hero-place reveal">${esc(W.celebration.destination.toUpperCase())}</p>
      <p class="hero-tagline reveal">“${esc(W.celebration.tagline)}”</p>
      <p class="hero-days reveal">A two-day celebration · ${W.events.map((e) => esc(e.name)).join(' · ')}</p>
      <div class="hero-actions reveal">
        <a class="btn btn-gold" href="#events">View the Celebrations</a>
        <a class="btn btn-ghost" href="#wishes">Send Your Wishes</a>
      </div>
    </div>
    <div class="hero-art reveal">${coupleSVG({ variant: 'hero' })}</div>
  </div>
  <a class="scroll-cue" href="#story" aria-label="Scroll to continue"><span></span></a>
</section>`;

const [cityA, cityB] = W.celebration.inspiration;
const story = `
<section class="section story" id="story">
  <div class="container narrow">
    <p class="eyebrow reveal">Our Story</p>
    <h2 class="title reveal">${esc(W.celebration.tagline)}</h2>
    ${divider}
    <div class="cities reveal">
      <div class="city"><div class="city-art">${sceneArt.pune()}</div><p class="city-name">${esc(cityA)}</p></div>
      <div class="city-join" aria-hidden="true"><span class="script">&amp;</span></div>
      <div class="city"><div class="city-art">${sceneArt.mumbai()}</div><p class="city-name">${esc(cityB)}</p></div>
    </div>
    <p class="lead reveal">
      Inspired by the spirit of ${esc(cityA)} and ${esc(cityB)}, two families come together in
      <strong>${esc(W.celebration.destination)}</strong> to celebrate ${esc(bride)} and ${esc(groom)}
      over two joyful days of ritual, music and love.
    </p>
  </div>
</section>`;

const scratch = `
<section class="section scratch-section" id="save-the-date">
  <div class="container narrow center">
    <p class="eyebrow reveal">A little surprise</p>
    <h2 class="title reveal">Scratch to Reveal</h2>
    <p class="muted reveal">Gently scratch the golden foil to discover our date.</p>
    <div class="scratch-card reveal" id="scratch-card">
      <div class="scratch-reveal" aria-live="polite">
        <div class="scratch-mono">${monogramSVG({ date: false })}</div>
        <p class="eyebrow">Save the Date</p>
        <p class="scratch-date">${esc(range)}</p>
        <p class="scratch-place">${esc(W.celebration.destination)}</p>
      </div>
      <canvas class="scratch-canvas" aria-hidden="true"></canvas>
    </div>
    <button class="link-btn" id="scratch-reveal" type="button">Reveal without scratching</button>
  </div>
</section>`;

const dayCards = Object.entries(W.celebration.dayLabels)
  .map(([iso, label]) => {
    const p = dateParts(iso);
    return `<div class="day-chip"><span class="day-num">${p.day}</span><span class="day-month">${esc(p.month.toUpperCase())}</span><span class="day-label">${esc(label.toUpperCase())}</span></div>`;
  })
  .join('<span class="day-sep" aria-hidden="true">✦</span>');

const countdown = `
<section class="section countdown-section" id="countdown">
  <div class="container center">
    <p class="eyebrow reveal">Counting every moment</p>
    <h2 class="title reveal">${esc(W.countdown.label)}</h2>
    <div class="countdown reveal" id="countdown-timer" role="timer" aria-live="off">
      ${['days', 'hours', 'minutes', 'seconds'].map((u) => `<div class="cd-unit"><span class="cd-num" data-unit="${u}">00</span><span class="cd-label">${u}</span></div>`).join('')}
    </div>
    <p class="cd-done hidden" id="countdown-done">The celebrations have begun. Thank you for being part of our forever.</p>
    <p class="cd-target reveal" id="countdown-target"></p>
    <div class="days reveal">${dayCards}</div>
  </div>
</section>`;

const eventCards = W.events
  .map((e, i) => {
    const art = eventArt[e.id] ? eventArt[e.id]() : '';
    const p = dateParts(e.date);
    const time = formatTime(e.time);
    return `
    <article class="event-card theme-${esc(e.id)} reveal" style="--d:${i * 90}ms" id="event-${esc(e.id)}">
      <div class="event-art">${art}</div>
      <div class="event-body">
        <p class="event-day">${esc(p.weekday)}</p>
        <h3 class="event-name">${esc(e.name)}</h3>
        <p class="event-date">${esc(formatDate(e.date).toUpperCase())}</p>
        <p class="event-blurb">${esc(e.blurb)}</p>
        <dl class="event-meta">
          <div><dt>Time</dt><dd>${field(time, P.time)}</dd></div>
          <div><dt>Venue</dt><dd>${field(e.venue.name, P.venue)}${e.venue.address ? `<br><span class="addr">${esc(e.venue.address)}</span>` : ''}</dd></div>
          ${e.dressCode ? `<div><dt>Dress</dt><dd>${esc(e.dressCode)}</dd></div>` : ''}
        </dl>
        ${isSafeUrl(e.venue.mapsUrl) ? `<a class="event-map" href="${esc(e.venue.mapsUrl)}" target="_blank" rel="noopener noreferrer">Directions →</a>` : ''}
      </div>
    </article>`;
  })
  .join('');

const events = `
<section class="section events-section" id="events">
  <div class="container">
    <div class="center">
      <p class="eyebrow reveal">${esc(range)}</p>
      <h2 class="title reveal">The Celebrations</h2>
      ${divider}
    </div>
    <div class="events-grid">${eventCards}</div>
  </div>
</section>`;

const parent = (side) => {
  const f = W.family[side];
  return `
  <div class="parent-card reveal">
    <p class="eyebrow">${esc(f.label)}</p>
    <p class="parent-names">${field(f.names, P.parents)}</p>
    ${f.note ? `<p class="muted">${esc(f.note)}</p>` : ''}
  </div>`;
};

const family = `
<section class="section family-section" id="family">
  <div class="container">
    <div class="center">
      <p class="eyebrow reveal">Two Families · One Forever</p>
      <h2 class="title reveal">${esc(W.family.heading)}</h2>
      ${divider}
    </div>
    <div class="family-grid">
      <div class="family-side">
        <p class="family-who script reveal">${esc(bride)}</p>
        ${parent('bride')}
      </div>
      <div class="family-art reveal">${coupleSVG({ variant: 'family' })}</div>
      <div class="family-side">
        <p class="family-who script reveal">${esc(groom)}</p>
        ${parent('groom')}
      </div>
    </div>
  </div>
</section>`;

const venue = `
<section class="section venue-section" id="venue">
  <div class="container">
    <div class="venue-card reveal">
      <div class="venue-art">${sceneArt.sambhajinagar()}</div>
      <div class="venue-body">
        <p class="eyebrow">The Destination</p>
        <h2 class="venue-city">${esc(W.venue.city.toUpperCase())}</h2>
        <p class="venue-msg">“${esc(W.venue.message)}”</p>
        ${divider}
        <dl class="venue-meta">
          <div><dt>Venue</dt><dd>${field(W.venue.name, P.venue)}</dd></div>
          <div><dt>Address</dt><dd>${field(W.venue.address, P.address)}</dd></div>
        </dl>
        ${mapsButton(W.venue.mapsUrl)}
      </div>
    </div>
  </div>
</section>`;

const slides = W.gallery
  .map((g, i) => {
    let media;
    if (g.image) media = `<img src="${esc(g.image)}" alt="${esc(g.caption)}" loading="lazy" draggable="false">`;
    else if (g.art === 'couple') media = coupleSVG({ variant: 'hero' });
    else if (g.art === 'monogram') media = `<div class="slide-mono">${monogramSVG()}</div>`;
    else media = sceneArt[g.art] ? sceneArt[g.art]() : '';
    return `<figure class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${W.gallery.length}: ${esc(g.caption)}">
      <div class="slide-media ${g.art === 'couple' || g.art === 'monogram' ? 'tall' : ''}">${media}</div>
      <figcaption>${esc(g.caption)}</figcaption>
    </figure>`;
  })
  .join('');

const gallery = `
<section class="section gallery-section" id="gallery">
  <div class="container center">
    <p class="eyebrow reveal">Moments &amp; Inspirations</p>
    <h2 class="title reveal">Gallery</h2>
    <p class="muted reveal">Swipe or drag to explore</p>
  </div>
  <div class="gallery reveal" aria-roledescription="carousel" aria-label="Gallery">
    <button class="gal-btn prev" type="button" aria-label="Previous slide">‹</button>
    <div class="gallery-track" id="gallery-track" tabindex="0">${slides}</div>
    <button class="gal-btn next" type="button" aria-label="Next slide">›</button>
    <div class="gal-dots" role="tablist" aria-label="Choose slide"></div>
  </div>
</section>`;

const wishes = `
<section class="section wishes-section" id="wishes">
  <div class="container narrow">
    <div class="center">
      <p class="eyebrow reveal">Blessings &amp; Love</p>
      <h2 class="title reveal">Guest Wishes</h2>
      <p class="muted reveal">Leave a note for ${esc(bride)} &amp; ${esc(groom)}.</p>
    </div>
    <form class="wish-form reveal" id="wish-form" novalidate>
      <label><span>Your name</span><input name="name" type="text" maxlength="60" autocomplete="name" required placeholder="Your name"></label>
      <label><span>Your wish</span><textarea name="message" rows="4" maxlength="${W.wishes.maxLength}" required placeholder="Write your blessings…"></textarea></label>
      <div class="wish-row">
        <span class="wish-count" id="wish-count">0 / ${W.wishes.maxLength}</span>
        <button class="btn btn-gold" type="submit">Send Wishes</button>
      </div>
      <p class="wish-status" id="wish-status" role="status"></p>
    </form>
    <ul class="wish-list" id="wish-list" aria-live="polite"></ul>
  </div>
</section>`;

const closing = `
<section class="section closing" id="closing">
  <div class="container center">
    <div class="closing-art reveal">${coupleSVG({ variant: 'closing' })}</div>
    <div class="closing-mono reveal">${monogramSVG()}</div>
    <p class="closing-tagline reveal">${esc(W.celebration.tagline)}</p>
    <p class="closing-names script reveal">${esc(names[0])} &amp; ${esc(names[1])}</p>
    <p class="closing-meta reveal"><span>${esc(range.toUpperCase())}</span><br><span>${esc(W.celebration.destination.toUpperCase())}</span></p>
    <p class="muted reveal">We can’t wait to celebrate with you.</p>
  </div>
</section>
<footer class="footer"><p>With love · ${esc(names[0])} &amp; ${esc(names[1])} · ${dateParts(W.celebration.endDate).year}</p></footer>`;

const music = `
<button class="music-btn" id="music-btn" type="button" aria-pressed="false" aria-label="Play background music">
  <span class="music-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
  <span class="music-label">Music</span>
</button>`;

/* ───────────── MOUNT ───────────── */
document.body.insertAdjacentHTML('afterbegin', sharedDefs);
document.getElementById('app').innerHTML = `
  ${opening}
  <canvas class="petals" id="petals" aria-hidden="true"></canvas>
  ${nav}
  <main id="main">
    ${hero}${story}${scratch}${countdown}${events}${family}${venue}${gallery}${wishes}${closing}
  </main>
  ${music}
`;

const musicCtl = initMusic(W.music);
initOpening({ onOpen: (withMusic) => withMusic && musicCtl.play() });
initPetals();
initReveal();
initNav();
initCountdown(W);
initScratch();
initGallery();
initWishes(W.wishes);

// Help editors spot details that are still pending.
const pending = document.querySelectorAll('[data-pending]').length;
if (pending && import.meta.env.DEV) {
  console.info(`[wedding] ${pending} detail(s) are still "to be announced". Edit src/config/wedding.config.js to fill them in.`);
}
