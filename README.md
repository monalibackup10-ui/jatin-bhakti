# Bhakti & Jatin · Wedding Invitation Website

**3 February 2027 · Jalaram Resort and Celebrations, Hinganghat (Wardha)** (functions from 2 February)

A mobile-first wedding invitation in sky blue, white, royal blue and antique gold. It's built as a template: names, dates and the destination are set, and every photo and pending detail has a clearly labelled placeholder until you add it.

## The flow

| # | Section | What guests see |
|---|---|---|
| 1 | **Sky opening** | A soft blue sky with small, realistic white clouds (`public/images/sky-blue.webp`, also behind the second page). Background music starts on the first tap (there is no music button). |
| 2 | **Hands and monogram** | Shiv's hand (tripundra, rudraksha mala, trishul charm) glides in from the left and Parvati's (mehendi, jasmine bangles, red dupatta) from the right until his fingertip rests on hers, with a soft glow where they meet; jasmine petals drift between them. Meanwhile the watercolour J&B monogram paints itself onto the sky (`public/images/jb-watercolour.mp4`): the Himalayan peaks and the Kedarnath temple, then the wreath with damru, trishul and Om, the joined blue and red hands, and finally the red and blue JB with its gold ribbon. The clip's white paper is made see-through as it plays (a small WebGL step), and it holds its last frame (`jb-watercolour.webp`, also used with reduced motion). Set `opening.monogramStyle: 'layers'` to go back to the gold ring monogram. Then **"Tap to begin"** drifts in as bold gold letters that float gently. A tap sends out one soft white-and-blue splash, then melts the hands and monogram away into the clouds, which brighten and soften and then fade out in a soft watercolour wash, revealing the invitation page. |
| 3 | **Invitation artwork** | An animated scene (`public/images/temple-pond.mp4`): as the clouds clear, a white watercolour wash wipes across to reveal a temple tower and pillared temple pond at sunset, with Shiv and Parvati walking hand in hand under blossoming branches. It then eases into a sharpened still of its final frame (`temple-pond.webp`, also shown if a phone will not play the video or prefers reduced motion). The small red-and-blue JB initials (cut from the watercolour monogram, `jb-watercolour-letters.webp`), **BHAKTI & JATIN** in spaced gold capitals, the line "As they begin their forever" and a rose flower divider (`rose-divider.webp`) appear one after another (set `hero.showDate: true` to add the date in bold gold, `hero.dateText`). On wide screens the artwork sits on a soft blurred wash of itself. |
| 4 | **Our Moments** | Swipeable gallery of keepsake cards (cream card, gold double border, arched gold photo frame, maroon script caption) with six pre-wedding photos (`public/photos/moment-*.webp`, shown in the order listed in the config) with captions and an `01 / 06` counter. |
| 5 | **Bride / Groom** | "We joyfully invite you…", each side's name and parents, and a blessings line for grandparents. |
| 6 | **A date to remember** | A royal-blue scratch card with gold corner flourishes, a gold lotus and *Scratch Here* in cream. Scratching it reveals the wedding date on a cream card, then a **flip-clock countdown** appears, counting to 12:30 PM on 3 Feb 2027 in India time. (Set `countdown.style: 'envelope'` for the sealed envelope that opens on a tap instead.) |
| 7 | **The Celebrations** | A swipeable carousel of portrait function cards showing the finished invitation cards (still pictures, `public/images/fn-*.webp`, set by each event's `card`) for Mandap Muhurat (2 Feb, 9:30 AM), Phoolon Ki Haldi (2 Feb, 3 PM), Ras Garba (2 Feb, 8 PM onwards) and the Wedding (3 Feb, 12:30 PM onwards). The groom-first version shows the Baarat (3 Feb, 9 AM onwards) third instead of Mandap Muhurat (an event's `only: 'bride-first'` / `'groom-first'` keeps it to one version). An event without a card picture gets the same layout drawn over a picture. |
| 8 | **Venue** | Venue name, address and an "Explore Venue" Google Maps button. |
| 9 | **Two Families, One Beautiful Beginning** | A gold family tree with two intertwined trunks. |
| 10 | **Wishes** | Guests write a blessing; wishes appear as cards in a swipeable carousel. |
| — | **Thank you** | "For being a part of our story", signed by both families, with the red-and-blue JB initials in a round seal (`thanks.monogram`). |

## Adding your photos and details: one file

Everything is in **`src/config/wedding.config.js`**.

### Photos
1. Copy your images into **`public/photos/`** (create the folder). JPG, PNG and WebP all work.
2. Reference them with a relative path such as `'./photos/first-date.jpg'`:

```js
moments: {
  photos: [
    { image: './photos/first-date.jpg', caption: 'Where it all began', alt: 'Short description', focus: '50% 40%' },
    { image: './photos/proposal.jpg',   caption: 'A promise to keep' },
    // add or remove as many as you like
  ],
},
```
Each photo is shown in a 4:5 frame. `focus` (x% y%) chooses which part of a wider or taller photo stays in view; `alt` describes it for screen readers (the caption is used if it is missing).

Other places that take an image:
- `family.bride.photo` and `family.groom.photo`: round portraits in the Bride / Groom section.
- `events[i].image`: replace an event's illustration with your own poster artwork.
- `hero.image`: the full-screen artwork on the first page (currently `./images/temple-pond.webp`; `hero.video` is its animated version, a muted mp4 of the same size that plays once and holds its last frame). To change it, replace that file or point to another one, and update `hero.imageSize` to its width and height in pixels. `hero.textArea` (top / left / width, as percentages of the image) sets where the text is written: keep it over an empty part of the picture. With `hero.layout: 'plate'` the page shows `hero.monogram` (small initials image), the names on one line, `hero.tagline` and the `hero.divider` flower image above the date; leave `layout` out for stacked script names. `hero.background` sets an image behind the artwork (null = a blur of the artwork), `hero.overlay` places a transparent image over it, `hero.dream: true` adds a pastel wash, `hero.sway` lists transparent layers that swing gently (palms, lamps). Set `hero.image: null` to use the illustrated temple scene instead.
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
events: [{ id: 'haldi', date: '2027-02-02', time: '15:00', card: './images/fn-haldi.webp',
           venue: { name: '…', address: '…', mapsUrl: 'https://maps.app.goo.gl/…' } }, …],
venue: { name: '…', address: '…', mapsUrl: 'https://maps.app.goo.gl/…' },
countdown: { date: '2027-02-03', time: '12:30' },   // exact ceremony time
```

The **Explore Venue** button stays disabled ("Map link coming soon") until `venue.mapsUrl` is set to a real Google Maps link.

### Music
The site plays *Vela Milan Ni* (`public/music/vela-milan-ni.mp3`, set in `music.src`). With `src: null`, a soft romantic piano ballad with a warm string pad is generated in the browser instead. To use your own song, put an MP3 in `public/music/` and set `music: { src: './music/song.mp3' }`. The page tries to start the song as soon as it loads; phones and most browsers block sound until the guest touches the page, so usually it begins on that first touch instead, `music.startAt` seconds into the song (currently 10; it loops back to that point; 0 = from the start). There is no on-screen music button; `src/features/music.js` still supports one (an element with `id="music-btn"`) if you want it back.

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
- **GitHub Pages:** pushing to `main` deploys automatically (`.github/workflows/pages.yml`).

Rebuild and redeploy after each change to the config or the photos.

### Two versions: bride first and groom first
The site is built **bride first** ("Bhakti & Jatin", Bhupta & Adhiya Family first). A **groom first** copy ("Jatin & Bhakti", Sadrani Family first, the groom's side first in the invite) comes from the same files:

```bash
npm run build:groom   # groom-first copy only, into dist/groom-first/
npm run build:all     # both: dist/ (bride first) and dist/groom-first/
```

The order is set by `VITE_ORDER` (`.env.groom-first` sets it to `groom-first` for `--mode groom-first`); the config builds the names, family names, blessings line, page title and the list of celebration cards from it. GitHub Pages runs `build:all`, so both are live: the bride-first site at the root and the groom-first one under `/groom-first/`.

### Live on shutterbuggalleries.in
Both versions are also served from the photography site (Hostinger deploys the `shutterbuggalleries.in` repo on every push):

- bride first: https://shutterbuggalleries.in/bhakti-jatin-wedding-invite/
- groom first: https://shutterbuggalleries.in/jatin-bhakti-wedding-invite/

To update them, run `npm run build:all`, copy `dist/` (without `groom-first/`) into `bhakti-jatin-wedding-invite/` and `dist/groom-first/` into `jatin-bhakti-wedding-invite/` in that repo, then push.

### Link previews (WhatsApp, Facebook…)
The page title, description and share image come from `site` in the config. The preview title follows each version's order: "Bhakti & Jatin | Wedding Invitation" (bride first) and "Jatin & Bhakti | Wedding Invitation" (groom first). `site.url` is the address each version is shared from (the shutterbuggalleries.in links above); previews need the full address of the image, so it is built from that. The share image is `public/images/og-image.jpg` (1200×630), a capture of the invite's opening screen.

## Project structure
```
src/config/wedding.config.js   ← all text, dates, photos (edit here)
src/art/hands.js               joined hands (opening)
src/art/hero.js                temple scene, blossoms, family tree, ornaments, clouds
src/art/couple.js              illustrated Maharashtrian bride & groom
src/art/monogram-video.js      opening watercolour monogram clip (white paper made transparent)
src/art/scenes.js              Haldi / Sangeet / Phere / Wedding illustrations
src/features/                  opening, music, carousel, function-card clips, envelope / scratch card, flip clock, wishes, petals
src/styles/main.css            design system and responsive layout
scripts/check-config.mjs       config validator (npm test)
public/photos/                 your photos (create this folder)
```

The previous ivory-and-gold version is saved in git under the tag `v1-ivory`.
