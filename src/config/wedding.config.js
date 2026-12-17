/**
 * ============================================================
 *  JATIN & BHAKTI — CENTRAL WEDDING CONFIGURATION
 * ============================================================
 *  Every piece of text, every date and every photo on the website
 *  comes from this one file. Edit it and rebuild (npm run build).
 *
 *  PENDING DETAILS
 *  - Leave a value as `null` until it is confirmed.
 *  - `null` shows on the site as a clearly labelled placeholder
 *    (e.g. "Venue to be announced"), never a blank or a guess.
 *
 *  PHOTOS
 *  - Put photo files in  public/photos/  and reference them as
 *    './photos/your-file.jpg'. JPG, PNG or WebP all work.
 *
 *  FORMATS
 *  - Dates: "YYYY-MM-DD". Times: 24-hour "HH:MM" (e.g. "18:30"),
 *    read in the `timezone` below.
 * ============================================================
 */

// NAME ORDER: the site is built bride first ("Bhakti & Jatin"). Building with
// VITE_ORDER=groom-first (npm run build:groom) puts the groom first everywhere
// instead: names, families, the blessings line, the page title.
const ORDER =
  (import.meta.env && import.meta.env.VITE_ORDER) ||
  (typeof process !== 'undefined' && process.env && process.env.VITE_ORDER) ||
  'bride-first';
const GROOM_FIRST = ORDER === 'groom-first';
const BRIDE = 'Bhakti';
const GROOM = 'Jatin';
const BRIDE_FAMILY = 'Bhupta & Adhiya Family';
const GROOM_FAMILY = 'Sadrani Family';
const [N1, N2] = GROOM_FIRST ? [GROOM, BRIDE] : [BRIDE, GROOM];
const [F1, F2] = GROOM_FIRST ? [GROOM_FAMILY, BRIDE_FAMILY] : [BRIDE_FAMILY, GROOM_FAMILY];

export const wedding = {
  couple: {
    bride: { firstName: BRIDE },
    groom: { firstName: GROOM },
    // Order the names appear in (see NAME ORDER above).
    displayOrder: GROOM_FIRST ? ['groom', 'bride'] : ['bride', 'groom'],
    monogram: { first: 'J', second: 'B' },
  },

  timezone: 'Asia/Kolkata',

  celebration: {
    startDate: '2027-02-02', // Mandap Muhurat (bride-first version), Phoolon Ki Haldi and Ras Garba
    endDate: '2027-02-03', // the wedding day
    destination: 'Hinganghat',
    tagline: 'Two Cities. Two Families. One Forever.',
  },

  /* 1–2 · OPENING (sky, joined hands, monogram) */
  opening: {
    tapText: 'Tap to begin', // typed out letter by letter
    // Monogram shown after the handshake:
    // 'layers' the gold J&B monogram below: the gold ring draws itself, the JB is written in
    //          with a gold shimmer, then the peacocks, elephant, domes and leaves bloom in;
    // 'gold'   a drawn gold circle with a laurel, couple.monogram initials and a watercolour skyline;
    // 'video'  the watercolour J&B clip below, played once on the sky (its white paper made see-through).
    monogramStyle: 'video',
    // Watercolour J&B monogram clip (white background) and its last frame as a still.
    monogramVideo: {
      src: './images/jb-watercolour.mp4',
      still: './images/jb-watercolour.webp',
    },
    // Transparent layers of the same size, cut from the gold J&B monogram animation.
    monogramArt: {
      ring: './images/jb-gold-ring.webp',
      letters: './images/jb-gold-letters.webp',
      scene: './images/jb-gold-scene.webp',
    },
    // Full-screen background of the opening (blue sky with white clouds).
    background: './images/sky-blue.webp',
    // The two hands that slide in and join (transparent images in public/images/).
    // Transparent layers of the same size (736 × 640), cut from the reaching-hands artwork.
    hands: {
      groom: './images/hands-shiv.webp',
      bride: './images/hands-parvati.webp',
      petals: './images/hands-petals.webp', // jasmine petals between the hands ('' for none)
    },
    // Banana leaves on the left edge and the red saree border on the right edge.
    sideFrames: false,
  },

  /* 3 · HERO (temple scene). Set `image` to replace the illustration with your own artwork/photo. */
  hero: {
    eyebrow: 'The wedding of',
    // The first page of the invitation: a portrait artwork shown full-screen,
    // revealed with a watercolour bleed, with the names and date written over it.
    // Put the file in public/images/ and reference it relatively.
    // Set image to null to use the built-in illustrated temple scene instead.
    // layout 'plate': monogram, names on one line, tagline and flower divider
    // above the date (leave it out for the stacked script names).
    layout: 'plate',
    image: './images/temple-pond.webp', // also the still shown if the video cannot play
    imageAlt: 'Shiv and Parvati walking hand in hand by a temple pond at sunset, under blossoming branches, a temple tower beside them',
    // Optional animated version of the artwork (muted mp4, same size as the image).
    // It plays once as the clouds clear, then eases into the sharper still image.
    video: './images/temple-pond.mp4',
    // Full-screen background behind the artwork. null = a soft blur of the artwork itself.
    background: null,
    imageSize: [1152, 1632], // width, height in pixels (keeps the layout exact)
    // The empty area of the artwork where the names and date are written,
    // as percentages of the image. Adjust if you change the artwork.
    textArea: { top: '17%', left: '9%', width: '82%' },
    monogram: './images/jb-watercolour-letters.webp', // small JB initials above the names, from the watercolour monogram (null for none)
    tagline: 'As they begin their forever',
    divider: './images/rose-divider.webp', // flower separator between the names and the date
    // Date written under the names on this page (null = the celebration dates below).
    dateText: '3rd February 2027',
    showDate: false, // the date line under the divider (true to show dateText)
    showPlace: false, // the place line under the date
    // Parts of the artwork that sway softly in the breeze: transparent images the
    // same size as the artwork, each swinging around its own hanging point
    // (origin, in % of the artwork) by ± angle degrees. [] for a still picture.
    sway: [],
    overlay: null, // optional transparent image placed over the artwork: { image, alt, left, width, bottom }
    dream: false, // pastel dreamy wash over the page
  },

  /* 4 · OUR MOMENTS (swipeable photo gallery). Add as many as you like. */
  moments: {
    title: 'Our Moments',
    subtitle: 'The little moments. The lasting memories.',
    // image: a file in public/photos/; focus: which part stays in the 4:5 frame
    // (x% y%, optional); alt: a short description for screen readers.
    photos: [
      { image: './photos/moment-4.webp', focus: '55% 50%', caption: 'A flower for her hair', alt: 'Jatin tucking a flower into Bhakti’s hair in a sunlit forest' },
      { image: './photos/moment-8.webp', focus: '50% 60%', caption: 'Laughing our way to forever', alt: `${N1} and ${N2} holding hands on a green hillside` },
      { image: './photos/moment-2.webp', focus: '54% 50%', caption: 'Lost in each other', alt: `${N1} and ${N2} close together in a green forest by a waterfall` },
      { image: './photos/moment-3.webp', focus: '50% 70%', caption: 'By the waterfall, just us two', alt: `${N1} and ${N2} sitting on a fallen log in front of a waterfall` },
      { image: './photos/moment-9.webp', focus: '50% 45%', caption: 'Wrapped in laughter', alt: `${N1} and ${N2} laughing as he hugs her from behind on a grassy field` },
      { image: './photos/moment-7.webp', focus: '64% 50%', caption: 'Under the evening lights', alt: `${N1} and ${N2} in silhouette against warm lights at night` },
    ],
  },

  /* 5 · BRIDE / GROOM: each side's parents and family */
  family: {
    inviteLine: 'We joyfully invite you',
    inviteSub: 'to celebrate the wedding of',
    bride: {
      photo: null, // optional portrait: './photos/bride.jpg'
      relation: 'Daughter of',
      parents: 'Purushottam and Late\u00a0Charulata Adhiya', // \u00a0 keeps "Late Charulata" on one line
      familyName: BRIDE_FAMILY, // used in the thank-you sign-off
    },
    groom: {
      photo: null,
      relation: 'Son of',
      parents: 'Dineshbhai and Rachanaben Sadrani',
      familyName: GROOM_FAMILY,
    },
    // Grandparents or elders whose blessings you'd like to mention.
    blessings: `${F1}\n& ${F2}`, // \n: the line break between the two families
    closingLine: 'and all our loved ones',
  },

  /* 6 · A DATE TO REMEMBER: scratch card + flip countdown */
  countdown: {
    title: 'A date to remember',
    hint: 'Scratch the card to reveal our special day.',
    // 'envelope': a sealed watercolour envelope that opens when tapped and a letter with the date
    // pops up (pictures: public/images/env-*.webp). 'scratch': a royal-blue card with gold flourishes you scratch.
    style: 'scratch',
    openText: 'Open me', // written on the envelope
    foilText: 'Scratch Here', // written on the scratch card
    revealTitle: 'Wedding Date',
    revealLine: 'Our forever begins',
    timerTitle: 'Countdown to Forever',
    date: '2027-02-03',
    time: '12:30', // the wedding ceremony, 12:30 PM onwards
  },

  /* 7 · THE CELEBRATIONS: one portrait function card per event, in order.
     `video`: the animated invitation clip for the event (muted; it plays when the card
     comes into view and then stays on its last frame), `poster`: a still of its last frame.
     Without a video the card is drawn on the page over `image`. `onwards: true` adds "onwards"
     after the time. The "wedding" event is the ceremony the countdown counts to. */
  celebrationsTitle: 'The Celebrations',
  celebrationsSub: 'Come for the rituals. Stay for the memories.',
  events: [
    {
      id: 'mandap',
      only: 'bride-first', // shown in the bride-first version only
      name: 'Mandap Muhurat',
      date: '2027-02-02',
      time: '09:30',
      card: './images/fn-mandap.webp', // the finished invitation card (name, date and time are part of the picture)
      venue: { name: 'Jalaram Resort and Celebrations', address: 'Hinganghat, Wardha, Maharashtra', mapsUrl: 'https://share.google/xW2aTlbt9fZ0xWwaD' },
      dressCode: null,
    },
    {
      id: 'haldi',
      name: 'Phoolon Ki Haldi',
      date: '2027-02-02',
      time: '15:00',
      card: './images/fn-haldi.webp', // the finished invitation card (name, date and time are part of the picture)
      venue: { name: 'Jalaram Resort and Celebrations', address: 'Hinganghat, Wardha, Maharashtra', mapsUrl: 'https://share.google/xW2aTlbt9fZ0xWwaD' },
      dressCode: null,
    },
    {
      id: 'garba',
      name: 'Ras Garba',
      date: '2027-02-02',
      time: '20:00',
      onwards: true,
      card: './images/fn-garba.webp', // the finished invitation card (name, date and time are part of the picture)
      venue: { name: 'Jalaram Resort and Celebrations', address: 'Hinganghat, Wardha, Maharashtra', mapsUrl: 'https://share.google/xW2aTlbt9fZ0xWwaD' },
      dressCode: null,
    },
    {
      id: 'baarat',
      only: 'groom-first', // shown in the groom-first version only
      name: 'Baarat',
      date: '2027-02-03',
      time: '09:00',
      onwards: true,
      card: './images/fn-baarat.webp',
      venue: { name: 'Jalaram Resort and Celebrations', address: 'Hinganghat, Wardha, Maharashtra', mapsUrl: 'https://share.google/xW2aTlbt9fZ0xWwaD' },
      dressCode: null,
    },
    {
      id: 'wedding',
      name: 'Wedding',
      date: '2027-02-03',
      time: '12:30',
      onwards: true,
      card: './images/fn-wedding.webp', // the finished invitation card (name, date and time are part of the picture)
      venue: { name: 'Jalaram Resort and Celebrations', address: 'Hinganghat, Wardha, Maharashtra', mapsUrl: 'https://share.google/xW2aTlbt9fZ0xWwaD' },
      dressCode: null,
    },
  ].filter((e) => !e.only || e.only === ORDER), // `only`: 'bride-first' or 'groom-first' for an event in one version

  /* 8 · VENUE: mapsUrl must be a real Google Maps link (or a share.google link) (no button link until then). */
  venue: {
    title: 'The Venue',
    city: 'Hinganghat · Wardha',
    message: 'Join us as we celebrate our beautiful beginning.',
    name: 'Jalaram Resort and Celebrations',
    address: 'Hinganghat, Wardha, Maharashtra',
    mapsUrl: 'https://share.google/xW2aTlbt9fZ0xWwaD',
    buttonText: 'Explore Venue',
  },

  /* 9 · TWO FAMILIES, ONE BEAUTIFUL BEGINNING (tree) */
  beginning: {
    title: 'Two Families, One Beautiful Beginning',
    line: 'The love that raised us. The blessings that bring us together.',
  },

  /* 10 · WISHES
     By default each guest's wishes are kept in their own browser.
     To collect everyone's wishes, set `endpoint` to a form backend that accepts
     JSON POST { name, message, createdAt } and returns a JSON list on GET. */
  wishes: {
    title: 'Wishes & Blessings',
    subtitle: 'Leave a few words of love for the couple.',
    endpoint: null,
    maxLength: 280,
  },

  /* THANK-YOU FOOTER */
  thanks: {
    eyebrow: 'Thank you',
    title: 'For being a part of our story.',
    line: 'We cannot wait to celebrate this beautiful beginning with you.',
    signoff: 'With love',
    monogram: './images/jb-watercolour-letters.webp', // JB initials in the round seal at the bottom
  },

  /* MUSIC: src null = a gentle melody generated in the browser.
     Your own track: put it in public/music/ and set src: './music/song.mp3'. */
  music: {
    src: './music/vela-milan-ni.mp3', // Vela Milan Ni (Jigardan Gadhavi, Yati Upadhyay)
    volume: 0.5,
    startAt: 10, // seconds into the song where it begins, and where it loops back to (0 = from the start)
  },

  placeholders: {
    time: 'Time to be announced',
    venue: 'Venue to be announced',
    address: 'Address to be announced',
    parents: 'Names to be announced',
    blessings: 'Grandparents’ names to be announced',
    brideFamily: 'Bride’s Family',
    groomFamily: 'Groom’s Family',
    map: 'Map link coming soon',
    photo: 'Photo coming soon',
  },

  site: {
    // Browser tab and link previews (WhatsApp, Facebook…): title, description and the share image.
    // Names follow the version's order: "Bhakti & Jatin" (bride first) or "Jatin & Bhakti" (groom first).
    title: `${N1} & ${N2} | Wedding Invitation`,
    description: `${N1} and ${N2} invite you to their wedding.`,
    // Where this version is shared from; link previews need the full address of the image.
    url: GROOM_FIRST
      ? 'https://shutterbuggalleries.in/jatin-bhakti-wedding-invite/'
      : 'https://shutterbuggalleries.in/bhakti-jatin-wedding-invite/',
    shareImage: 'images/og-image.jpg', // 1200×630, the opening screen of the invite
  },
};

export default wedding;
