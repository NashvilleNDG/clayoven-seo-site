/**
 * Menu highlights shown as crawlable text on the cuisine pages.
 * Names and prices are taken from https://clay-oven.com/menu (checked 2026-12-01).
 * Descriptions are original, written for this site. The full, live ordering menu stays on
 * clay-oven.com — if a price changes there, update it here too (or drop `price`).
 *
 * spice: 0 = not spicy, 1 = mild, 2 = medium, 3 = hot — the typical heat for the style.
 */

export type Category =
  | 'Soups' | 'Appetizers' | 'Tandoor' | 'Indo-Chinese' | 'Veg Mains'
  | 'Non-Veg Mains' | 'Biryani' | 'Breads' | 'Desserts' | 'Drinks';

export const CATEGORY_ORDER: Category[] = [
  'Soups', 'Appetizers', 'Tandoor', 'Indo-Chinese', 'Veg Mains',
  'Non-Veg Mains', 'Biryani', 'Breads', 'Desserts', 'Drinks',
];

export interface Dish {
  slug: string;
  name: string;
  category: Category;
  description: string;
  veg: boolean;
  /** Typically made without dairy/egg — guests should still confirm vegan prep when ordering */
  veganFriendly?: boolean;
  spice: 0 | 1 | 2 | 3;
  price?: string;
  region?: string;
  signature?: boolean;
  /** real photo: file name (no suffix) in src/assets/menu — see menu.ts */
  image?: string;
}

export const dishes: Dish[] = [
  // Soups
  { slug: 'veg-manchow-soup', image: 'veg-manchow-soup', name: 'Veg Manchow Soup', category: 'Soups', veg: true, spice: 2, price: '$5.00', region: 'Indo-Chinese',
    description: 'A peppery, soy-dark broth thick with finely diced vegetables, mushroom and ginger — the Indo-Chinese cold-weather classic.' },
  { slug: 'tomato-soup', image: 'tomato-soup', name: 'Tomato Soup', category: 'Soups', veg: true, spice: 1, price: '$5.00',
    description: 'Ripe tomatoes simmered with coconut milk and gentle spices for a silky, lightly sweet bowl.' },

  // Appetizers
  { slug: 'pani-puri', image: 'pani-puri', name: 'Pani Puri', category: 'Appetizers', veg: true, veganFriendly: true, spice: 2, price: '$8.00', region: 'North India street food', signature: true,
    description: 'Hollow, paper-thin puris you crack open, fill with chickpeas and a cold tamarind-mint-chili water, and eat in one bite — tangy, spicy and crunchy all at once.' },
  { slug: 'paneer-chilli', image: 'chilli-paneer', name: 'Paneer Chilli (Chilli Paneer)', category: 'Appetizers', veg: true, spice: 2, price: '$12.00', region: 'Indo-Chinese', signature: true,
    description: 'Crisp-fried cubes of paneer wok-tossed with onion, bell pepper and green chili in a glossy soy-garlic sauce.' },
  { slug: 'chilli-baby-corn', image: 'chilli-baby-corn', name: 'Chilli Baby Corn', category: 'Appetizers', veg: true, spice: 2, price: '$11.00', region: 'Indo-Chinese', signature: true,
    description: 'Battered baby corn fried until crunchy, then tossed hot with chilies, garlic and spring onion.' },
  { slug: 'veg-samosa', name: 'Veg Samosa', category: 'Appetizers', veg: true, spice: 1, price: '$6.00', region: 'North India',
    description: 'Handmade flaky pastry triangles packed with cumin-spiced potato and peas, served with chutneys.' },
  { slug: 'samosa-chaat', image: 'samosa-chaat', name: 'Samosa Chaat', category: 'Appetizers', veg: true, spice: 1, price: '$9.00', region: 'North India street food',
    description: 'Broken samosas layered with chickpeas, onion, tomato, yogurt, tamarind and mint chutneys and a crunch of sev.' },
  { slug: 'veg-65', name: 'Veg 65', category: 'Appetizers', veg: true, spice: 3, price: '$12.00', region: 'South India',
    description: 'Spiced vegetable fritters fried crisp and finished with curry leaves and green chili — a South Indian bar-snack favorite.' },
  { slug: 'chicken-65', image: 'chicken-65', name: 'Chicken 65', category: 'Appetizers', veg: false, spice: 3, price: '$13.00', region: 'South India (Chennai)',
    description: 'Bite-size chicken marinated in yogurt and red chili, fried and tempered with curry leaves. Hot, crunchy, addictive.' },
  { slug: 'chicken-lollipop', name: 'Chicken Lollipop', category: 'Appetizers', veg: false, spice: 2, price: '$14.00', region: 'Indo-Chinese',
    description: 'Frenched chicken wings in a spiced, zesty batter, fried so the meat pulls off the bone in one go.' },
  { slug: 'idli-sambhar', name: 'Idli Sambhar (3 pcs)', category: 'Appetizers', veg: true, spice: 1, price: '$8.99', region: 'South India',
    description: 'Soft steamed rice-and-lentil cakes with a tangy lentil-vegetable sambhar for dipping.' },

  // Tandoor
  { slug: 'tandoori-chicken', name: 'Tandoori Chicken', category: 'Tandoor', veg: false, spice: 2, price: '$16.00', region: 'Punjab', signature: true,
    description: 'Bone-in chicken legs marinated in yogurt, chili and garam masala, then roasted in the clay oven until charred at the edges and juicy inside.' },
  { slug: 'chicken-tikka', image: 'chicken-tikka-tandoor', name: 'Chicken Tikka Tandoori', category: 'Tandoor', veg: false, spice: 2, price: '$16.00', region: 'Punjab',
    description: 'Boneless chicken in a spiced yogurt marinade, skewered and cooked in the tandoor.' },
  { slug: 'malai-chicken', image: 'malai-chicken', name: 'Malai Chicken', category: 'Tandoor', veg: false, spice: 1, price: '$16.00', region: 'Mughlai',
    description: 'Chicken in a mild, creamy marinade, skewered and cooked slowly over the clay oven’s heat — a gentle tandoor pick for first-timers and kids.' },
  { slug: 'lamb-seekh-kebab', name: 'Lamb Seekh Kebab', category: 'Tandoor', veg: false, spice: 2, price: '$18.00', region: 'Mughlai',
    description: 'Minced lamb seasoned with ginger, garlic and warm spices, pressed onto long skewers and grilled in the clay oven.' },
  { slug: 'tandoori-mix-grill', image: 'tandoori-mix-grill', name: 'Tandoori Mix Grill', category: 'Tandoor', veg: false, spice: 2, price: '$20.00',
    description: 'A sizzling platter of tandoori chicken, chicken tikka, malai chicken, malai shrimp and lamb boti kebab — the best way to taste the whole tandoor.' },
  { slug: 'paneer-tikka', image: 'paneer-tikka-tandoor', name: 'Paneer Tikka', category: 'Tandoor', veg: true, spice: 2, price: '$15.00', region: 'Punjab',
    description: 'Thick cubes of house-made paneer in spiced yogurt, skewered with peppers and onion and kissed by the tandoor flame.' },

  // Indo-Chinese
  { slug: 'hakka-noodles', image: 'hakka-noodles', name: 'Hakka Noodles', category: 'Indo-Chinese', veg: true, spice: 1, price: 'from $13.00', region: 'Indo-Chinese (Kolkata)', signature: true,
    description: 'Thin noodles stir-fried over high heat with shredded cabbage, carrot and peppers — choose vegetable, chicken or egg.' },
  { slug: 'schezwan-fried-rice', image: 'schezwan-fried-rice', name: 'Schezwan Fried Rice', category: 'Indo-Chinese', veg: true, spice: 3, price: 'from $13.00', region: 'Indo-Chinese',
    description: 'Basmati rice wok-tossed in a fiery red chili-garlic Schezwan sauce.' },
  { slug: 'manchurian', name: 'Manchurian (Paneer or Veg)', category: 'Indo-Chinese', veg: true, spice: 2, price: '$13.00', region: 'Indo-Chinese',
    description: 'Fried paneer or vegetable dumplings simmered in a tangy soy-ginger-garlic gravy.' },
  { slug: 'chilli-chicken', image: 'chilli-chicken', name: 'Chilli Chicken', category: 'Indo-Chinese', veg: false, spice: 3, price: '$13.00', region: 'Indo-Chinese',
    description: 'Crispy chicken sautéed with onions and green chilies in Schezwan sauce.' },

  // Veg mains
  { slug: 'saag-paneer', name: 'Saag Paneer (Palak Paneer)', category: 'Veg Mains', veg: true, spice: 1, price: '$15.00', region: 'Punjab', signature: true,
    description: 'Chopped spinach slow-cooked with onion, tomato, garlic and spices, folded with soft cubes of paneer.' },
  { slug: 'paneer-tikka-masala', image: 'paneer-tikka-masala', name: 'Paneer Tikka Masala', category: 'Veg Mains', veg: true, spice: 2, price: '$15.00', region: 'North India',
    description: 'Marinated paneer in a rich onion-tomato masala — the vegetarian answer to chicken tikka masala.' },
  { slug: 'dal-tadka', name: 'Dal Tadka', category: 'Veg Mains', veg: true, veganFriendly: true, spice: 1, price: '$14.00', region: 'North India',
    description: 'Yellow lentils cooked soft with tomato, ginger and garlic, finished with a sizzling tempering of cumin and chili.' },
  { slug: 'dal-makhani', name: 'Dal Makhani', category: 'Veg Mains', veg: true, spice: 1, price: '$14.00', region: 'Punjab',
    description: 'Black lentils and kidney beans simmered low and slow until creamy and deep.' },
  { slug: 'chana-masala', name: 'Chana Masala', category: 'Veg Mains', veg: true, veganFriendly: true, spice: 2, price: '$14.00', region: 'Punjab',
    description: 'Chickpeas in a tangy onion-tomato gravy sharpened with dried mango and warm spices.' },
  { slug: 'aloo-gobi', image: 'aloo-gobi', name: 'Aloo Gobi', category: 'Veg Mains', veg: true, veganFriendly: true, spice: 1, price: '$14.00', region: 'North India',
    description: 'Potato and cauliflower pan-cooked dry with onion, tomato, turmeric and cumin.' },
  { slug: 'bhindi-do-pyaza', image: 'bhindi-do-pyaza', name: 'Bhindi Do Pyaza', category: 'Veg Mains', veg: true, veganFriendly: true, spice: 1, price: '$14.00', region: 'North India',
    description: 'Tender okra sautéed with a double helping of onions, tomato and herbs.' },
  { slug: 'baigan-bharta', name: 'Baigan Bharta', category: 'Veg Mains', veg: true, veganFriendly: true, spice: 2, price: '$14.00', region: 'Punjab',
    description: 'Smoky roasted eggplant mashed and cooked with onion, tomato, garlic and green chili.' },
  { slug: 'malai-kofta', image: 'malai-kofta', name: 'Malai Kofta', category: 'Veg Mains', veg: true, spice: 1, price: '$15.00', region: 'Mughlai',
    description: 'Paneer-and-vegetable dumplings in a smooth, creamy cashew sauce.' },
  { slug: 'chole-bhatura', image: 'chana-bhatura', name: 'Chole Bhatura', category: 'Veg Mains', veg: true, spice: 2, price: '$12.99', region: 'Punjab (Delhi)',
    description: 'Spiced chickpea curry with big, puffed fried bhatura bread — a Delhi weekend breakfast-for-lunch.' },

  // Non-veg mains
  { slug: 'butter-chicken', name: 'Butter Chicken', category: 'Non-Veg Mains', veg: false, spice: 1, price: '$15.00', region: 'Delhi (Punjabi)', signature: true,
    description: 'Chicken in a velvety tomato-butter sauce — mild, rich and made for mopping up with naan.' },
  { slug: 'chicken-tikka-masala', image: 'chicken-tikka-masala', name: 'Chicken Tikka Masala', category: 'Non-Veg Mains', veg: false, spice: 2, price: '$15.00', region: 'North Indian / British-Indian', signature: true,
    description: 'Charred chicken tikka simmered in a creamy, spiced tomato-onion sauce. A little bolder and tangier than butter chicken.' },
  { slug: 'egg-ghotala', name: 'Egg Ghotala', category: 'Non-Veg Mains', veg: false, spice: 2, price: '$14.00', region: 'Gujarat / Mumbai street food', signature: true,
    description: 'A Surat street-food favorite: boiled and scrambled eggs cooked together into a buttery, spiced onion-tomato masala. Great with naan or paratha.' },
  { slug: 'goat-curry', name: 'Goat Curry', category: 'Non-Veg Mains', veg: false, spice: 2, price: '$17.00',
    description: 'Bone-in goat braised slowly in an onion-tomato gravy until it falls from the bone.' },
  { slug: 'vindaloo', image: 'vindaloo', name: 'Vindaloo', category: 'Non-Veg Mains', veg: false, spice: 3, price: 'from $15.00', region: 'Goa',
    description: 'Your choice of meat in a fiery, vinegar-sharp red chili gravy.' },
  { slug: 'chicken-chettinad', image: 'chettinad', name: 'Chicken Chettinad', category: 'Non-Veg Mains', veg: false, spice: 3, price: '$15.00', region: 'Tamil Nadu',
    description: 'Chicken in a peppery South Indian masala of roasted spices, coconut and curry leaves.' },

  // Biryani
  { slug: 'hyderabadi-chicken-dum-biryani', image: 'chicken-biryani', name: 'Hyderabadi Chicken Dum Biryani', category: 'Biryani', veg: false, spice: 2, price: '$16.00', region: 'Hyderabad, Telangana', signature: true,
    description: 'Spiced chicken layered with long-grain basmati, fried onions, mint and saffron, then sealed and cooked “dum” — slowly, in its own steam — so every grain picks up the masala.' },
  { slug: 'vijayawada-chicken-biryani', name: 'Vijayawada Chicken Biryani', category: 'Biryani', veg: false, spice: 3, price: '$16.00', region: 'Vijayawada, Andhra Pradesh', signature: true,
    description: 'Andhra-style and unapologetically hot: boneless chicken fried with green chilies and curry leaves, piled over red-spiced biryani rice.' },
  { slug: 'goat-biryani', image: 'goat-biryani', name: 'Goat Biryani', category: 'Biryani', veg: false, spice: 2, price: '$17.00',
    description: 'Bone-in goat cooked with whole spices and layered with basmati rice.' },
  { slug: 'veg-biryani', image: 'veg-biryani', name: 'Veg Biryani', category: 'Biryani', veg: true, spice: 2, price: '$14.00',
    description: 'Seasonal vegetables and basmati rice cooked with whole spices, mint and fried onions.' },
  { slug: 'paneer-biryani', name: 'Paneer Biryani', category: 'Biryani', veg: true, spice: 2, price: '$15.00',
    description: 'Basmati layered with spiced paneer — a filling vegetarian biryani.' },
  { slug: 'vijayawada-veg-biryani', name: 'Vijayawada Veg Biryani', category: 'Biryani', veg: true, spice: 3, price: '$14.00', region: 'Andhra Pradesh',
    description: 'The Andhra treatment for vegetarians: chili-forward rice with fried vegetables and curry leaves.' },

  // Breads
  { slug: 'garlic-naan', name: 'Garlic Naan', category: 'Breads', veg: true, spice: 0, price: '$4.00', signature: true,
    description: 'Leavened flatbread slapped onto the hot wall of the tandoor, blistered, then brushed with butter and chopped garlic.' },
  { slug: 'butter-naan', name: 'Butter Naan', category: 'Breads', veg: true, spice: 0, price: '$4.00',
    description: 'Soft, puffy tandoor naan finished with melted butter.' },
  { slug: 'bullet-naan', image: 'bullet-naan', name: 'Bullet Naan', category: 'Breads', veg: true, spice: 2, price: '$4.00',
    description: 'Naan topped with chopped green chilies for a little kick.' },
  { slug: 'laccha-paratha', name: 'Laccha Paratha', category: 'Breads', veg: true, spice: 0, price: '$4.00',
    description: 'Layered, flaky whole-wheat bread that pulls apart in spirals.' },
  { slug: 'roti', image: 'roti', name: 'Roti', category: 'Breads', veg: true, veganFriendly: true, spice: 0, price: '$3.00',
    description: 'Whole-wheat tandoor flatbread — lighter than naan.' },

  // Desserts
  { slug: 'gulab-jamun', name: 'Gulab Jamun', category: 'Desserts', veg: true, spice: 0, price: '$5.00', signature: true,
    description: 'Warm, soft milk dumplings fried golden and soaked in rose-scented sugar syrup.' },
  { slug: 'ras-malai', image: 'ras-malai', name: 'Ras Malai', category: 'Desserts', veg: true, spice: 0, price: '$5.00', region: 'Bengal',
    description: 'Spongy milk patties soaked in chilled, sweetened milk with pistachio.' },
  { slug: 'rice-kheer', name: 'Rice Kheer', category: 'Desserts', veg: true, spice: 0, price: '$5.00',
    description: 'Creamy rice pudding slow-cooked in milk.' },

  // Drinks
  { slug: 'mango-lassi', name: 'Mango Lassi', category: 'Drinks', veg: true, spice: 0, price: '$4.00',
    description: 'Chilled yogurt shake blended with sweet mango — the classic cool-down for spicy food.' },
  { slug: 'masala-tea', name: 'Masala Tea', category: 'Drinks', veg: true, spice: 0, price: '$3.00',
    description: 'Black tea brewed with milk, ginger and cardamom.' },
  { slug: 'chaas', image: 'salted-lassi', name: 'Chaas', category: 'Drinks', veg: true, spice: 0, price: '$4.00',
    description: 'Thin, savory spiced buttermilk — light and refreshing with a heavy meal.' },
];

export const bySlug = (slug: string) => {
  const d = dishes.find((x) => x.slug === slug);
  if (!d) throw new Error(`Unknown dish slug: ${slug}`);
  return d;
};
export const pick = (...slugs: string[]) => slugs.map(bySlug);
export const signatureDishes = () => dishes.filter((d) => d.signature);

export const spiceLabel = ['Not spicy', 'Mild', 'Medium', 'Hot'] as const;
