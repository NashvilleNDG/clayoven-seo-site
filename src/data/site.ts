/**
 * SINGLE SOURCE OF TRUTH for every business fact on the site.
 * Header, footer, quick-facts boxes, JSON-LD, llms.txt and the OG images all read from here,
 * so NAP stays identical everywhere. Change a fact here and it changes everywhere.
 *
 * Anything set to `null` is a TODO the owner must supply — the UI hides it (no broken links,
 * no made-up values) until it's filled in. Search the repo for "TODO" to see them all.
 *
 * Sources (pulled 2026-12-01):
 *  - Owner-supplied brief (name, address, phone, services, delivery terms, happy hour)
 *  - https://clay-oven.com/ structured data: hours, geo, price range, Instagram, Facebook, email
 *  - https://clay-oven.com/menu: dish names, prices, lunch specials
 */

export const SITE_URL = 'https://clayovenmurfreesboro.com';

export type DayName =
  | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export const ALL_DAYS: DayName[] = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
];

export interface HoursBlock {
  label: string;
  days: DayName[];
  /** 24h "HH:MM" */
  opens: string;
  closes: string;
}

export const site = {
  name: 'Clayoven – Cuisine of India',
  shortName: 'Clayoven',
  /** The one canonical entity line used in answer blocks and llms.txt */
  entityLine: 'Clayoven – Cuisine of India, 710 Memorial Blvd Suite 220, Murfreesboro, TN 37129',
  tagline: 'Indian restaurant, bar & catering in Murfreesboro, TN',
  description:
    'Clayoven – Cuisine of India is an Indian restaurant, bar and caterer on Memorial Blvd in Murfreesboro, TN, serving North and South Indian dishes, tandoor grills, biryani and Indo-Chinese for dine-in, takeout, delivery and catering.',
  url: SITE_URL,

  // TODO-CONFIRM: the old site (clay-oven.com) lists (775) 305-6890 — likely an Owner.com
  // tracking number. Brief says (615) 962-7161. Confirm which number Google Business Profile uses.
  phone: { display: '(615) 962-7161', e164: '+16159627161', href: 'tel:+16159627161' },
  email: 'clayoventn@gmail.com', // listed on clay-oven.com

  address: {
    street: '710 Memorial Blvd',
    suite: 'Suite 220',
    streetFull: '710 Memorial Blvd, Suite 220',
    locality: 'Murfreesboro',
    region: 'TN',
    regionName: 'Tennessee',
    postalCode: '37129',
    country: 'US',
    county: 'Rutherford County',
  },

  // From clay-oven.com structured data. TODO-CONFIRM against the Google Business Profile pin.
  geo: { lat: 35.8527889, lng: -86.3949667 },

  // From clay-oven.com structured data (same every day). TODO-CONFIRM before launch.
  hours: [
    { label: 'Lunch', days: ALL_DAYS, opens: '11:00', closes: '14:45' },
    { label: 'Dinner', days: ALL_DAYS, opens: '16:20', closes: '21:30' },
  ] satisfies HoursBlock[],
  hoursSummary: 'Open daily · 11:00 AM – 2:45 PM & 4:20 PM – 9:30 PM',

  priceRange: '$$',
  cuisines: ['Indian', 'North Indian', 'South Indian', 'Indo-Chinese'],
  services: [
    'Dine-in', 'Takeout', 'Online ordering', 'Delivery', 'Buffet', 'Catering', 'Bar', 'Private events',
  ],
  areaServed: ['Murfreesboro', 'Smyrna', 'La Vergne', 'Christiana', 'Rutherford County'],

  ordering: {
    /** Owner.com online ordering on the old domain — every Order/Menu button points here */
    url: 'https://clay-oven.com/menu',
    deliveryFee: '$4',
    deliveryMinimum: '$25',
    uberEats: null as string | null, // TODO: Uber Eats store URL
    doorDash: null as string | null, // TODO: DoorDash store URL
  },

  /** Lunch specials as listed on clay-oven.com/menu */
  lunchSpecial: {
    days: 'Monday and Wednesday–Sunday',
    time: '11:00 AM – 2:45 PM',
    price: '$11.99',
    description:
      'A complete thali-style plate: your choice of curry, a chef’s special curry, rice, an appetizer, naan and dessert — in vegetarian or non-vegetarian versions.',
  },

  buffet: {
    // TODO: buffet days, hours and price per person. The old site doesn't list a buffet.
    schedule: null as string | null,
    price: null as string | null,
  },

  happyHour: {
    // TODO-CONFIRM before launch — supplied in the brief, not listed on clay-oven.com.
    confirmed: false,
    time: '5:00 – 7:00 PM',
    days: null as string | null, // TODO: which days?
    deals: [
      { item: 'Appetizers', price: '$7' },
      { item: 'Wine', price: '$6' },
      { item: 'Beer', price: '$5' },
    ],
  },

  /** TODO-CONFIRM — supplied in the brief, not on the online menu */
  mocktails: ['Mojito', 'Mango Mule', 'Rosewater Lemonade', 'Shirley Temple'],

  events: {
    capacity: null as string | null, // TODO: private-event seated / standing capacity
  },

  acceptsReservations: null as boolean | null, // TODO: do you take reservations?
  parking: null as string | null, // TODO: parking details (lot? shared? spaces out front?)

  social: {
    instagram: 'https://www.instagram.com/clayoven_boro/',
    facebook: 'https://www.facebook.com/profile.php?id=61582056998251',
    googleBusinessProfile: null as string | null, // TODO: GBP share URL (also used for "Read our reviews")
    googleReviewUrl: null as string | null, // TODO: g.page/r/.../review link
    yelp: null as string | null, // TODO
  },

  blogAuthor: {
    // TODO: swap for a real person (owner/chef) with a short bio for stronger E-E-A-T.
    name: 'The Clayoven Kitchen',
    type: 'Organization' as 'Organization' | 'Person',
  },

  logo: '/icons/icon-512.png',
  defaultOgImage: '/og/default.png',
  themeColor: '#1C1917',
} as const;

/** "11:00" -> "11:00 AM" */
export function formatTime(t: string): string {
  const [hStr, m] = t.split(':');
  const h = Number(hStr);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m} ${suffix}`;
}

export const fullAddress = `${site.address.streetFull}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${site.name.replace('–', '-')}, ${fullAddress}`,
)}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `Clayoven Cuisine of India, ${fullAddress}`,
)}&output=embed`;

/** Social profiles that are actually filled in (used for footer icons + sameAs) */
export function sameAsLinks(): string[] {
  const s = site.social;
  return [
    s.googleBusinessProfile, s.facebook, s.instagram, s.yelp,
    site.ordering.uberEats, site.ordering.doorDash,
  ].filter((x): x is string => Boolean(x));
}
