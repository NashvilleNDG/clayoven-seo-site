/**
 * Image slots. To use a real photo, save it in  src/assets/images/  with EXACTLY the `file`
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
    alt: 'Skewers of chicken tikka cooking over the glowing clay tandoor at Clayoven in Murfreesboro',
    shot: 'Hero. Tandoor mouth with flame / skewers going in, or a sizzling platter fresh off the tandoor. Dark, moody, warm light. Leave the left 40% calm for headline text.',
  },
  'hyderabadi-biryani': {
    file: 'hyderabadi-chicken-dum-biryani-clayoven-murfreesboro',
    width: 1600, height: 1200, tone: 'saffron',
    alt: 'Hyderabadi chicken dum biryani with saffron rice, fried onions and mint in a copper handi',
    shot: 'Overhead or 45° of Hyderabadi dum biryani in a handi, lid just lifted, steam visible, raita on the side.',
  },
  'vijayawada-biryani': {
    file: 'vijayawada-chicken-biryani-clayoven-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Spicy Vijayawada chicken biryani topped with fried green chilies and curry leaves',
    shot: 'Vijayawada biryani on a plate — show the fried chicken pieces, green chilies and curry leaves on top.',
  },
  'tandoori-chicken': {
    file: 'tandoori-chicken-clay-oven-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Charred bone-in tandoori chicken legs with sliced onion and lemon',
    shot: 'Tandoori chicken on a sizzler plate with onion rings & lemon. Capture char marks and steam.',
  },
  'tandoori-mix-grill': {
    file: 'tandoori-mixed-grill-platter-clayoven',
    width: 1600, height: 1200, tone: 'charcoal',
    alt: 'Tandoori mixed grill platter with chicken tikka, seekh kebab, malai chicken and shrimp',
    shot: 'Mixed grill sizzler, low angle, steam/smoke, dark background.',
  },
  'butter-chicken': {
    file: 'butter-chicken-murfreesboro-clayoven',
    width: 1600, height: 1200, tone: 'saffron',
    alt: 'Butter chicken in a creamy orange tomato sauce with a swirl of cream, next to garlic naan',
    shot: 'Butter chicken in a copper bowl with a cream swirl, naan torn beside it.',
  },
  'chicken-tikka-masala': {
    file: 'chicken-tikka-masala-clayoven-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Chicken tikka masala with charred chicken pieces in a spiced tomato-cream sauce',
    shot: 'Chicken tikka masala close-up showing charred tikka pieces.',
  },
  'palak-paneer': {
    file: 'palak-paneer-vegetarian-indian-food-murfreesboro',
    width: 1600, height: 1200, tone: 'green',
    alt: 'Saag paneer — cubes of paneer in a smooth green spinach curry',
    shot: 'Saag/palak paneer in a bowl, bright green, paneer cubes visible, with roti.',
  },
  'pani-puri': {
    file: 'pani-puri-indian-street-food-murfreesboro',
    width: 1600, height: 1200, tone: 'saffron',
    alt: 'Pani puri — crisp hollow puris with chickpea filling and a glass of tamarind-mint water',
    shot: 'Pani puri plate with the pani in a small jug, one puri being filled. Bright, fun, close-up.',
  },
  'chilli-paneer': {
    file: 'chilli-paneer-indo-chinese-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Chilli paneer tossed with bell peppers, onion and green chilies in a glossy sauce',
    shot: 'Chilli paneer in a wok-style bowl, glossy sauce, peppers and spring onion.',
  },
  'hakka-noodles': {
    file: 'hakka-noodles-indo-chinese-clayoven',
    width: 1600, height: 1200, tone: 'charcoal',
    alt: 'Vegetable Hakka noodles stir-fried with cabbage, carrot and peppers',
    shot: 'Hakka noodles lifted with chopsticks/fork, motion feel, steam.',
  },
  'garlic-naan': {
    file: 'garlic-naan-tandoor-bread-murfreesboro',
    width: 1600, height: 1200, tone: 'saffron',
    alt: 'Blistered garlic naan brushed with butter and chopped garlic, fresh from the tandoor',
    shot: 'Garlic naan in a basket or being pulled from the tandoor wall.',
  },
  'gulab-jamun': {
    file: 'gulab-jamun-indian-dessert-murfreesboro',
    width: 1600, height: 1200, tone: 'clay',
    alt: 'Warm gulab jamun dumplings glistening in rose sugar syrup',
    shot: 'Gulab jamun in a small bowl with syrup, shallow depth of field.',
  },
  buffet: {
    file: 'indian-lunch-buffet-murfreesboro-clayoven',
    width: 1600, height: 1000, tone: 'saffron',
    alt: 'Indian buffet line with curries, rice, naan and tandoori dishes at Clayoven',
    shot: 'Buffet line, no guests’ faces — chafing dishes lids open, labels visible.',
  },
  thali: {
    file: 'lunch-thali-combo-clayoven-murfreesboro',
    width: 1600, height: 1000, tone: 'green',
    alt: 'Lunch thali combo plate with two curries, rice, an appetizer, naan and dessert',
    shot: 'Overhead of the $11.99 lunch combo thali, all compartments visible.',
  },
  catering: {
    file: 'indian-catering-trays-murfreesboro-clayoven',
    width: 1600, height: 1000, tone: 'clay',
    alt: 'Indian catering spread with biryani, curries and naan in chafing dishes for an event',
    shot: 'Catering trays / chafers set up at an event or office, food-focused, no faces.',
  },
  bar: {
    file: 'clayoven-bar-cocktails-murfreesboro',
    width: 1600, height: 1000, tone: 'charcoal',
    alt: 'Cocktails and mocktails on the bar at Clayoven in Murfreesboro',
    shot: 'Bar counter with 3–4 drinks (mango mule, rosewater lemonade, mojito), moody low light.',
  },
  interior: {
    file: 'clayoven-dining-room-interior-murfreesboro',
    width: 1600, height: 1000, tone: 'charcoal',
    alt: 'Warm, softly lit dining room at Clayoven – Cuisine of India on Memorial Blvd',
    shot: 'Dining room, wide, set tables, warm lighting, empty or guests from behind only.',
  },
  'private-events': {
    file: 'private-event-space-indian-restaurant-murfreesboro',
    width: 1600, height: 1000, tone: 'clay',
    alt: 'Tables set for a private party at Clayoven Indian restaurant in Murfreesboro',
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
    alt: 'Clayoven takeout containers of biryani, curry and naan packed for delivery',
    shot: 'Takeout bag + open containers on a counter.',
  },
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;
