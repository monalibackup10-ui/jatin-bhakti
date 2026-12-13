import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cinzel/400.css';
import '@fontsource/cinzel/500.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/great-vibes/400.css';
import '@fontsource/im-fell-english/400-italic.css';
import './styles/main.css';

import { wedding } from './config/wedding.config.js';
import { formatRange, formatDate, formatTime, dateParts } from './lib/dates.js';
import { esc, isSafeUrl } from './lib/util.js';
import { sharedDefs } from './art/defs.js';
import { monogramSVG } from './art/monogram.js';
import { handsMarkup } from './art/hands.js';
import { monogramLayers } from './art/monogram-layers.js';
import { monogramGold } from './art/monogram-gold.js';
import { leafStripSVG, sareeDrapeSVG } from './art/drapes.js';
import { heroSceneSVG, blossomSVG, treeSVG, ornamentSVG, cloudSVG } from './art/hero.js';

import { initOpening } from './features/opening.js';
import { initPetals } from './features/petals.js';
import { initReveal } from './features/reveal.js';
import { initCarousel } from './features/carousel.js';
import { initScratch } from './features/scratch.js';
import { initFunctionCards } from './features/functions.js';
import { initFlipCountdown } from './features/countdown.js';
import { initWishes } from './features/wishes.js';
import { initMusic } from './features/music.js';

const W = wedding;
const P = W.placeholders;
const names = W.couple.displayOrder.map((k) => W.couple[k].firstName);
const range = formatRange(W.celebration.startDate, W.celebration.endDate);
const weddingDay = formatDate(W.countdown.date); // the wedding day itself

/** A confirmed value, or a clearly labelled "to be announced" placeholder. */
const field = (value, placeholder, cls = '') =>
  value
    ? `<span class="${cls}">${esc(value)}</span>`
    : `<span class="${cls} tba" data-pending="true">${esc(placeholder)}</span>`;

const heading = (eyebrow, title, sub, light = false) => `
  <header class="sec-head reveal ${light ? 'light' : ''}">
    ${ornamentSVG()}
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
    <h2 class="sec-title">${esc(title)}</h2>
    ${sub ? `<p class="sec-sub">${esc(sub)}</p>` : ''}
  </header>`;

const photoOrPlaceholder = (src, alt, label = P.photo) =>
  src
    ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" draggable="false">`
    : `<div class="ph" role="img" aria-label="${esc(label)}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 16h8l3-5h10l3 5h8v22H8Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="24" cy="26" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/></svg><span>${esc(label)}</span></div>`;

const carouselNav = (label) => `
  <div class="car-nav">
    <button class="car-btn prev" type="button" aria-label="Previous ${label}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7M8 12h12"/></svg></button>
    <span class="car-count" aria-live="polite"><b>01</b> / <i>01</i></span>
    <button class="car-btn next" type="button" aria-label="Next ${label}"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7M16 12H4"/></svg></button>
  </div>`;

/* ───────────── 1–2 · OPENING ───────────── */

const opening = `
<div class="opening" id="opening" role="dialog" aria-modal="true" aria-label="Wedding invitation of ${esc(names[0])} and ${esc(names[1])}">
  <div class="sky sky-photo" aria-hidden="true" style="background-image:url('${esc(W.opening.background)}')"></div>
  <div class="op-stage">
    <div class="op-center">
      ${W.opening.monogramStyle === 'layers'
        ? monogramLayers({
          art: Object.fromEntries(Object.entries(W.opening.monogramArt).map(([k, v]) => [k, esc(v)])),
          title: `${esc(W.couple.monogram.first)} & ${esc(W.couple.monogram.second)} monogram`,
        })
        : monogramGold({
          first: esc(W.couple.monogram.first),
          second: esc(W.couple.monogram.second),
          title: `${esc(W.couple.monogram.first)} & ${esc(W.couple.monogram.second)} monogram`,
        })}
      <button class="op-tap" id="open-invite" type="button" aria-label="${esc(W.opening.tapText)}">
        <span class="op-type" data-text="${esc(W.opening.tapText)}" aria-hidden="true"></span>
        <svg class="op-lotus" viewBox="0 0 120 24" aria-hidden="true">
          <path d="M4 15 H 40 M80 15 H 116" stroke="url(#g-gold)" stroke-width="1" fill="none"/>
          <circle cx="40" cy="15" r="1.6" fill="url(#g-gold)"/><circle cx="80" cy="15" r="1.6" fill="url(#g-gold)"/>
          <path d="M60 2 C 66 8, 66 14, 60 19 C 54 14, 54 8, 60 2Z" fill="url(#g-gold)"/>
          <path d="M60 19 C 52 16, 47 10, 46 6 C 52 7, 58 12, 60 19Z M60 19 C 68 16, 73 10, 74 6 C 68 7, 62 12, 60 19Z" fill="url(#g-gold)" opacity=".85"/>
          <path d="M60 20 C 50 20, 43 16, 40 12 C 48 12, 55 15, 60 20Z M60 20 C 70 20, 77 16, 80 12 C 72 12, 65 15, 60 20Z" fill="url(#g-gold)" opacity=".65"/>
        </svg>
      </button>
    </div>
    <div class="op-hands">${handsMarkup({
      groom: esc(W.opening.hands.groom),
      bride: esc(W.opening.hands.bride),
      petals: esc(W.opening.hands.petals || ''),
      alt: `Shiv’s hand with a rudraksha mala and Parvati’s hand with mehendi and jasmine bangles, reaching for each other`,
    })}</div>
    ${W.opening.sideFrames ? leafStripSVG() + sareeDrapeSVG() : ''}
  </div>
</div>`;

/* ───────────── 3 · HERO ───────────── */
const heroNames = `
    <p class="eyebrow h-in" style="--i:0">${esc(W.hero.eyebrow)}</p>
    <h1 class="hero-names">
      <span class="h-in" style="--i:1">${esc(names[0])}</span>
      <span class="amp h-in" style="--i:2">&amp;</span>
      <span class="h-in" style="--i:3">${esc(names[1])}</span>
    </h1>`;
const scrollCue = `<a class="scroll-cue" href="#moments"><span>Scroll</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a>`;

// "plate" layout: monogram, names on one line, a tagline and a flower divider
// above the date, written into the cream sky of a full painting.
const plateText = (H) => `
      ${H.monogram ? `<img class="hfp-mono h-in" style="--i:0" src="${esc(H.monogram)}" alt="" aria-hidden="true" decoding="async">` : ''}
      <h1 class="hero-names">
        <span class="h-in" style="--i:1">${esc(names[0])}</span>
        <span class="amp h-in" style="--i:2">&amp;</span>
        <span class="h-in" style="--i:3">${esc(names[1])}</span>
      </h1>
      ${H.tagline ? `<p class="hfp-tag h-in" style="--i:3.6">${esc(H.tagline)}</p>` : ''}
      ${H.divider ? `<img class="hfp-div h-in" style="--i:4.3" src="${esc(H.divider)}" alt="" aria-hidden="true" decoding="async">` : ornamentSVG('hf-orn h-in')}`;

// A portrait artwork, revealed with a watercolour bleed, names written over it.
function heroFrame(H) {
  const [iw, ih] = H.imageSize || [736, 1308];
  const t = H.textArea || {};
  const plate = H.layout === 'plate';
  return `
<section class="hero hero-frame${plate ? ' hf-plate' : ''}${H.video ? ' hf-has-video' : ''}" id="home" aria-label="Invitation" style="--ar:${iw} / ${ih}; --arn:${(iw / ih).toFixed(4)}">
  ${H.background
    ? `<div class="hf-backdrop hf-sky-photo" aria-hidden="true" style="background-image:url('${esc(H.background)}')"></div>`
    : `<div class="hf-backdrop" aria-hidden="true" style="background-image:url('${esc(H.image)}')"></div>`}
  <div class="sky sky-static hf-sky" aria-hidden="true">${[2, 5, 8, 3].map((s, i) => `<div class="cl cl-h${i + 1}">${cloudSVG(s)}</div>`).join('')}</div>
  <div class="hf">
    <div class="hf-reveal"><div class="hf-art">
      <img class="hf-img" src="${esc(H.image)}" width="${iw}" height="${ih}" alt="${esc(H.imageAlt || '')}" decoding="async" fetchpriority="high">
      ${H.video ? `<video class="hf-img hf-video" src="${esc(H.video)}" muted playsinline preload="auto" aria-hidden="true"></video>` : ''}
      ${(H.sway || []).map((l) => `<img class="hf-sway" src="${esc(l.image)}" alt="" aria-hidden="true" decoding="async" style="--o:${esc(l.origin)}; --a:${Number(l.angle) || 1.5}deg; --d:${Number(l.duration) || 5}s; --dl:${Number(l.delay) || 0}s">`).join('')}
    </div></div>
    ${H.overlay ? `<img class="hf-overlay" src="${esc(H.overlay.image)}" alt="${esc(H.overlay.alt || '')}" decoding="async" style="left:${esc(H.overlay.left)};width:${esc(H.overlay.width)};bottom:${esc(H.overlay.bottom || '0')}">` : ''}
    <div class="hf-text" style="--t:${esc(t.top || '15%')}; --l:${esc(t.left || '20%')}; --w:${esc(t.width || '52%')}">
      ${plate ? plateText(H) : `${heroNames}
      ${ornamentSVG('hf-orn h-in')}`}
      ${H.showDate === false ? '' : `<p class="hero-date h-in" style="--i:5">${esc((H.dateText || weddingDay).toUpperCase())}</p>`}
      ${H.showPlace === false ? '' : `<p class="hero-place h-in" style="--i:6">${esc(W.celebration.destination.toUpperCase())}</p>`}
    </div>
  </div>
  ${H.dream === false ? '' : '<div class="hf-dream" aria-hidden="true"><i></i><i></i><i></i></div>'}
  ${scrollCue}
</section>`;
}

// Fallback when no artwork is set: the illustrated temple scene.
const heroScene = () => `
<section class="hero" id="home" aria-label="Invitation">
  <div class="sky sky-static" aria-hidden="true">${[2, 5, 8, 3].map((s, i) => `<div class="cl cl-h${i + 1}">${cloudSVG(s)}</div>`).join('')}</div>
  ${blossomSVG({ className: 'blossom bl-left' })}
  ${blossomSVG({ className: 'blossom bl-right', seed: 11 })}
  <div class="hero-text">
    ${heroNames}
    <p class="hero-date h-in" style="--i:4">${esc(weddingDay.toUpperCase())}</p>
    <p class="hero-place h-in" style="--i:5">${esc(W.celebration.destination.toUpperCase())}</p>
  </div>
  <div class="hero-art h-in" style="--i:3">${heroSceneSVG()}</div>
  ${scrollCue}
</section>`;

const hero = W.hero.image ? heroFrame(W.hero) : heroScene();

/* ───────────── 4 · OUR MOMENTS ───────────── */
const moments = `
<section class="sec moments" id="moments">
  ${heading('Moments to treasure', W.moments.title, W.moments.subtitle)}
  <div class="carousel reveal" data-carousel aria-roledescription="carousel" aria-label="${esc(W.moments.title)}">
    <div class="car-track" tabindex="0">
      ${W.moments.photos
        .map(
          (m, i) => `
        <figure class="polaroid slide" style="--tilt:${[-2, 1.5, -1, 2][i % 4]}deg" aria-label="Photo ${i + 1} of ${W.moments.photos.length}">
          <div class="pol-img"${m.focus ? ` style="--focus:${esc(m.focus)}"` : ''}>${photoOrPlaceholder(m.image, m.alt || m.caption)}</div>
          <figcaption>${esc(m.caption)}</figcaption>
        </figure>`,
        )
        .join('')}
    </div>
    ${carouselNav('photo')}
  </div>
</section>`;

/* ───────────── 5 · BRIDE / GROOM ───────────── */
const person = (side) => {
  const f = W.family[side];
  const name = W.couple[side].firstName;
  return `
  <div class="person reveal">
    ${f.photo ? `<div class="portrait">${photoOrPlaceholder(f.photo, name)}</div>` : ''}
    <p class="person-role">${side === 'bride' ? 'The Bride' : 'The Groom'}</p>
    <h3 class="person-name">${esc(name)}</h3>
    <p class="person-rel">${esc(f.relation)}</p>
    <p class="person-parents">${field(f.parents, P.parents)}</p>
  </div>`;
};
const family = `
<section class="sec family" id="family">
  ${heading('', W.family.inviteLine, W.family.inviteSub)}
  <div class="family-grid">
    ${person(W.couple.displayOrder[0])}
    <div class="family-amp reveal" aria-hidden="true">&amp;</div>
    ${person(W.couple.displayOrder[1])}
  </div>
  <div class="blessings reveal">
    <p class="eyebrow">With the blessings of</p>
    <p>${field(W.family.blessings, P.blessings)}</p>
    <p class="muted">${esc(W.family.closingLine)}</p>
  </div>
</section>`;

/* ───────────── 6 · A DATE TO REMEMBER ───────────── */
const C = W.countdown;
const letter = (cls) => `
    <div class="${cls}" aria-live="polite">
      <p class="eyebrow">${esc(C.revealTitle)}</p>
      <p class="scratch-date">${esc(formatDate(C.date))}</p>
      <p class="scratch-line">${esc(C.revealLine)}</p>
      <p class="scratch-place">${esc(W.celebration.destination)}</p>
    </div>`;
// A sealed envelope: tap it, the wax seal pops, the flap opens and the letter with the date rises out.
const envelopeCard = () => `
  <div class="scratch envelope reveal" id="scratch-card" role="button" tabindex="0" aria-label="${esc(C.openText || 'Open me')}: open the envelope to see the wedding date">
    <img class="env-inside" src="./images/env-inside.webp" alt="" draggable="false" />
    ${letter('scratch-under env-letter')}
    <img class="env-pocket" src="./images/env-pocket.webp" alt="" draggable="false" />
    <div class="env-flap-wrap" aria-hidden="true">
      <div class="env-flap">
        <img class="env-flap-front" src="./images/env-flap.webp" alt="" draggable="false" />
        <img class="env-flap-back" src="./images/env-flap-in.webp" alt="" draggable="false" />
      </div>
    </div>
    <img class="env-seal" src="./images/env-seal.webp" alt="" draggable="false" />
    <p class="env-open" aria-hidden="true">${esc(C.openText || 'Open me')}</p>
  </div>`;
const scratchCard = () => `
  <div class="scratch reveal" id="scratch-card">
    ${letter('scratch-under')}
    <canvas aria-hidden="true" data-foil-text="${esc(C.foilText)}" data-mono="${esc(W.couple.monogram.first)} ✦ ${esc(W.couple.monogram.second)}"></canvas>
    <span class="scratch-sheen" aria-hidden="true"></span>
  </div>
  <button class="link-btn" id="scratch-reveal" type="button">Reveal without scratching</button>`;
const countdown = `
<section class="sec date-sec" id="date">
  ${heading('A little secret awaits', C.title, C.hint)}
  ${C.style === 'envelope' ? envelopeCard() : scratchCard()}
  <div class="countdown-wrap" id="countdown-wrap" hidden>
    ${ornamentSVG()}
    <h3 class="sec-title small">${esc(C.timerTitle)}</h3>
    <div class="flipclock" id="flipclock" role="timer" aria-label="Time until the wedding ceremony">
      ${['days', 'hours', 'minutes', 'seconds']
        .map((u) => `<div class="fc-unit" data-unit="${u}"><div class="fc-digits"></div><span class="fc-label">${u}</span></div>`)
        .join('')}
    </div>
    <p class="fc-target" id="fc-target"></p>
    <p class="fc-done" id="fc-done" hidden>The celebrations have begun. Thank you for being part of our forever.</p>
  </div>
</section>`;

/* ───────────── 7 · THE CELEBRATIONS ───────────── */
// A portrait function card: the event's animated invitation clip, or (without one) the same
// layout drawn over a picture. Venue and directions sit under it.
const eventCard = (e, i) => {
  const p = dateParts(e.date);
  const time = e.time ? `${formatTime(e.time)}${e.onwards ? ' onwards' : ''}` : null;
  const media = e.video
    ? `<video class="fn-video" src="${esc(e.video)}"${e.poster ? ` poster="${esc(e.poster)}"` : ''} muted playsinline preload="none" aria-hidden="true"></video>
      <button class="fn-replay" type="button" aria-label="Play the ${esc(e.name)} invitation again"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg></button>`
    : `${e.image ? `<img class="fn-bg" src="${esc(e.image)}" alt="" loading="lazy" draggable="false">` : ''}
      <div class="fn-text" aria-hidden="true">
        <p class="fn-name">${esc(e.name)}</p>
        <span class="fn-rule"></span>
        <p class="fn-day">${esc(p.weekday)}</p>
        <p class="fn-date">${esc(formatDate(e.date))}</p>
        ${time ? `<p class="fn-time">${esc(time)}</p>` : ''}
      </div>`;
  return `
  <article class="fn-card slide" aria-label="${esc(e.name)}, ${i + 1} of ${W.events.length}">
    <div class="fn-frame${e.video ? '' : ' fn-drawn'}">${media}</div>
    <div class="fn-info">
      <h3 class="sr-only">${esc(e.name)}</h3>
      <p class="sr-only">${esc(p.weekday)}, ${esc(formatDate(e.date))}${time ? `, ${esc(time)}` : ''}</p>
      <p class="fn-venue"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>${field(e.venue.name, P.venue)}</p>
      ${e.dressCode ? `<p class="fn-dress">${esc(e.dressCode)}</p>` : ''}
      ${isSafeUrl(e.venue.mapsUrl) ? `<a class="poster-map" href="${esc(e.venue.mapsUrl)}" target="_blank" rel="noopener noreferrer">Directions →</a>` : ''}
    </div>
  </article>`;
};
const celebrations = `
<section class="sec celebrations" id="celebrations">
  ${heading(range, W.celebrationsTitle, W.celebrationsSub, true)}
  <div class="carousel reveal" data-carousel aria-roledescription="carousel" aria-label="${esc(W.celebrationsTitle)}">
    <div class="car-track" tabindex="0">${W.events.map(eventCard).join('')}</div>
    ${carouselNav('event')}
  </div>
</section>`;

/* ───────────── 8 · VENUE ───────────── */
const V = W.venue;
const venue = `
<section class="sec venue" id="venue">
  <div class="venue-card reveal">
    ${ornamentSVG()}
    <p class="eyebrow">${esc(V.city)}</p>
    <h2 class="sec-title">${esc(V.title)}</h2>
    <p class="venue-name">${field(V.name, P.venue)}</p>
    <p class="venue-addr">${field(V.address, P.address)}</p>
    <p class="venue-msg">“${esc(V.message)}”</p>
    ${
      isSafeUrl(V.mapsUrl)
        ? `<a class="btn btn-blue" href="${esc(V.mapsUrl)}" target="_blank" rel="noopener noreferrer">${esc(V.buttonText)} <span aria-hidden="true">→</span></a>`
        : `<button class="btn btn-blue" type="button" disabled>${esc(P.map)}</button>`
    }
  </div>
</section>`;

/* ───────────── 9 · TWO FAMILIES ───────────── */
const beginning = `
<section class="sec beginning" id="beginning">
  <div class="tree reveal">${treeSVG()}</div>
  <h2 class="sec-title reveal">${esc(W.beginning.title)}</h2>
  <p class="sec-sub reveal">${esc(W.beginning.line)}</p>
</section>`;

/* ───────────── 10 · WISHES ───────────── */
const wishes = `
<section class="sec wishes" id="wishes">
  ${heading('Blessings & love', W.wishes.title, W.wishes.subtitle, true)}
  <form class="wish-form reveal" id="wish-form" novalidate>
    <label><span>Your name</span><input name="name" type="text" maxlength="60" autocomplete="name" required placeholder="Your name"></label>
    <label><span>Your wish</span><textarea name="message" rows="4" maxlength="${W.wishes.maxLength}" required placeholder="Write your blessings…"></textarea></label>
    <div class="wish-row"><span class="wish-count" id="wish-count">0 / ${W.wishes.maxLength}</span><button class="btn btn-gold" type="submit">Send your wish ✦</button></div>
    <p class="wish-status" id="wish-status" role="status"></p>
  </form>
  <div class="carousel wish-carousel reveal" id="wish-carousel" aria-roledescription="carousel" aria-label="Guest wishes">
    <div class="car-track" id="wish-track" tabindex="0"></div>
    ${carouselNav('wish')}
  </div>
</section>`;

/* ───────────── THANK YOU ───────────── */
const T = W.thanks;
const thanks = `
<footer class="thanks" id="thanks">
  ${ornamentSVG()}
  <p class="eyebrow">${esc(T.eyebrow)}</p>
  <h2 class="thanks-title">${esc(T.title)}</h2>
  <p class="thanks-line">${esc(T.line)}</p>
  <p class="eyebrow">${esc(T.signoff)}</p>
  <p class="thanks-fam">${field(W.family.bride.familyName, P.brideFamily)} <span class="amp">&amp;</span> ${field(W.family.groom.familyName, P.groomFamily)}</p>
  <div class="thanks-mono">${monogramSVG()}</div>
  <p class="thanks-meta">${esc(names[0])} &amp; ${esc(names[1])} · ${esc(weddingDay)}</p>
</footer>`;

const musicBtn = `
<button class="music-btn" id="music-btn" type="button" aria-pressed="false" aria-label="Mute music">
  <svg class="ic-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z"/><path class="w" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>
  <svg class="ic-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z"/><path class="w" d="M16 9l5 6M21 9l-5 6"/></svg>
</button>`;

/* ───────────── MOUNT ───────────── */
document.body.insertAdjacentHTML('afterbegin', sharedDefs);
document.getElementById('app').innerHTML = `
  ${opening}
  <canvas class="petals" id="petals" aria-hidden="true"></canvas>
  <main id="main">${hero}${moments}${family}${countdown}${celebrations}${venue}${beginning}${wishes}</main>
  ${thanks}
  ${musicBtn}`;

const music = initMusic(W.music);
initOpening({ music });
initPetals();
initReveal();
document.querySelectorAll('[data-carousel]').forEach((el) => initCarousel(el));
initFunctionCards(document.getElementById('celebrations'));
initScratch({ onReveal: () => initFlipCountdown(W) });
initWishes(W.wishes);

if (import.meta.env.DEV) {
  const pending = document.querySelectorAll('[data-pending], .ph').length;
  if (pending) console.info(`[wedding] ${pending} placeholder(s) left. Edit src/config/wedding.config.js.`);
}
