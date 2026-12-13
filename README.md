# Jatin & Bhakti · Wedding Invitation Website

**23–24 February 2027 · Sambhaji Nagar**

A mobile-first wedding invitation in sky blue, white, royal blue and antique gold. It's built as a template: names, dates and the destination are set, and every photo and pending detail has a clearly labelled placeholder until you add it.

## The flow

| # | Section | What guests see |
|---|---|---|
| 1 | **Sky opening** | A soft blue sky with small, realistic white clouds (`public/images/sky-blue.webp`, also behind the second page). Background music starts on the first tap; a mute button stays in the top-right corner. |
| 2 | **Hands and monogram** | Shiv's hand (tripundra, rudraksha mala, trishul charm) glides in from the left and Parvati's (mehendi, jasmine bangles, red dupatta) from the right until they almost touch; jasmine petals drift between them. Meanwhile the gold J&B monogram plays: the ring draws itself, the JB is written in with a gold shimmer, the peacocks, elephant and domes bloom up. Then **"Tap to begin"** drifts in as bold gold letters that float gently. A small finger taps under the prompt to show where to tap. A tap sends out one soft white-and-blue splash, then melts the hands and monogram away into the clouds, which brighten and soften and then fade out in a soft watercolour wash, revealing the invitation page. |
| 3 | **Invitation artwork** | A watercolour beach scene (`public/images/beach-temple.webp`, its sky transparent so the same blue-and-white clouds as the opening show through): a temple, palms, hanging brass lamps and bells, and Shiv and Parvati walking hand in hand by the sea. It bleeds in like wet paint; the palm fronds, the hanging brass lamps and the bell then sway softly in the breeze (`hero.sway`: separate transparent layers, each swinging around its own hanging point). The small gold JB monogram, **JATIN & BHAKTI** in spaced gold capitals, the line "As they begin their forever", a rose flower divider (`rose-divider.webp`) and the date in bold gold (`hero.dateText`) appear one after another. On wide screens the artwork sits on a soft blurred wash of itself. |
| 4 | **Our Moments** | Swipeable polaroid gallery with captions and an `01 / 08` counter. |
| 5 | **Bride / Groom** | "We joyfully invite you…", each side's name and parents, and a blessings line for grandparents. |
| 6 | **A date to remember** | A blue-and-gold scratch card reveals the date, then a **flip-clock countdown** appears, counting to 24 Feb 2027 in India time. |
| 7 | **The Celebrations** | One illustrated poster per event (Haldi, Sangeet, Phere, Wedding Ceremony), each showing its date, time and venue, in a swipeable carousel. |
| 8 | **Venue** | Venue name, address and an "Explore Venue" Google Maps button. |
| 9 | **Two Families, One Beautiful Beginning** | A gold family tree with two intertwined trunks. |
| 10 | **Wishes** | Guests write a blessing; wishes appear as cards in a swipeable carousel. |
| — | **Thank you** | "For being a part of our story", signed by both families. |

## Adding your photos and details: one file

Everything is in **`src/config/wedding.config.js`**.

### Photos
1. Copy your images into **`public/photos/`** (create the folder). JPG, PNG and WebP all work.
2. Reference them with a relative path such as `'./photos/first-date.jpg'`:

```js
moments: {
  photos: [
    { image: './photos/first-date.jpg', caption: 'Where it all began' },
    { image: './photos/proposal.jpg',   caption: 'A promise to keep' },
    // add or remove as many as you like
  ],
},
```

Other places that take an image:
- `family.bride.photo` and `family.groom.photo`: round portraits in the Bride / Groom section.
- `events[i].image`: replace an event's illustration with your own poster artwork.
- `hero.image`: the full-screen artwork on the first page (currently `./images/beach-temple.webp`). To change it, replace that file or point to another one, and update `hero.imageSize` to its width and height in pixels. `hero.textArea` (top / left / width, as percentages of the image) sets where the text is written: keep it over an empty part of the picture. With `hero.layout: 'plate'` the page shows `hero.monogram` (small initials image), the names on one line, `hero.tagline` and the `hero.divider` flower image above the date; leave `layout` out for stacked script names. `hero.background` sets an image behind the artwork (null = a blur of the artwork), `hero.overlay` places a transparent image over it, `hero.dream: true` adds a pastel wash. Set `hero.image: null` to use the illustrated temple scene instead. The current artwork was taken from a screen recording, so it is only 814×1362; a larger original (around 1500×2500) will look sharper.
- `opening.groomHand`: `'blue'` (matches the artwork) or `'natural'`. `opening.sideFrames: false` removes the leaves and saree border.

Recommended sizes: gallery photos are portrait (4:5), for example 1200×1500. Compress large phone photos first (for example with squoosh.app) so the site loads quickly.

### Pending details
Leave anything unconfirmed as `null`. It then shows as a labelled placeholder ("Time to be announced", "Names to be announced", and so on), never a blank.

```js
family: {
  bride: { parents: 'Mr. & Mrs. …', familyName: 'The … Family' },
  groom: { parents: 'Mr. & Mrs. …', familyName: 'The … Family' },
  blessings: 'Smt. & Shri …',
},
events: [{ id: 'haldi', date: '2027-02-23', time: '10:00',
           venue: { name: '…', address: '…', mapsUrl: 'https://maps.app.goo.gl/…' } }, …],
venue: { name: '…', address: '…', mapsUrl: 'https://maps.app.goo.gl/…' },
countdown: { date: '2027-02-24', time: '11:30' },   // exact ceremony time (optional)
```

The **Explore Venue** button stays disabled ("Map link coming soon") until `venue.mapsUrl` is set to a real Google Maps link.

### Music
By default, a gentle santoor-and-tanpura style melody is generated in the browser. To use your own song, put an MP3 in `public/music/` and set `music: { src: './music/song.mp3' }`. Browsers only allow sound after a guest's first tap, so music begins on that first touch. The mute button turns it off and on.

### Wishes
By default, each guest's wishes are saved only in their own browser. To collect everyone's wishes in one place, set `wishes.endpoint` to a form backend that accepts a JSON POST of `{ name, message, createdAt }` and returns a JSON list on GET, for example a Google Apps Script web app or Formspree.

### Check your edits
```bash
npm test
```
This validates the dates, the countdown date, the map links and the photo paths, and lists what's still pending.

## Run locally
```bash
npm install
```
```bash
npm run dev
```

## Build and deploy
```bash
npm run build
```
This creates the static site in **`dist/`**. Asset paths are relative, so it works on any static host:

- **Netlify:** drag `dist/` onto https://app.netlify.com/drop, or connect the repo (build `npm run build`, publish `dist`).
- **Vercel / Cloudflare Pages:** import the repo; framework preset "Vite", output `dist`.
- **Hostinger / cPanel:** upload the *contents* of `dist/` into `public_html`.
- **GitHub Pages:** `npx gh-pages -d dist`.

Rebuild and redeploy after each change to the config or the photos.

## Project structure
```
src/config/wedding.config.js   ← all text, dates, photos (edit here)
src/art/hands.js               joined hands (opening)
src/art/hero.js                temple scene, blossoms, family tree, ornaments, clouds
src/art/couple.js              illustrated Maharashtrian bride & groom
src/art/monogram.js            floral S&R crest
src/art/scenes.js              Haldi / Sangeet / Phere / Wedding illustrations
src/features/                  opening, music, carousel, scratch card, flip clock, wishes, petals
src/styles/main.css            design system and responsive layout
scripts/check-config.mjs       config validator (npm test)
public/photos/                 your photos (create this folder)
```

The previous ivory-and-gold version is saved in git under the tag `v1-ivory`.
