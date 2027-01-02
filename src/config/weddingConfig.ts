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

/** The couple's logo (made from public/pics/V-T-logo.jpeg). Set a path to '' to
 *  show the typed MONOGRAM there instead.
 *  full     — flowers + V♥T + names + date, for cream backgrounds (Couple card)
 *  markInk  — V♥T in charcoal & red, for cream backgrounds (hero crest)
 *  markGold — V♥T in gold, for dark backgrounds (envelope seal, footer) */
export const LOGO = {
  full: '/brand/vt-logo-full.png',
  markInk: '/brand/vt-logo-mark-ink.png',
  markGold: '/brand/vt-logo-mark.png',
};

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
  name: 'Lagoona Beach Resort',
  city: 'Thiruvananthapuram',
  address: 'TC 65/3034(2), Kovalam Road, Pachalloor, Thiruvananthapuram, Kerala 695027',
  /** Coordinates (right-click the spot in Google Maps → copy the numbers).
   *  Set both to null to locate by address instead (Ola needs coordinates). */
  lat: 8.4264 as number | null,
  lng: 76.9593 as number | null,
  /** Optional: paste a Google Maps share link to use for "Directions". */
  mapsLink: 'https://maps.app.goo.gl/EMZM86CZc2xvRg7KA',
  /** Optional: shows a "Call" button in the Venue section. */
  phone: '+91 79940 03555',
  photo: 'https://gos3.ibcdn.com/2304f106a61511ecbdb10a58a9feac02.jpeg',
};

/** Second venue — the Christian wedding & reception.
 *  The Venue section shows one card per venue used by the events. */
const KTDC_SAMUDRA: EventPlace = {
  name: 'KTDC Samudra',
  address: 'KTDC Samudra, Kovalam, Thiruvananthapuram, Kerala 695527',
  lat: 8.4001,
  lng: 76.9733,
  mapsLink: 'https://maps.app.goo.gl/FSjCCjhzgezWLgTX7',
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
  phone?: string;
  photo?: string;
};

export interface EventInput {
  id: string; // short unique id, letters only
  title: Bi;
  icon: EventIcon;
  date: string; // 'YYYY-MM-DD'
  start: string; // 'HH:MM'
  /** Optional 'HH:MM' (past midnight is fine). Never shown unless showEndTime;
   *  without it, "Add to Calendar" saves a 3-hour block. */
  end?: string;
  /** Show "6:00 PM – 9:00 PM" instead of "6:00 PM onwards". */
  showEndTime?: boolean;
  /** Extra note after the time, e.g. the muhurat. */
  timeNote?: Bi;
  /** Hall / lawn inside the venue (optional). */
  subVenue?: Bi;
  /** Only if this event is somewhere other than the main VENUE. */
  place?: EventPlace;
  description: Bi;
  /** Optional food line, e.g. "Lunch will be served". */
  meal?: Bi;
  photo: string;
  /** Which part of the photo stays in frame: 'X% Y%' (0% 0% = top-left). Default '50% 25%'. */
  photoFocus?: string;
  dress: DressCode;
}

export type Swatch = { c: string; n: string }; // c = colour (hex), n = name
export type DressSide = { text: Bi; swatches?: Swatch[] };
/** Any mix: a general note, and/or separate women / men boxes. */
export type DressCode = { note?: Bi; women?: DressSide; men?: DressSide };

export const EVENTS: EventInput[] = [
  {
    id: 'haldi',
    title: { en: 'Haldi', hi: 'हल्दी' },
    icon: 'flower',
    date: '2027-01-14',
    start: '12:30',
    subVenue: { en: 'Lawn Area', hi: 'लॉन' },
    description: {
      en: 'Think sunshine, colours, laughter and lots of haldi!',
      hi: 'धूप, रंग, हँसी और ढेर सारी हल्दी!',
    },
    meal: { en: 'Lunch will be served at the venue', hi: 'स्थल पर दोपहर का भोजन परोसा जाएगा' },
    photo: '/pics/garden-06.jpeg',
    photoFocus: '50% 22%',
    dress: {
      note: {
        en: 'No specific dress code — just wear something fun, colourful and comfortable!',
        hi: 'कोई विशेष पोशाक नहीं — बस कुछ मज़ेदार, रंगीन और आरामदायक पहनें!',
      },
    },
  },
  {
    id: 'mehendi',
    title: { en: 'Mehendi', hi: 'मेहंदी' },
    icon: 'hand',
    date: '2027-01-14',
    start: '18:00',
    subVenue: { en: 'Lawn Area', hi: 'लॉन' },
    description: {
      en: 'An evening of mehendi, music, dancing and all things festive!',
      hi: 'मेहंदी, संगीत, नृत्य और उत्सव से भरी एक शाम!',
    },
    meal: { en: 'Dinner will be served at the venue', hi: 'स्थल पर रात्रि भोज परोसा जाएगा' },
    photo: '/pics/garden-02.jpeg',
    photoFocus: '50% 40%',
    dress: {
      note: {
        en: 'No specific dress code — bring out your fun outfits!',
        hi: 'कोई विशेष पोशाक नहीं — अपने सबसे मज़ेदार परिधान पहनें!',
      },
    },
  },
  {
    id: 'wedding',
    title: { en: 'South Indian Wedding', hi: 'दक्षिण भारतीय विवाह' },
    icon: 'flame',
    date: '2027-01-15',
    start: '12:00',
    subVenue: { en: 'Hall', hi: 'हॉल' },
    description: {
      en: 'Get ready for a beautiful traditional South Indian wedding ceremony.',
      hi: 'एक सुंदर पारंपरिक दक्षिण भारतीय विवाह समारोह के लिए तैयार हो जाइए।',
    },
    meal: { en: 'Followed by a special lunch (sadya)', hi: 'इसके बाद विशेष भोज (सद्या)' },
    photo: '/pics/beach-05.jpeg',
    photoFocus: '50% 12%',
    dress: {
      women: {
        text: { en: 'Pretty silk sarees', hi: 'सुंदर सिल्क साड़ियाँ' },
        swatches: [
          { c: '#F3E5C0', n: 'Kasavu Cream' },
          { c: '#C9A227', n: 'Zari Gold' },
        ],
      },
      men: {
        text: { en: 'Mundu and shirt / kurta', hi: 'मुंडू और शर्ट / कुर्ता' },
        swatches: [
          { c: '#FFFBF0', n: 'Off-white' },
          { c: '#C9A227', n: 'Gold Border' },
        ],
      },
    },
  },
  {
    id: 'reception',
    title: { en: 'Christian Wedding & Reception', hi: 'क्रिश्चियन विवाह एवं रिसेप्शन' },
    icon: 'heart',
    date: '2027-01-15',
    start: '16:00',
    place: KTDC_SAMUDRA,
    description: {
      en: 'Time to switch things up for an evening of love, celebrations, food and dancing! Transfers from Lagoona Beach Resort will be arranged for everyone.',
      hi: 'अब बदलते अंदाज़ में — प्रेम, जश्न, भोजन और नृत्य की एक शाम! लगूना बीच रिज़ॉर्ट से सभी के लिए आने-जाने की व्यवस्था रहेगी।',
    },
    photo: '/pics/beach-08.jpeg',
    photoFocus: '50% 30%',
    dress: {
      note: {
        en: 'Western / formal attire. Dress to impress! ✨',
        hi: 'वेस्टर्न / फ़ॉर्मल पोशाक। सज-धज कर आइए! ✨',
      },
    },
  },
];

/** The countdown counts to this event's start (use an id from EVENTS). */
export const COUNTDOWN_TO = 'wedding';

/* ─── 4. LIVESTREAM ─────────────────────────────────────────────────────── */

export const LIVESTREAM = {
  url: 'https://www.youtube.com/@vignesh-tanya/live',
  date: '2027-01-15',
  start: '12:00',
  end: '15:00',
  photo: '/pics/beach-07.jpeg',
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
    photo: '/pics/garden-01.jpeg',
  },
  {
    chapter: { en: 'Chapter II', hi: 'अध्याय II' },
    year: '2026',
    title: { en: 'The Promise', hi: 'वादा' },
    text: {
      en: `On a backwater sunset in Alappuzha, ${GROOM.en} went down on one knee. ${BRIDE.en} said yes before he finished the question.`,
      hi: `आलप्पुझा की झील पर डूबते सूरज के साथ, ${GROOM.hi} घुटने पर बैठा। सवाल पूरा होने से पहले ही ${BRIDE.hi} ने हाँ कह दी।`,
    },
    photo: '/pics/beach-03.jpeg',
  },
  {
    chapter: { en: 'Chapter III', hi: 'अध्याय III' },
    year: '2027',
    title: { en: 'Forever Begins', hi: 'शुरुआत सदा की' },
    text: {
      en: 'With the blessing of our families, we begin our greatest chapter — and we want you beside us when we do.',
      hi: 'अपने परिवारों के आशीर्वाद से हम अपना सबसे सुंदर अध्याय शुरू कर रहे हैं — और हम चाहते हैं आप उसमें शामिल हों।',
    },
    photo: '/pics/beach-12.jpeg',
  },
];

/* ─── 6. PHOTOS ─────────────────────────────────────────────────────────── */

/** Large photo on "The Couple" card. */
export const COUPLE_PHOTO = '/pics/garden-07.jpeg';
/** Which part of the couple photo stays in frame: 'X% Y%' (0% 0% = top-left). */
export const COUPLE_PHOTO_FOCUS = '50% 22%';

/** "Moments" carousel (any number of photos). */
export const MOMENTS: string[] = [
  '/pics/garden-03.jpeg',
  '/pics/garden-04.jpeg',
  '/pics/beach-01.jpeg',
  '/pics/garden-07.jpeg',
  '/pics/beach-04.jpeg',
  '/pics/beach-06.jpeg',
  '/pics/garden-08.jpeg',
  '/pics/beach-09.jpeg',
  '/pics/beach-10.jpeg',
  '/pics/beach-11.jpeg',
];

/* ─── 7. TRAVEL & STAY ──────────────────────────────────────────────────── */

export const TRAVEL = {
  airport: {
    en: 'Trivandrum International Airport (TRV) · about 10 km from Lagoona Beach Resort · ~25 min drive',
    hi: 'तिरुवनंतपुरम अंतरराष्ट्रीय हवाई अड्डा (TRV) · लगूना बीच रिज़ॉर्ट से लगभग 10 किमी · लगभग 25 मिनट',
  },
  railway: {
    en: 'Thiruvananthapuram Central Railway Station · about 9 km from Lagoona Beach Resort · ~25 min drive',
    hi: 'तिरुवनंतपुरम सेंट्रल रेलवे स्टेशन · लगूना बीच रिज़ॉर्ट से लगभग 9 किमी · लगभग 25 मिनट',
  },
  hotel: {
    name: 'Lagoona Beach Resort',
    note: {
      en: 'Room check-in from 14 January, 12 PM onwards.',
      hi: 'कमरों में चेक-इन 14 जनवरी, दोपहर 12 बजे से।',
    } as Bi,
    /** Leave '' to hide. */
    phone: '+91 79940 03555',
  },
  transfers: {
    en: 'Transfers from Lagoona Beach Resort to KTDC Samudra will be arranged for everyone on 15 January.',
    hi: '15 जनवरी को लगूना बीच रिज़ॉर्ट से KTDC समुद्रा तक सभी के लिए आने-जाने की व्यवस्था की जाएगी।',
  } as Bi,
  goodToKnow: {
    en: 'Expect around 25°C with high humidity — pack breathable, comfortable clothing. Bring your fanciest sunglasses and sunscreen!',
    hi: 'लगभग 25°C तापमान और अधिक नमी रहेगी — हल्के, आरामदायक कपड़े लाएँ। अपने सबसे स्टाइलिश धूप के चश्मे और सनस्क्रीन लाना न भूलें!',
  } as Bi,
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
    en: 'With love in our hearts — thank you for being part of our forever.',
    hi: 'दिल में ढेर सारा प्यार लिए — हमारे सदा के सफ़र का हिस्सा बनने के लिए धन्यवाद।',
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
  story: false,
  livestream: false,
  venue: true,
  moments: true,
  travel: true,
  shagun: false,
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