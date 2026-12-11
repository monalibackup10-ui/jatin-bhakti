# Snehal & Rohan — Wedding Invitation Website

**23–24 February 2027 · Sambhaji Nagar**
*"Two Cities. Two Families. One Forever."*

A premium, mobile-first wedding invitation in ivory, champagne gold, antique gold, sage and dusty rose. The style is modern luxury with traditional Maharashtrian details. There are no photographs: everything is drawn as watercolour-style illustration, so the site needs no image files.

## What's on the site

| Section | Contents |
| --- | --- |
| Opening | Two ivory doors that part to reveal the site, with the S&R crest and the illustrated couple. Guests choose **Open the Invitation** (music on) or **Open without music**. |
| Hero | Snehal & Rohan · 23–24 FEBRUARY 2027 · SAMBHAJI NAGAR · tagline · couple illustration |
| Our Story | Pune & Mumbai as creative inspiration, celebrating in Sambhaji Nagar |
| Scratch card | Gold foil that guests scratch to reveal the date (works with touch, mouse and pen; there's also a "reveal" link) |
| Countdown | Live countdown to the Wedding Ceremony, 24 Feb 2027, in Asia/Kolkata time. Date chips: *23 Feb – Celebrations Begin*, *24 Feb – The Wedding Day* |
| Events | Four illustrated cards: Haldi, Sangeet (23 Feb), Phere, Wedding Ceremony (24 Feb), each with time and venue fields you can edit |
| Family | Bride's and groom's parents, shown as clearly labelled "Names to be announced" until filled in |
| Venue | SAMBHAJI NAGAR, the venue message, venue name, address and map link (each pending until filled in) |
| Gallery | Swipeable carousel: touch swipe, mouse drag, arrows, dots and keyboard |
| Guest Wishes | Form with validation; wishes are saved on the guest's device, or sent to a server you configure |
| Closing | The couple, the crest, the tagline and the dates |
| Throughout | Floating flower petals, cinematic scroll reveals, a music on/off button, a section bar at the top |

The **custom floral S&R crest** is used in the opening, hero, scratch card, top bar, gallery and closing.
The **illustrated couple** is a single drawing (`src/art/couple.js`), reused in the opening, hero, family section, gallery and closing, so it always looks the same.

## Editing wedding details: one file

Everything is in **`src/config/wedding.config.js`**.

* Leave anything unconfirmed as `null`. It then shows as a labelled placeholder such as *"Time to be announced"*, never a blank or a made-up value.
* Dates are `YYYY-MM-DD`; times are 24-hour `HH:MM`, in the `timezone` set in the file (`Asia/Kolkata`).

Common updates:

```js
// Event time and venue
{ id: 'haldi', date: '2027-02-23', time: '10:00',
  venue: { name: 'Venue name', address: 'Street, Area, Sambhaji Nagar',
           mapsUrl: 'https://maps.app.goo.gl/…' } }

// Countdown to the exact ceremony time (otherwise it counts to the start of 24 Feb)
countdown: { date: '2027-02-24', time: '11:30', … }

// Main venue
venue: { city: 'Sambhaji Nagar', name: '…', address: '…', mapsUrl: 'https://maps.app.goo.gl/…' }

// Parents
family: { bride: { label: "Bride's Parents", names: 'Mr. & Mrs. …' },
          groom: { label: "Groom's Parents", names: 'Mr. & Mrs. …' } }
```

A map button only appears once a real Google Maps link is set. The site never makes up a map destination.

Optional extras:
* **Music file:** put an MP3 in `public/music/` and set `music.src: './music/your-track.mp3'`. Without one, a gentle santoor-and-tanpura style melody is generated in the browser.
* **Real photos later:** put images in `public/photos/` and set `image: './photos/name.jpg'` on any gallery item.
* **Shared guest wishes:** set `wishes.endpoint` to a form backend that accepts a JSON POST of `{ name, message, createdAt }`, for example Formspree or a Google Apps Script web app. Without it, each guest's wishes are stored in their own browser.

After editing, run the check:

```bash
npm test
```

It confirms the dates are valid, the countdown date matches the Wedding Ceremony date, every event falls within 23–24 Feb, and any map links are real Google Maps links. It also lists which details are still pending.

## Run locally

```bash
npm install
```

```bash
npm run dev
```

Open the address it prints, usually http://localhost:5173.

## Build

```bash
npm run build
```

This creates a static site in `dist/`. Asset paths are relative, so the folder works on any static host, including in a sub-folder. To preview the built site:

```bash
npm run preview
```

## Deploy

Any static host works. Settings: **build command** `npm run build`, **output folder** `dist`, Node 18 or newer.

**Netlify**: either drag the `dist/` folder onto https://app.netlify.com/drop, or connect the Git repository with the settings above.

**Vercel**: import the repository; Vercel detects Vite automatically. Or use the command line:

```bash
npx vercel --prod
```

**GitHub Pages**: build, then publish `dist/`, for example:

```bash
npx gh-pages -d dist
```

**Hostinger / cPanel / any web hosting**: run `npm run build`, then upload the *contents* of `dist/` into `public_html` (or the domain's folder) using File Manager or FTP.

**Cloudflare Pages**: framework preset "Vite", build command `npm run build`, output `dist`.

After each edit to `wedding.config.js`, rebuild and redeploy.

## Project structure

```
src/
  config/wedding.config.js   ← all wedding details (edit here)
  art/monogram.js            custom floral S&R crest
  art/couple.js              illustrated Maharashtrian bride & groom (one drawing, reused)
  art/scenes.js              Haldi, Sangeet, Phere and Wedding illustrations + gallery scenes
  art/defs.js                shared watercolour filters and gold gradients
  features/                  opening, countdown, scratch card, gallery, wishes, music, petals, reveals, nav
  lib/dates.js               timezone-aware date and countdown maths
  styles/main.css            design system and responsive layouts
scripts/check-config.mjs     config validator (npm test)
```

Fonts (Cormorant Garamond, Cinzel, Great Vibes) are bundled with the site, so it makes no calls to outside font services.

## Accessibility & performance

* Mobile-first layouts, tested at 320px, 390px and 1440px widths with no sideways scrolling.
* Respects the "reduce motion" setting (petals and animations are turned off).
* Keyboard-friendly: gallery arrow keys, visible focus outlines, a no-scratch reveal link, and labelled music controls.
* Guest wishes are escaped before display, so they can't inject code into the page.
* About 24 kB of gzipped JavaScript; no external runtime libraries.
