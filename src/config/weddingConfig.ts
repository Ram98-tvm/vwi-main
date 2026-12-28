/* ═══════════════════════════════════════════════════════════════════════════
 *  WEDDING DETAILS — the only file you need to edit.
 *
 *  • Type each fact once. Display dates ("Sunday, 14 February 2027"), Hindi
 *    dates, the day rail (12 FEB / 13 FEB …), map + Uber/Ola links, calendar
 *    (.ics) files, the countdown and the page title are all generated.
 *  • Dates:  'YYYY-MM-DD'   e.g. '2027-02-14'
 *    Times:  'HH:MM' 24-hour e.g. '18:30'  (6:30 PM)
 *  • Bilingual text is { en: 'English', hi: 'हिंदी' }.
 *  • Photos: any image URL, or put files in /public/photos and use
 *    '/photos/your-file.jpg'.
 *  • After editing, save — the dev server reloads by itself. (The browser-tab
 *    title comes from here too; restart `npm run dev` to see a change there.)
 * ═══════════════════════════════════════════════════════════════════════════ */

export type Bi = { en: string; hi: string };

/* ─── 1. THE COUPLE ─────────────────────────────────────────────────────── */

export const GROOM: Bi = { en: 'Vignesh', hi: 'विग्नेश' };
export const BRIDE: Bi = { en: 'Tanya', hi: 'तान्या' };

/** Seal / crest monogram. Leave '' to build it from initials ("V & T"). */
export const MONOGRAM = '';

/* ─── 2. MAIN DATE, TIME ZONE & VENUE ───────────────────────────────────── */

/** The wedding day — shown on the envelope, hero, footer, reveal card. */
export const WEDDING_DATE = '2027-01-15';

/** Time zone of the wedding (so guests abroad still see local times). */
export const TIME_ZONE = {
  iana: 'Asia/Kolkata', // IANA zone name
  offset: '+05:30', // UTC offset of that zone
  label: 'IST', // shown next to the livestream time
};

/** Main venue (used by the hero, Venue section and any event without its own venue). */
export const VENUE = {
  name: 'KTDC Samudra',
  city: 'Kovalam',
  address: 'KTDC Samudra, Kovalam, Trivandrum, Kerala 695527',
  /** Coordinates (right-click the spot in Google Maps → copy the numbers).
   *  Set both to null to locate by address instead (Ola needs coordinates). */
  lat: 8.3991 as number | null,
  lng: 76.9735 as number | null,
  /** Optional: paste a Google Maps share link to use for "Directions". */
  mapsLink: 'https://maps.app.goo.gl/Fgza6UFH2ywhFXfK9',
  photo:
    'https://cf.bstatic.com/xdata/images/hotel/max1024x768/66180159.jpg?k=a783315146323984825829af26b2020dea069f6e2e3e2fe73c7b0a8a1e8bca2d&o=',
};

/* ─── 3. EVENTS (any order — they're sorted by date & time; the day rail is built from the dates) ─── */

export type EventIcon = 'flower' | 'hand' | 'music' | 'drum' | 'flame' | 'wine' | 'heart' | 'sparkles';

export type EventPlace = {
  name: string;
  address: string;
  lat: number | null;
  lng: number | null;
  mapsLink?: string;
};

export interface EventInput {
  id: string; // short unique id, letters only
  title: Bi;
  icon: EventIcon;
  date: string; // 'YYYY-MM-DD'
  start: string; // 'HH:MM'
  end: string; // 'HH:MM' (past midnight is fine — e.g. '01:00')
  /** Show "6:00 PM – 9:00 PM" instead of "6:00 PM onwards". */
  showEndTime?: boolean;
  /** Extra note after the time, e.g. the muhurat. */
  timeNote?: Bi;
  /** Hall / lawn inside the venue. */
  subVenue: Bi;
  /** Only if this event is somewhere other than the main VENUE. */
  place?: EventPlace;
  description: Bi;
  photo: string;
  /** Dress code colour swatches: c = colour (hex), n = name. */
  dressWomen: { c: string; n: string }[];
  dressMen: { c: string; n: string }[];
}

export const EVENTS: EventInput[] = [
  {
    id: 'haldi',
    title: { en: 'Haldi', hi: 'हल्दी' },
    icon: 'flower',
    date: '2027-02-12',
    start: '09:00',
    end: '12:00',
    subVenue: { en: 'Garden Courtyard', hi: 'गार्डन कोर्टयार्ड' },
    description: {
      en: 'A morning drenched in turmeric, marigolds and laughter as blessings are showered on the bride and groom.',
      hi: 'हल्दी, गेंदे के फूलों और हँसी से भरी सुबह, जिसमें वर-वधू पर आशीर्वाद वर्षित होता है।',
    },
    photo:
      'https://images.pexels.com/photos/33078527/pexels-photo-33078527.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dressWomen: [
      { c: '#F4C430', n: 'Marigold' },
      { c: '#FFF3C4', n: 'Ivory' },
    ],
    dressMen: [
      { c: '#E8D18B', n: 'Sunlit' },
      { c: '#FFFFFF', n: 'White' },
    ],
  },
  {
    id: 'mehendi',
    title: { en: 'Mehendi', hi: 'मेहंदी' },
    icon: 'hand',
    date: '2027-02-12',
    start: '16:00',
    end: '20:00',
    subVenue: { en: 'Rose Lawn', hi: 'रोज़ लॉन' },
    description: {
      en: 'Henna, folk songs and whispered secrets under the evening sky as the bride’s hands bloom.',
      hi: 'शाम के आकाश तले मेहंदी, लोकगीत और मुस्कान — जब वधू के हाथ खिल उठते हैं।',
    },
    photo:
      'https://images.pexels.com/photos/19590224/pexels-photo-19590224.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dressWomen: [
      { c: '#2F9E44', n: 'Mehendi Green' },
      { c: '#FDF6EE', n: 'Cream' },
    ],
    dressMen: [
      { c: '#7BB661', n: 'Sage' },
      { c: '#F5E9D0', n: 'Sand' },
    ],
  },
  {
    id: 'sangeet',
    title: { en: 'Sangeet', hi: 'संगीत' },
    icon: 'music',
    date: '2027-02-13',
    start: '19:30',
    end: '23:30',
    subVenue: { en: 'Durbar Hall', hi: 'दरबार हॉल' },
    description: {
      en: 'A night of dhol beats, thumkas and family showdowns on the dance floor — bring your best moves.',
      hi: 'ढोल की तान, ठुमके और डांस फ़्लोर पर परिवार की टक्कर — अपनी सबसे अच्छी अदाएँ लाइए।',
    },
    photo:
      'https://images.pexels.com/photos/33885310/pexels-photo-33885310.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dressWomen: [
      { c: '#6E0D25', n: 'Wine' },
      { c: '#D4AF37', n: 'Gold' },
    ],
    dressMen: [
      { c: '#3B0613', n: 'Deep Wine' },
      { c: '#111D4A', n: 'Midnight Blue' },
    ],
  },
  {
    id: 'baraat',
    title: { en: 'Baraat', hi: 'बारात' },
    icon: 'drum',
    date: '2027-02-14',
    start: '15:00',
    end: '17:30',
    showEndTime: true,
    subVenue: { en: 'Palace Gate', hi: 'पैलेस गेट' },
    description: {
      en: 'The groom’s procession arrives in full swing — band, dhol, dancing and royal pomp at the palace gates.',
      hi: 'वरपक्ष की भव्य बारात — बैंड, ढोल, नाच और शाही धूमधाम के साथ।',
    },
    photo:
      'https://images.pexels.com/photos/35457634/pexels-photo-35457634.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dressWomen: [
      { c: '#C2185B', n: 'Rani Pink' },
      { c: '#FFB300', n: 'Amber' },
    ],
    dressMen: [
      { c: '#B8860B', n: 'Golden' },
      { c: '#FDF6EE', n: 'Sherwani Ivory' },
    ],
  },
  {
    id: 'pheras',
    title: { en: 'Wedding / Pheras', hi: 'विवाह / फेरे' },
    icon: 'flame',
    date: '2027-01-15',
    start: '18:00',
    end: '20:00',
    timeNote: { en: 'Muhurat 6:24 PM', hi: 'शुभ मुहूर्त 6:24' },
    subVenue: { en: 'Riverside Mandap', hi: 'रिवरसाइड मंडप' },
    description: {
      en: 'Seven vows around the sacred fire as two families become one, under a canopy of roses and stars.',
      hi: 'पवित्र अग्नि के सात फेरे — गुलाबों और सितारों के नीचे दो परिवार एक हो उठते हैं।',
    },
    photo:
      'https://images.pexels.com/photos/20494825/pexels-photo-20494825.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dressWomen: [
      { c: '#8a1230', n: 'Crimson' },
      { c: '#D4AF37', n: 'Zari Gold' },
    ],
    dressMen: [
      { c: '#6E0D25', n: 'Wine' },
      { c: '#D4AF37', n: 'Gold Accent' },
    ],
  },
  {
    id: 'reception',
    title: { en: 'Reception', hi: 'प्रीतिभोज' },
    icon: 'wine',
    date: '2027-02-14',
    start: '20:00',
    end: '23:59',
    subVenue: { en: 'Grand Ballroom', hi: 'ग्रैंड बॉलरूम' },
    description: {
      en: 'Candlelight, champagne and celebrations — an evening of blessings, dinner and dancing together.',
      hi: 'मोमबत्तियों की रोशनी और जश्न — आशीर्वाद, भोज और संग नृत्य की शाम।',
    },
    photo:
      'https://images.pexels.com/photos/33088102/pexels-photo-33088102.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    dressWomen: [
      { c: '#1C1C2E', n: 'Black Tie Glam' },
      { c: '#C9A227', n: 'Antique Gold' },
    ],
    dressMen: [
      { c: '#14141F', n: 'Tuxedo Black' },
      { c: '#5C0A1E', n: 'Burgundy' },
    ],
  },
];

/** The countdown counts to this event's start (use an id from EVENTS). */
export const COUNTDOWN_TO = 'pheras';

/* ─── 4. LIVESTREAM ─────────────────────────────────────────────────────── */

export const LIVESTREAM = {
  url: 'https://www.youtube.com/@vignesh-tanya/live',
  date: '2027-02-14',
  start: '17:45',
  end: '20:00',
  photo:
    'https://images.pexels.com/photos/39797456/pexels-photo-39797456.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

/* ─── 5. OUR STORY ──────────────────────────────────────────────────────── */

export const STORY: { chapter: Bi; year: string; title: Bi; text: Bi; photo: string }[] = [
  {
    chapter: { en: 'Chapter I', hi: 'अध्याय I' },
    year: '2023',
    title: { en: 'The First Glance', hi: 'पहली नज़र' },
    text: {
      en: 'A monsoon evening in Kochi, a shared umbrella and a conversation that refused to end. Neither knew this was the beginning.',
      hi: 'कोच्चि की एक बरसाती शाम, एक साझा छाता और एक बातचीत जो खत्म होने को न थी। दोनों नहीं जानते थे कि यही शुरुआत है।',
    },
    photo:
      'https://images.pexels.com/photos/38147801/pexels-photo-38147801.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    chapter: { en: 'Chapter II', hi: 'अध्याय II' },
    year: '2026',
    title: { en: 'The Promise', hi: 'वादा' },
    text: {
      en: `On a backwater sunset in Alappuzha, ${GROOM.en} went down on one knee. ${BRIDE.en} said yes before he finished the question.`,
      hi: `आलप्पुझा की झील पर डूबते सूरज के साथ, ${GROOM.hi} घुटने पर बैठा। सवाल पूरा होने से पहले ही ${BRIDE.hi} ने हाँ कह दी।`,
    },
    photo:
      'https://images.pexels.com/photos/33558676/pexels-photo-33558676.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    chapter: { en: 'Chapter III', hi: 'अध्याय III' },
    year: '2027',
    title: { en: 'Forever Begins', hi: 'शुरुआत सदा की' },
    text: {
      en: 'With the blessing of our families, we begin our greatest chapter — and we want you beside us when we do.',
      hi: 'अपने परिवारों के आशीर्वाद से हम अपना सबसे सुंदर अध्याय शुरू कर रहे हैं — और हम चाहते हैं आप उसमें शामिल हों।',
    },
    photo:
      'https://images.pexels.com/photos/27132622/pexels-photo-27132622.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

/* ─── 6. PHOTOS ─────────────────────────────────────────────────────────── */

/** Large photo on "The Couple" card. */
export const COUPLE_PHOTO =
  'https://images.pexels.com/photos/27443852/pexels-photo-27443852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

/** "Moments" carousel (any number of photos). */
export const MOMENTS: string[] = [
  'https://images.pexels.com/photos/17657612/pexels-photo-17657612.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/2102765/pexels-photo-2102765.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/38295675/pexels-photo-38295675.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/26559592/pexels-photo-26559592.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/32325269/pexels-photo-32325269.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/27443852/pexels-photo-27443852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

/* ─── 7. TRAVEL & STAY ──────────────────────────────────────────────────── */

export const TRAVEL = {
  airport: {
    en: 'Maharana Pratap Airport (UDR) · 28 km · ~45 min drive',
    hi: 'महाराणा प्रताप हवाई अड्डा (UDR) · 28 किमी · लगभग 45 मिनट',
  },
  railway: {
    en: 'Udaipur City Railway Station · 4.5 km · ~15 min drive',
    hi: 'उदयपुर सिटी रेलवे स्टेशन · 4.5 किमी · लगभग 15 मिनट',
  },
  hotel: {
    name: 'Trident Udaipur',
    note: {
      en: `Special rates for wedding guests — mention “${GROOM.en} & ${BRIDE.en}” while booking.`,
      hi: `विवाह अतिथियों के लिए विशेष दरें — बुकिंग के समय “${GROOM.hi} और ${BRIDE.hi}” बताएँ।`,
    } as Bi,
    phone: '+91 294 241 8888',
  },
};

/* ─── 8. SHAGUN (digital gift) ──────────────────────────────────────────── */

export const SHAGUN = {
  upiId: 'vignesh.tanya@okhdfcbank',
  /** Name shown under the UPI ID and passed to UPI apps. */
  upiName: `${GROOM.en} & ${BRIDE.en} Wedding`,
};

/* ─── 9. WORDING (edit freely — names update automatically) ─────────────── */

export const WORDING = {
  /** "The Couple" card. */
  invitation: {
    en: 'Together with our families, we joyfully invite you to share in our joy as we exchange vows and begin our forever.',
    hi: 'अपने परिवारों के साथ, हम आपको हमारे इस शुभ अवसर पर हमारे साथ शामिल होने का निमंत्रण देते हैं।',
  },
  signOff: {
    en: `— With love, the families of ${GROOM.en} & ${BRIDE.en}`,
    hi: `— प्रेम सहित, ${GROOM.hi} एवं ${BRIDE.hi} के परिवार`,
  },
  /** Revealed under the brushed-away petals. */
  revealQuote: {
    en: '“Join us to celebrate as we begin our forever”',
    hi: '“हमारे सदा की शुरुआत में शामिल हों”',
  },
  livestream: {
    en: `For loved ones celebrating with us from around the world — the ceremony will stream live from ${VENUE.city}.`,
    hi: `दुनिया भर से हमारे साथ जुड़ने वालों के लिए — ${VENUE.city} से लाइव प्रसारण।`,
  },
  shagun: {
    en: 'Your love and blessings are the greatest gift. Should you wish to honour us with shagun, you may send it digitally below.',
    hi: 'आपका प्रेम और आशीर्वाद ही सबसे बड़ा उपहार है। यदि आप शगुन भेजना चाहें, तो नीचे डिजिटल रूप से भेज सकते हैं।',
  },
  footer: {
    en: 'Made with love for our favourite people. We cannot wait to celebrate with you.',
    hi: 'अपने प्रियजनों के लिए प्रेम से बनाया गया। आपके साथ उत्सव मनाने की प्रतीक्षा है।',
  },
  /** Message used by the Share button. */
  share: {
    en: `Join us to celebrate the wedding of ${GROOM.en} & ${BRIDE.en}!`,
    hi: `${GROOM.hi} और ${BRIDE.hi} के विवाह में हमारे साथ उत्सव मनाइए!`,
  },
};

/* ─── 10. SECTIONS — set false to hide a section ────────────────────────── */

export const SHOW = {
  petalReveal: true,
  story: true,
  livestream: true,
  venue: true,
  moments: true,
  travel: true,
  shagun: true,
};

/* ─── 11. PLANNER WATERMARK (bottom-right, links to their site) ─────────── */

export const BRAND = {
  show: true,
  name: 'Lotus Eventos',
  /** Put the logo in /public/brand and reference it from '/brand/…'. */
  logo: '/brand/lotus-eventos.png',
  url: 'https://www.lotuseventos.in/',
};


// so small changes have been requested. now that we have made a template. only Haldi, Mehendi, Wedding & Reception  exists. but it is an Intimate wedding and
//   Haldi & Mehendi here just for the bride's people and close friends so lets just mention the intimate and clsose group ones without letting out the time and
//   venue.