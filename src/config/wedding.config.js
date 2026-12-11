/**
 * ============================================================
 *  SNEHAL & ROHAN — CENTRAL WEDDING CONFIGURATION
 * ============================================================
 *  Every piece of wedding information on the website comes from
 *  this one file. Edit the values below and rebuild (npm run build).
 *
 *  RULES FOR PENDING DETAILS
 *  - Leave a value as `null` while it is not confirmed.
 *  - A `null` value is shown on the site as a clearly labelled
 *    "to be announced" placeholder — never as a blank or invented value.
 *  - Dates use ISO format YYYY-MM-DD. Times use 24-hour HH:MM
 *    (for example "18:30") and are read in `timezone` below.
 * ============================================================
 */

export const wedding = {
  couple: {
    bride: { firstName: 'Snehal' },
    groom: { firstName: 'Rohan' },
    // Order in which names appear ("Snehal & Rohan").
    displayOrder: ['bride', 'groom'],
    monogram: { first: 'S', second: 'R' },
  },

  // All dates and times on the site are interpreted in this timezone.
  timezone: 'Asia/Kolkata',

  celebration: {
    startDate: '2027-02-23', // Haldi & Sangeet — celebrations begin
    endDate: '2027-02-24', // Phere & Wedding Ceremony — the wedding day
    destination: 'Sambhaji Nagar',
    tagline: 'Two Cities. Two Families. One Forever.',
    // Creative inspiration only (not the wedding location).
    inspiration: ['Pune', 'Mumbai'],
    dayLabels: {
      '2027-02-23': 'Celebrations Begin',
      '2027-02-24': 'The Wedding Day',
    },
  },

  countdown: {
    // Countdown target: the wedding ceremony.
    date: '2027-02-24',
    // Set the ceremony time (e.g. "11:30") once confirmed.
    // While null, the countdown runs to the start of the wedding day.
    time: null,
    label: 'Until the Wedding Ceremony',
  },

  /**
   * EVENTS — one illustrated card each.
   * `time` and `venue` stay null until confirmed. Do not guess them.
   * venue.mapsUrl: paste the real Google Maps share link when available.
   */
  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      date: '2027-02-23',
      time: null,
      venue: { name: null, address: null, mapsUrl: null },
      blurb: 'Turmeric, marigolds and sunshine. A golden blessing before the vows.',
      dressCode: null,
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      date: '2027-02-23',
      time: null,
      venue: { name: null, address: null, mapsUrl: null },
      blurb: 'An evening of music, lights and dance as two families become one.',
      dressCode: null,
    },
    {
      id: 'phere',
      name: 'Phere',
      date: '2027-02-24',
      time: null,
      venue: { name: null, address: null, mapsUrl: null },
      blurb: 'Seven sacred circles around the holy fire. Seven promises for a lifetime.',
      dressCode: null,
    },
    {
      id: 'wedding',
      name: 'Wedding Ceremony',
      date: '2027-02-24',
      time: null,
      venue: { name: null, address: null, mapsUrl: null },
      blurb: 'As the antarpat is lowered and the temple bells ring, a forever begins.',
      dressCode: null,
    },
  ],

  /**
   * MAIN VENUE — city confirmed; exact venue pending.
   * mapsUrl must be a real Google Maps link. While null, no map
   * button is shown (no placeholder destination is ever generated).
   */
  venue: {
    city: 'Sambhaji Nagar',
    message: 'Join us as we celebrate our beautiful beginning.',
    name: null,
    address: null,
    mapsUrl: null,
  },

  /**
   * FAMILY — parents' names pending.
   * Fill in e.g. names: 'Mr. & Mrs. …' when confirmed.
   */
  family: {
    heading: 'With the Blessings of Our Families',
    bride: { label: "Bride's Parents", names: null, note: null },
    groom: { label: "Groom's Parents", names: null, note: null },
  },

  /**
   * GALLERY — illustrated scenes for now.
   * To use real photos later, set `image: './photos/your-file.jpg'`
   * (put the file in /public/photos) and it replaces the illustration.
   */
  gallery: [
    { art: 'couple', caption: 'Snehal & Rohan', image: null },
    { art: 'pune', caption: 'Inspired by Pune', image: null },
    { art: 'mumbai', caption: 'Inspired by Mumbai', image: null },
    { art: 'sambhajinagar', caption: 'Celebrating in Sambhaji Nagar', image: null },
    { art: 'mandap', caption: 'Under the floral mandap', image: null },
    { art: 'monogram', caption: 'Our crest', image: null },
  ],

  /**
   * GUEST WISHES
   * By default wishes are saved in the guest's own browser (localStorage).
   * To collect wishes centrally, set `endpoint` to a form backend URL that
   * accepts JSON POST { name, message, createdAt } (e.g. Formspree,
   * Google Apps Script web app). GET on the same URL may return a list.
   */
  wishes: {
    endpoint: null,
    maxLength: 280,
  },

  /**
   * BACKGROUND MUSIC
   * src: null  -> a soft, gentle melody is generated in the browser.
   * src: './music/your-track.mp3' -> place the file in /public/music.
   * Music only starts after a guest taps (browser autoplay rules).
   */
  music: {
    src: null,
    volume: 0.5,
  },

  placeholders: {
    time: 'Time to be announced',
    venue: 'Venue to be announced',
    address: 'Address to be announced',
    parents: 'Names to be announced',
    map: 'Map link will be shared soon',
  },

  site: {
    title: 'Snehal & Rohan · 23–24 February 2027 · Sambhaji Nagar',
    description:
      'Snehal & Rohan invite you to celebrate their wedding in Sambhaji Nagar on 23–24 February 2027. Two Cities. Two Families. One Forever.',
  },
};

export default wedding;
