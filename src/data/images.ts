/**
 * Image slots. Dish slots use REAL Clayoven photos (src/assets/menu); the room/event/bar/thali slots
 * are still free-licence Unsplash STOCK photos (see docs/STOCK-PHOTOS.md) — replace those with real
 * photos and update each alt to match. To use a real photo, save it in  src/assets/images/  with EXACTLY the `file`
 * name below (any of .jpg / .jpeg / .png / .webp). <Photo> picks it up automatically at build
 * time and generates AVIF/WebP srcsets. Until then a styled placeholder block is shown.
 *
 * Shoot landscape at ≥ the listed size; real food & room photos only — no stock, no
 * identifiable guests without written consent.
 */
export interface ImageSlot {
  file: string;
  width: number;
  height: number;
  alt: string;
  shot: string;
  /** Tailwind gradient used by the placeholder */
  tone?: 'clay' | 'saffron' | 'green' | 'charcoal';
}

export const images = {
  // ── Real Clayoven dish photos (src/assets/menu, from the owner's Drive, 2026-12-02) ──
  hero: {
    file: 'hero-tandoori-mix-grill-clayoven-murfreesboro',
    width: 2400, height: 1036, tone: 'charcoal',
    alt: 'Clayoven’s tandoori mix grill on a sizzler platter with mint chutney',
    shot: 'Real photo.',
  },
  'hyderabadi-biryani': {
    file: 'chicken-biryani-clayoven-murfreesboro',
    width: 1600, height: 1073, tone: 'saffron',
    alt: 'Chicken dum biryani at Clayoven, served with raita',
    shot: 'Real photo.',
  },
  'goat-biryani': {
    file: 'goat-biryani-clayoven-murfreesboro',
    width: 1600, height: 1073, tone: 'clay',
    alt: 'Goat biryani at Clayoven with sliced onion and raita',
    shot: 'Real photo.',
  },
  'chicken-tikka-tandoor': {
    file: 'chicken-tikka-tandoor-clayoven-murfreesboro',
    width: 1600, height: 1073, tone: 'clay',
    alt: 'Chicken tikka from Clayoven’s tandoor on a sizzler platter',
    shot: 'Real photo.',
  },
  'tandoori-mix-grill': {
    file: 'tandoori-mix-grill-clayoven-murfreesboro',
    width: 1600, height: 1073, tone: 'charcoal',
    alt: 'Tandoori mix grill at Clayoven on a sizzler platter',
    shot: 'Real photo.',
  },
  'chicken-tikka-masala': {
    file: 'chicken-tikka-masala-clayoven-murfreesboro',
    width: 1600, height: 1073, tone: 'clay',
    alt: 'Chicken tikka masala at Clayoven with a bowl of basmati rice',
    shot: 'Real photo.',
  },
  'paneer-tikka-masala': {
    file: 'paneer-tikka-masala-clayoven-murfreesboro',
    width: 1600, height: 1073, tone: 'green',
    alt: 'Paneer tikka masala at Clayoven with a bowl of basmati rice',
    shot: 'Real photo.',
  },
  'pani-puri': {
    file: 'pani-puri-clayoven-murfreesboro',
    width: 1600, height: 1073, tone: 'saffron',
    alt: 'Pani puri at Clayoven with mint and tamarind chutneys',
    shot: 'Real photo.',
  },
  'chilli-paneer': {
    file: 'chilli-paneer-clayoven-murfreesboro',
    width: 1600, height: 1073, tone: 'clay',
    alt: 'Chilli paneer with onions and peppers at Clayoven',
    shot: 'Real photo.',
  },
  'hakka-noodles': {
    file: 'hakka-noodles-clayoven-murfreesboro',
    width: 1600, height: 1073, tone: 'charcoal',
    alt: 'Hakka noodles at Clayoven',
    shot: 'Real photo.',
  },
  naan: {
    file: 'plain-naan-clayoven-murfreesboro',
    width: 1600, height: 1067, tone: 'saffron',
    alt: 'Fresh tandoor naan in a basket at Clayoven',
    shot: 'Real photo.',
  },
  // ── Still free Unsplash STOCK photos (see docs/STOCK-PHOTOS.md) — no matching real photo yet ──
  buffet: {
    file: 'indian-lunch-buffet-murfreesboro-clayoven',
    width: 1600, height: 1000, tone: 'saffron',
    alt: 'A spread of Indian thalis with curries, rice and sides',
    shot: 'Buffet line, no guests’ faces — chafing dishes lids open, labels visible.',
  },
  thali: {
    file: 'lunch-thali-combo-clayoven-murfreesboro',
    width: 1600, height: 1000, tone: 'green',
    alt: 'Indian thali plate with curries, rice, dal and flatbread',
    shot: 'Overhead of the $11.99 lunch combo thali, all compartments visible.',
  },
  catering: {
    file: 'indian-catering-trays-murfreesboro-clayoven',
    width: 1600, height: 1000, tone: 'clay',
    alt: 'A table of Indian dishes in steel bowls served family-style',
    shot: 'Catering trays / chafers set up at an event or office, food-focused, no faces.',
  },
  bar: {
    file: 'clayoven-bar-cocktails-murfreesboro',
    width: 1600, height: 1000, tone: 'charcoal',
    alt: 'Two colorful cocktails on a bar counter under warm lights',
    shot: 'Bar counter with 3–4 drinks (mango mule, rosewater lemonade, mojito), moody low light.',
  },
  interior: {
    file: 'clayoven-dining-room-interior-murfreesboro',
    width: 1600, height: 1000, tone: 'charcoal',
    alt: 'A warmly lit restaurant dining room with wooden tables',
    shot: 'Dining room, wide, set tables, warm lighting, empty or guests from behind only.',
  },
  'private-events': {
    file: 'private-event-space-indian-restaurant-murfreesboro',
    width: 1600, height: 1000, tone: 'clay',
    alt: 'A long dinner-party table set with candles and plates',
    shot: 'Room set for a party/long table set-up.',
  },
  exterior: {
    file: 'clayoven-storefront-710-memorial-blvd-murfreesboro',
    width: 1600, height: 1000, tone: 'green',
    alt: 'Clayoven – Cuisine of India storefront at 710 Memorial Blvd Suite 220, Murfreesboro, TN',
    shot: 'Storefront with signage, daytime, so guests recognise it from the parking lot.',
  },
  delivery: {
    file: 'indian-food-delivery-takeout-murfreesboro',
    width: 1600, height: 1000, tone: 'saffron',
    alt: 'Takeout boxes of food on a wooden table',
    shot: 'Takeout bag + open containers on a counter.',
  },
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;
