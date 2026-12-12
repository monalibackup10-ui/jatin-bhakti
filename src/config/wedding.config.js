/**
 * ============================================================
 *  SNEHAL & ROHAN — CENTRAL WEDDING CONFIGURATION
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
    bride: { firstName: 'Snehal' },
    groom: { firstName: 'Rohan' },
    // Order the names appear in ("Snehal & Rohan").
    displayOrder: ['bride', 'groom'],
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
    // 'wreath' the J&B floral wreath below: the wreath blooms, then J, B and & are written in turn;
    // 'gold'   a gold circle with flourishes, a floral laurel, couple.monogram initials and a watercolour skyline.
    monogramStyle: 'wreath',
    // Transparent layers of the same size, cut from the J&B monogram animation.
    // `letters` (all letters together) is used for the gold shimmer.
    monogramArt: {
      wreath: './images/jb-wreath.webp',
      first: './images/jb-first.webp',
      amp: './images/jb-amp.webp',
      second: './images/jb-second.webp',
      letters: './images/jb-letters.webp',
    },
    // Full-screen background of the opening (blue sky with white clouds).
    background: './images/sky-clouds.webp',
    // The two hands that slide in and join (transparent images in public/images/).
    hands: {
      groom: './images/hand-groom.webp',
      bride: './images/hand-bride.webp',
      // sleeves that fade in over the wrists (leave '' for none)
      groomSleeve: './images/sleeve-groom.webp',
      brideSleeve: './images/sleeve-bride.webp',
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
    image: './images/invite-frame.jpg',
    imageAlt: 'Illustration of the couple seated together, framed by banana leaves, temple bells and lotus flowers',
    imageSize: [736, 1308], // width, height in pixels (keeps the layout exact)
    // The empty area of the artwork where the names and date are written,
    // as percentages of the image. Adjust if you change the artwork.
    textArea: { top: '13%', left: '23%', width: '52%' },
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
    title: 'Snehal & Rohan · 23–24 February 2027 · Sambhaji Nagar',
    description:
      'Snehal & Rohan invite you to celebrate their wedding in Sambhaji Nagar on 23–24 February 2027. Two Cities. Two Families. One Forever.',
  },
};

export default wedding;
