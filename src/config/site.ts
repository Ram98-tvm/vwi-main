/* ═══════════════════════════════════════════════════════════════════════════
 *  GENERATED from weddingConfig.ts — you should not need to edit this file.
 *  Turns the plain inputs (dates, 'HH:MM' times, coordinates) into everything
 *  the page displays, in English and Hindi.
 * ═══════════════════════════════════════════════════════════════════════════ */

import {
  BRAND,
  BRIDE,
  COUNTDOWN_TO,
  COUPLE_PHOTO,
  COUPLE_PHOTO_FOCUS,
  EVENTS as EVENT_INPUTS,
  GROOM,
  LIVESTREAM,
  LOGO,
  MOMENTS,
  MONOGRAM,
  SHAGUN,
  SHOW,
  STORY,
  TIME_ZONE,
  TRAVEL,
  VENUE,
  WEDDING_DATE,
  WORDING,
  type Bi,
  type DressCode,
  type EventIcon,
  type EventPlace,
} from './weddingConfig';

export type { Bi, DressCode, EventIcon };
export { STORY, MOMENTS, COUPLE_PHOTO, COUPLE_PHOTO_FOCUS, SHOW, BRAND, LOGO };

/* ── date / time formatting (always in the wedding's own time zone) ─────── */

const tz = TIME_ZONE.iana;
const at = (date: string, time = '12:00') => new Date(`${date}T${time}:00${TIME_ZONE.offset}`);
const part = (d: Date, locale: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { timeZone: tz, ...opts }).format(d);

/** 'Sunday, 14 February 2027' / 'रविवार, 14 फ़रवरी 2027' */
export function longDate(date: string): Bi {
  const d = at(date);
  const day = part(d, 'en-GB', { day: 'numeric' });
  const year = part(d, 'en-GB', { year: 'numeric' });
  return {
    en: `${part(d, 'en-GB', { weekday: 'long' })}, ${day} ${part(d, 'en-GB', { month: 'long' })} ${year}`,
    hi: `${part(d, 'hi-IN', { weekday: 'long' })}, ${day} ${part(d, 'hi-IN', { month: 'long' })} ${year}`,
  };
}

/** '12 FEB' / '12 फ़र॰' */
export function shortDay(date: string): Bi {
  const d = at(date);
  const day = part(d, 'en-GB', { day: 'numeric' });
  return {
    en: `${day} ${part(d, 'en-GB', { month: 'short' }).toUpperCase()}`,
    hi: `${day} ${part(d, 'hi-IN', { month: 'short' })}`,
  };
}

/** '6:30 PM' / 'शाम 6:30 बजे' */
export function clock(date: string, time: string): Bi {
  const d = at(date, time);
  const en = part(d, 'en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  const h24 = Number(time.split(':')[0]);
  const h12 = part(d, 'en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(/\s?[AP]M$/i, '');
  const period = h24 < 4 ? 'रात' : h24 < 12 ? 'सुबह' : h24 < 16 ? 'दोपहर' : h24 < 20 ? 'शाम' : 'रात';
  return { en, hi: `${period} ${h12} बजे` };
}

/** ISO date-time with offset, rolling end times past midnight to the next day. */
function isoRange(date: string, start: string, end?: string) {
  const s = at(date, start);
  if (!end) return { start: s.toISOString(), end: new Date(s.getTime() + 3 * 3_600_000).toISOString() };
  let e = at(date, end);
  if (e <= s) e = new Date(e.getTime() + 86_400_000);
  return { start: s.toISOString(), end: e.toISOString() };
}

/* ── places: map + cab links from coordinates (or the address) ──────────── */

export interface Place extends EventPlace {
  mapsUrl: string;
  mapEmbed: string;
  uber: string;
  /** Ola deep links need coordinates — null when they are not set. */
  ola: string | null;
}

function place(p: EventPlace): Place {
  const hasCoords = p.lat != null && p.lng != null;
  const query = hasCoords ? `${p.lat},${p.lng}` : `${p.name}, ${p.address}`;
  const q = encodeURIComponent(query);
  const name = encodeURIComponent(p.name);
  return {
    ...p,
    mapsUrl: p.mapsLink || `https://www.google.com/maps/search/?api=1&query=${q}`,
    mapEmbed: `https://www.google.com/maps?q=${q}&z=15&output=embed`,
    uber: hasCoords
      ? `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=${p.lat}&dropoff[longitude]=${p.lng}&dropoff[nickname]=${name}`
      : `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${encodeURIComponent(p.address)}&dropoff[nickname]=${name}`,
    ola: hasCoords ? `https://book.olacabs.com/?drop_lat=${p.lat}&drop_lng=${p.lng}&drop_name=${name}` : null,
  };
}

const MAIN_PLACE = place(VENUE);

/* ── couple & main date ────────────────────────────────────────────────── */

const monogram = MONOGRAM || `${GROOM.en.trim()[0]} & ${BRIDE.en.trim()[0]}`;
const [yy, mm, dd] = WEDDING_DATE.split('-');

/* ── events ────────────────────────────────────────────────────────────── */

export interface WeddingEvent {
  id: string;
  title: Bi;
  icon: EventIcon;
  dayISO: string;
  day: Bi; // '12 FEB'
  time: Bi; // '6:00 PM onwards · Muhurat 6:24 PM'
  start: string; // ISO
  end: string; // ISO
  subVenue?: Bi;
  place: Place;
  description: Bi;
  meal?: Bi;
  photo: string;
  photoFocus: string;
  dress: DressCode;
}

export const EVENTS: WeddingEvent[] = EVENT_INPUTS.map((e) => {
  const s = clock(e.date, e.start);
  const en = e.showEndTime && e.end ? clock(e.date, e.end) : null;
  const time: Bi = {
    en: en ? `${s.en} – ${en.en}` : `${s.en} onwards`,
    hi: en ? `${s.hi} – ${en.hi}` : `${s.hi} से`,
  };
  if (e.timeNote) {
    time.en += ` · ${e.timeNote.en}`;
    time.hi += ` · ${e.timeNote.hi}`;
  }
  return {
    id: e.id,
    title: e.title,
    icon: e.icon,
    dayISO: e.date,
    day: shortDay(e.date),
    time,
    ...isoRange(e.date, e.start, e.end),
    subVenue: e.subVenue,
    place: e.place ? place(e.place) : MAIN_PLACE,
    description: e.description,
    meal: e.meal,
    photo: e.photo,
    photoFocus: e.photoFocus ?? '50% 25%',
    dress: e.dress,
  };
}).sort((a, b) => a.start.localeCompare(b.start)); // chronological, whatever order they're typed in

/** Unique event days in order, for the sticky date rail. */
export const EVENT_DAYS: { iso: string; label: Bi }[] = [...new Set(EVENTS.map((e) => e.dayISO))].map(
  (iso) => ({ iso, label: shortDay(iso) })
);

/** One entry per venue the events use, in order of first use, with its events. */
export const VENUES: (Place & { events: Bi[] })[] = [];
for (const e of EVENTS) {
  const v = VENUES.find((x) => x.name === e.place.name);
  if (v) v.events.push(e.title);
  else VENUES.push({ ...e.place, events: [e.title] });
}

const countdownEvent = EVENTS.find((e) => e.id === COUNTDOWN_TO) ?? EVENTS.find((e) => e.dayISO === WEDDING_DATE);

/* ── everything the components read ─────────────────────────────────────── */

export const WEDDING = {
  couple: {
    groom: GROOM.en,
    bride: BRIDE.en,
    groomBi: GROOM,
    brideBi: BRIDE,
    monogram,
    /** 'Vignesh & Tanya' */
    names: `${GROOM.en} & ${BRIDE.en}`,
  },
  dateISO: WEDDING_DATE,
  dateDisplay: longDate(WEDDING_DATE),
  dateShort: `${dd} · ${mm} · ${yy}`,
  countdownTarget: countdownEvent?.start ?? at(WEDDING_DATE, '00:00').toISOString(),

  venue: {
    ...MAIN_PLACE,
    city: VENUE.city,
    photo: VENUE.photo,
  },

  livestream: {
    url: LIVESTREAM.url,
    photo: LIVESTREAM.photo,
    ...isoRange(LIVESTREAM.date, LIVESTREAM.start, LIVESTREAM.end),
    label: (() => {
      const d = at(LIVESTREAM.date);
      const c = clock(LIVESTREAM.date, LIVESTREAM.start);
      const day = part(d, 'en-GB', { day: 'numeric' });
      return {
        en: `${day} ${part(d, 'en-GB', { month: 'short' })} ${part(d, 'en-GB', { year: 'numeric' })} · ${c.en} ${TIME_ZONE.label}`,
        hi: `${day} ${part(d, 'hi-IN', { month: 'long' })} · ${c.hi}`,
      } as Bi;
    })(),
  },

  travel: TRAVEL,
  upi: { id: SHAGUN.upiId, name: SHAGUN.upiName },
  wording: WORDING,
};

/* ── page title & description (also injected into index.html at build) ─── */

export const SITE = {
  title: `${WEDDING.couple.names} — Save the Date`,
  description: `Join us to celebrate the wedding of ${WEDDING.couple.names} — ${WEDDING.dateDisplay.en.replace(/^[^,]+,\s*/, '')}, ${VENUE.city}.`,
  /** used for calendar (.ics) ids */
  slug: `${GROOM.en}-${BRIDE.en}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
};
