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

export const wedding = {
  couple: {
    bride: { firstName: 'Bhakti' },
    groom: { firstName: 'Jatin' },
    // Order the names appear in ("Jatin & Bhakti").
    displayOrder: ['groom', 'bride'],
    monogram: { first: 'J', second: 'B' },
  },

  timezone: 'Asia/Kolkata',

  celebration: {
    startDate: '2027-02-23', // Haldi & Sangeet: celebrations begin
    endDate: '2027-02-24', // Phere & Wedding Ceremony: the wedding day
    destination: 'Sambhaji Nagar',
    tagline: 'Two Cities. Two Families. One Forever.',
  },

  /* 1–2 · OPENING (sky, joined hands, monogram) */
  opening: {
    tapText: 'Tap to begin', // typed out letter by letter
    // Monogram shown after the handshake:
    // 'layers' the gold J&B monogram below: the gold ring draws itself, the JB is written in
    //          with a gold shimmer, then the peacocks, elephant, domes and leaves bloom in;
    // 'gold'   a drawn gold circle with a laurel, couple.monogram initials and a watercolour skyline.
    monogramStyle: 'layers',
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
    image: './images/beach-temple.webp',
    imageAlt: 'Shiv and Parvati walking hand in hand on a beach towards a temple, under palms and hanging brass lamps',
    // Full-screen background behind the artwork (same clouds as the opening; the
    // artwork's sky is transparent so they show through). null = a soft blur of the artwork.
    background: './images/sky-blue.webp',
    imageSize: [814, 1362], // width, height in pixels (keeps the layout exact)
    // The empty area of the artwork where the names and date are written,
    // as percentages of the image. Adjust if you change the artwork.
    textArea: { top: '9.5%', left: '9%', width: '82%' },
    monogram: './images/jb-letters.webp', // small gold initials above the names (null for none)
    tagline: 'As they begin their forever',
    divider: './images/rose-divider.webp', // flower separator between the names and the date
    // Date written under the names on this page (null = the celebration dates below).
    dateText: '3rd February 2027',
    showPlace: false, // the place line under the date
    // Parts of the artwork that sway softly in the breeze: transparent images the
    // same size as the artwork, each swinging around its own hanging point
    // (origin, in % of the artwork) by ± angle degrees. [] for a still picture.
    sway: [
      { image: './images/sway-palm-left.webp', origin: '0% 0%', angle: 1.3, duration: 5.6 },
      { image: './images/sway-palm-right.webp', origin: '100% 0%', angle: 1.1, duration: 6.4, delay: -2 },
      { image: './images/sway-lamp-top.webp', origin: '17.3% 0%', angle: 2.4, duration: 3.8, delay: -1 },
      { image: './images/sway-lamp-low.webp', origin: '10.9% 14.3%', angle: 3, duration: 4.3, delay: -2.5 },
      { image: './images/sway-bell.webp', origin: '95.5% 24.2%', angle: 3, duration: 3.4, delay: -0.6 },
    ],
    overlay: null, // optional transparent image placed over the artwork: { image, alt, left, width, bottom }
    dream: false, // pastel dreamy wash over the page
  },

  /* 4 · OUR MOMENTS (swipeable photo gallery). Add as many as you like. */
  moments: {
    title: 'Our Moments',
    subtitle: 'The little moments. The lasting memories.',
    photos: [
      { image: null, caption: 'Where it all began' },
      { image: null, caption: 'A promise to keep' },
      { image: null, caption: 'The day our adventure began' },
      { image: null, caption: 'Love in full bloom' },
      { image: null, caption: 'Laughter, always' },
      { image: null, caption: 'Just the two of us' },
      { image: null, caption: 'Our favourite place' },
      { image: null, caption: 'Forever starts here' },
    ],
  },

  /* 5 · BRIDE / GROOM: each side's parents and family */
  family: {
    inviteLine: 'We joyfully invite you',
    inviteSub: 'to celebrate the wedding of',
    bride: {
      photo: null, // optional portrait: './photos/bride.jpg'
      relation: 'Daughter of',
      parents: null, // e.g. 'Mr. & Mrs. …'
      familyName: null, // used in the thank-you sign-off, e.g. 'The … Family'
    },
    groom: {
      photo: null,
      relation: 'Son of',
      parents: null,
      familyName: null,
    },
    // Grandparents or elders whose blessings you'd like to mention.
    blessings: null,
    closingLine: 'and our loving families',
  },

  /* 6 · A DATE TO REMEMBER: scratch card + flip countdown */
  countdown: {
    title: 'A date to remember',
    hint: 'Scratch the keepsake to reveal our special day.',
    foilText: 'A little secret awaits',
    revealTitle: 'Wedding Date',
    revealLine: 'Our forever begins',
    timerTitle: 'Countdown to Forever',
    date: '2027-02-24',
    // Ceremony start time, e.g. "11:30". While null, counts to the start of 24 Feb.
    time: null,
  },

  /* 7 · THE CELEBRATIONS: one illustrated card per event.
     Each card can show your own artwork instead: set `image`. */
  celebrationsTitle: 'The Celebrations',
  celebrationsSub: 'Come for the rituals. Stay for the memories.',
  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      date: '2027-02-23',
      time: null,
      venue: { name: null, address: null, mapsUrl: null },
      blurb: 'Turmeric, marigolds and sunshine. A golden blessing before the vows.',
      dressCode: null,
      image: null,
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      date: '2027-02-23',
      time: null,
      venue: { name: null, address: null, mapsUrl: null },
      blurb: 'An evening of music, lights and dance as two families become one.',
      dressCode: null,
      image: null,
    },
    {
      id: 'phere',
      name: 'Phere',
      date: '2027-02-24',
      time: null,
      venue: { name: null, address: null, mapsUrl: null },
      blurb: 'Seven sacred circles around the holy fire. Seven promises for a lifetime.',
      dressCode: null,
      image: null,
    },
    {
      id: 'wedding',
      name: 'Wedding Ceremony',
      date: '2027-02-24',
      time: null,
      venue: { name: null, address: null, mapsUrl: null },
      blurb: 'As the antarpat is lowered and the temple bells ring, a forever begins.',
      dressCode: null,
      image: null,
    },
  ],

  /* 8 · VENUE: mapsUrl must be a real Google Maps link (no button link until then). */
  venue: {
    title: 'The Venue',
    city: 'Sambhaji Nagar',
    message: 'Join us as we celebrate our beautiful beginning.',
    name: null,
    address: null,
    mapsUrl: null,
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
  },

  /* MUSIC: src null = a gentle melody generated in the browser.
     Your own track: put it in public/music/ and set src: './music/song.mp3'. */
  music: {
    src: null,
    volume: 0.5,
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
    title: 'Jatin & Bhakti · 23–24 February 2027 · Sambhaji Nagar',
    description:
      'Jatin & Bhakti invite you to celebrate their wedding in Sambhaji Nagar on 23–24 February 2027. Two Cities. Two Families. One Forever.',
  },
};

export default wedding;
