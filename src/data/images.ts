/**
 * Image slots. Currently filled with free-licence Unsplash STOCK photos (see docs/STOCK-PHOTOS.md) —
 * replace them with real Clayoven photos and update each alt to match. To use a real photo, save it in  src/assets/images/  with EXACTLY the `file`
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
  hero: {
    file: 'tandoor-flame-clayoven-indian-restaurant-murfreesboro',
    width: 2400, height: 1350, tone: 'charcoal',
    alt: 'Charred tandoori tikka garnished with cilantro on a cast-iron sizzler platter',
    shot: 'Hero. Tandoor mouth with flame / skewers going in, or a sizzling platter fresh off the tandoor. Dark, moody, warm light. Leave the left 40% calm for headline text.',
  },
  'hyderabadi-biryani': {
    file: 'hyderabadi-chicken-dum-biryani-clayoven-murfreesboro',
    width: 1600, height: 1200, tone: 'saffron',
    alt: 'Chicken biryani served in a clay pot with a bowl of raita',
    shot: 'Overhead or 45° of Hyderabadi dum biryani in a handi, lid just lifted, steam visible, raita on the side.',
  },
  'vijayawada-biryani': {
    file: 'vijayawada-chicken-biryani-clayoven-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Spicy chicken biryani with green chilies, lime and chutneys',
    shot: 'Vijayawada biryani on a plate — show the fried chicken pieces, green chilies and curry leaves on top.',
  },
  'tandoori-chicken': {
    file: 'tandoori-chicken-clay-oven-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Tandoori chicken with sliced onions, naan and mint chutney',
    shot: 'Tandoori chicken on a sizzler plate with onion rings & lemon. Capture char marks and steam.',
  },
  'tandoori-mix-grill': {
    file: 'tandoori-mixed-grill-platter-clayoven',
    width: 1600, height: 1200, tone: 'charcoal',
    alt: 'Chicken tikka skewers cooking over a charcoal grill',
    shot: 'Mixed grill sizzler, low angle, steam/smoke, dark background.',
  },
  'butter-chicken': {
    file: 'butter-chicken-murfreesboro-clayoven',
    width: 1600, height: 1200, tone: 'saffron',
    alt: 'Butter chicken with charred chicken pieces in a creamy orange sauce',
    shot: 'Butter chicken in a copper bowl with a cream swirl, naan torn beside it.',
  },
  'chicken-tikka-masala': {
    file: 'chicken-tikka-masala-clayoven-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Chicken tikka masala in a dark bowl garnished with fresh herbs',
    shot: 'Chicken tikka masala close-up showing charred tikka pieces.',
  },
  'palak-paneer': {
    file: 'palak-paneer-vegetarian-indian-food-murfreesboro',
    width: 1600, height: 1200, tone: 'green',
    alt: 'Palak paneer — cubes of paneer in a smooth green spinach curry',
    shot: 'Saag/palak paneer in a bowl, bright green, paneer cubes visible, with roti.',
  },
  'pani-puri': {
    file: 'pani-puri-indian-street-food-murfreesboro',
    width: 1600, height: 1200, tone: 'saffron',
    alt: 'Pani puri — crisp puris filled with potato around a bowl of tangy pani',
    shot: 'Pani puri plate with the pani in a small jug, one puri being filled. Bright, fun, close-up.',
  },
  'chilli-paneer': {
    file: 'chilli-paneer-indo-chinese-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Chilli paneer with onions and bell peppers in a glossy red sauce',
    shot: 'Chilli paneer in a wok-style bowl, glossy sauce, peppers and spring onion.',
  },
  'hakka-noodles': {
    file: 'hakka-noodles-indo-chinese-clayoven',
    width: 1600, height: 1200, tone: 'charcoal',
    alt: 'Stir-fried Hakka noodles with cabbage and vegetables',
    shot: 'Hakka noodles lifted with chopsticks/fork, motion feel, steam.',
  },
  'garlic-naan': {
    file: 'garlic-naan-tandoor-bread-murfreesboro',
    width: 1600, height: 1200, tone: 'saffron',
    alt: 'A stack of charred, blistered naan bread',
    shot: 'Garlic naan in a basket or being pulled from the tandoor wall.',
  },
  'gulab-jamun': {
    file: 'gulab-jamun-indian-dessert-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Gulab jamun dumplings frying golden in a kadai',
    shot: 'Gulab jamun in a small bowl with syrup, shallow depth of field.',
  },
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
