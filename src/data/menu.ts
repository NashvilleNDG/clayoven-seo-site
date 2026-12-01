/**
 * Full menu shown on /menu/. Names, prices and descriptions are copied from the live ordering
 * menu at https://clay-oven.com/menu (checked 2026-12-02); obvious typos were fixed.
 * Ordering itself stays on clay-oven.com — if a price changes there, update it here too.
 *
 * `photo` = file name (without extension) in src/assets/menu/ — real Clayoven dish photos.
 * `diet`: 'veg' | 'nonveg' | 'choice' (veg or meat option, e.g. fried rice, tikka masala)
 */
export type Diet = 'veg' | 'nonveg' | 'choice';

export interface MenuItem {
  name: string;
  price: string;
  desc?: string;
  diet?: Diet;
  chef?: boolean;
  photo?: string;
}

export interface MenuSection {
  id: string;
  title: string;
  intro?: string;
  /** default diet for items that don't set one */
  diet?: Diet;
  items: MenuItem[];
}

const CS = { chef: true } as const;

export const menu: MenuSection[] = [
  {
    id: 'soups', title: 'Soups', diet: 'veg',
    items: [
      { name: 'Tomato Soup', price: '5.00', desc: 'Fresh tomatoes cooked with coconut milk and spices.', ...CS, photo: 'tomato-soup' },
      { name: 'Hot & Sour Soup', price: '5.00', desc: 'Veg broth thickened with chopped veggies, ginger, garlic and rice vinegar.', photo: 'hot-sour-soup' },
      { name: 'Veg Manchow Soup', price: '5.00', desc: 'Vegetable broth with finely diced veggies, mushroom, ginger and soy.', ...CS, photo: 'veg-manchow-soup' },
      { name: 'Sweet Corn Soup', price: '5.00', photo: 'sweet-corn-soup' },
    ],
  },
  {
    id: 'veg-appetizers', title: 'Vegetarian Appetizers', diet: 'veg',
    items: [
      { name: 'Veg Samosa', price: '6.00', desc: 'Handmade crispy, flaky crust filled with spiced potatoes.' },
      { name: 'Manchurian', price: '13.00', desc: 'Deep-fried paneer or veg tossed in a soy-sauce-based gravy.' },
      { name: 'Veg 65', price: '12.00', desc: 'A South Indian favorite: crispy vegetable fritters marinated in aromatic spices, deep-fried and tossed with curry leaves and green chilies.' },
      { name: 'Pani Puri', price: '8.00', desc: 'Puri filled with a watery mixture of tamarind, chili, mint, chaat masala and chickpeas.', photo: 'pani-puri' },
      { name: 'Onion Pakora', price: '8.00' },
      { name: 'Paneer Chilli', price: '12.00', photo: 'chilli-paneer' },
      { name: 'Chilli Baby Corn', price: '11.00', photo: 'chilli-baby-corn' },
      { name: 'Samosa Chaat', price: '9.00', desc: 'Samosas chopped with onions, tomatoes, chickpeas, mint sauce, tamarind sauce and yogurt, sprinkled with crispy noodles.', ...CS, photo: 'samosa-chaat' },
      { name: 'Bhel Puri', price: '8.00', desc: 'Puffed rice mixed with chopped onions, tomatoes, cilantro, mint sauce and tamarind sauce.', photo: 'bhelpuri' },
      { name: 'French Fries', price: '6.00', desc: 'Crispy golden potato fries.' },
      { name: 'Veg Spring Roll', price: '8.00', desc: 'Crunchy spring rolls filled with fresh vegetables.' },
      { name: 'Vada Pav', price: '6.99' },
      { name: 'Idli Sambhar (3 pcs)', price: '8.99' },
    ],
  },
  {
    id: 'non-veg-appetizers', title: 'Non-Veg Appetizers', diet: 'nonveg',
    items: [
      { name: 'Chicken 65', price: '13.00', desc: 'Chicken tossed in yogurt and tempered chilli spices.', photo: 'chicken-65' },
      { name: 'Chicken Manchurian', price: '13.00', desc: 'Crispy chicken fritters sautéed with ginger, garlic and soy sauce.', photo: 'chicken-manchurian' },
      { name: 'Chilli Chicken', price: '13.00', desc: 'Deep-fried chicken sautéed with onions and green chilies in Schezwan sauce.', photo: 'chilli-chicken' },
      { name: 'Chilli Shrimp', price: '13.00', photo: 'shrimp-chilli' },
      { name: 'Masala Fish Fry', price: '14.00', desc: 'Fish slices marinated in a house-made red sauce, lightly coated and fried.', photo: 'masala-fish-fry' },
      { name: 'Chicken Majestic', price: '14.00' },
    ],
  },
  {
    id: 'tandoor', title: 'Tandoor', diet: 'nonveg',
    intro: 'Marinated meats, seafood and paneer grilled in our clay oven.',
    items: [
      { name: 'Tandoori Chicken', price: '16.00', desc: 'Bone-in chicken legs marinated in yogurt, generously spiced and roasted in the clay oven.' },
      { name: 'Chicken Tikka Tandoori', price: '16.00', desc: 'Tender boneless chicken marinated in yogurt with fresh spices, cooked on a skewer in the clay oven.', ...CS, photo: 'chicken-tikka-tandoor' },
      { name: 'Malai Chicken', price: '16.00', desc: 'Mildly spiced chicken baked on a skewer over a slow charcoal fire.', photo: 'malai-chicken' },
      { name: 'Lamb Seekh Kebab', price: '18.00', desc: 'Minced lamb marinated in yogurt, garlic, ginger and Indian spices.' },
      { name: 'Tandoori Mix Grill', price: '20.00', desc: 'An assortment of tandoori chicken, chicken tikka, malai chicken, malai shrimp and lamb boti kebab.', photo: 'tandoori-mix-grill' },
      { name: 'Tandoori Pomfret', price: '18.00', desc: 'Whole pomfret, marinated and cooked in the tandoor.', ...CS, photo: 'tandoori-pomfret' },
      { name: 'Paneer Tikka', price: '15.00', diet: 'veg', desc: 'Homemade cheese marinated in yogurt with fresh spices, cooked on a skewer in the clay oven.', photo: 'paneer-tikka-tandoor' },
      { name: 'Malai Paneer Tikka', price: '15.00', diet: 'veg', photo: 'malai-paneer-tikka' },
      { name: 'Corn Kebab', price: '15.00', diet: 'veg' },
      { name: 'Chicken Seekh Kebab', price: '16.00', photo: 'chicken-seekh-kebab' },
    ],
  },
  {
    id: 'indo-chinese', title: 'Indo-Chinese', diet: 'choice',
    items: [
      { name: 'Fried Rice', price: '13.00+', desc: 'Basmati rice wok-tossed with veggies, chicken or egg.', photo: 'fried-rice' },
      { name: 'Schezwan Fried Rice', price: '13.00+', desc: 'Red-chilli spiced fried rice.', photo: 'schezwan-fried-rice' },
      { name: 'Hakka Noodles', price: '13.00+', desc: 'Noodles stir-fried with shredded vegetables, chicken or egg.', ...CS, photo: 'hakka-noodles' },
    ],
  },
  {
    id: 'veg-entrees', title: 'Vegetarian Entrées', diet: 'veg',
    items: [
      { name: 'Dal Tadka', price: '14.00', desc: 'Yellow lentils cooked with tomatoes, ginger, garlic, cilantro and spices.' },
      { name: 'Chana Masala', price: '14.00', desc: 'Chickpeas cooked with onions and a fresh tomato sauce with spices.' },
      { name: 'Aloo Gobi', price: '14.00', desc: 'Potatoes and cauliflower cooked with onions, tomatoes and spices.', photo: 'aloo-gobi' },
      { name: 'Bhindi Do Pyaza', price: '14.00', desc: 'Tender okra sautéed with onions, tomatoes, herbs and spices.', photo: 'bhindi-do-pyaza' },
      { name: 'Dal Makhani', price: '14.00' },
      { name: 'Veg Curry', price: '14.00', photo: 'veg-curry' },
      { name: 'Malai Kofta', price: '15.00', desc: 'Cottage cheese and vegetable balls in a creamy cashew sauce with spices.', photo: 'malai-kofta' },
      { name: 'Veg Korma', price: '15.00', desc: 'Vegetables cooked in a creamy cashew sauce with spices and herbs.', photo: 'veg-korma' },
      { name: 'Saag Paneer', price: '15.00', desc: 'Paneer in chopped spinach cooked with fresh onions, tomatoes and spices.' },
      { name: 'Veg Tikka Masala', price: '15.00', desc: 'Fresh vegetables in a tomato-and-onion sauce with herbs and spices.', ...CS, photo: 'veg-tikka-masala' },
      { name: 'Paneer Tikka Masala', price: '15.00', desc: 'Marinated paneer in a tomato-and-onion sauce with herbs and spices.', ...CS, photo: 'paneer-tikka-masala' },
      { name: 'Paneer Makhani', price: '15.00', photo: 'paneer-makhani' },
      { name: 'Paneer Bhurji', price: '14.00', photo: 'paneer-bhurji' },
      { name: 'Shahi Paneer', price: '15.00', photo: 'shahi-paneer' },
      { name: 'Kaju Mutter Paneer', price: '15.00', photo: 'kaju-mutter-paneer' },
      { name: 'Veg Kadai', price: '14.00', desc: 'A coarsely ground spice blend with onion, tomato and capsicum, cooked down to a thick gravy.', ...CS, photo: 'veg-kadai' },
      { name: 'Paneer Kadai', price: '15.00', desc: 'A coarsely ground spice blend with onion, tomato and capsicum, cooked down to a thick gravy.', ...CS, photo: 'paneer-kadai' },
      { name: 'Kaju Lasan (Garlic)', price: '15.00' },
      { name: 'Sham Savera', price: '15.00' },
      { name: 'Paneer Lasuni', price: '15.00', photo: 'paneer-lasuni' },
      { name: 'Paneer Angara', price: '15.00' },
      { name: 'Baigan Bharta (Eggplant)', price: '14.00' },
      { name: 'Chole Bhatura', price: '12.99', photo: 'chana-bhatura' },
      { name: 'Chole Poori', price: '12.99', photo: 'chole-puri' },
    ],
  },
  {
    id: 'non-veg-entrees', title: 'Non-Veg Entrées', diet: 'nonveg',
    items: [
      { name: 'Tikka Masala', price: '15.00+', diet: 'choice', desc: 'Tender boneless choice of meat cooked in a rich tomato sauce with cream and spices.', ...CS, photo: 'chicken-tikka-masala' },
      { name: 'Butter Masala', price: '15.00+', diet: 'choice', desc: 'Boneless choice of meat in a creamy, tangy tomato sauce with spices.', ...CS },
      { name: 'Korma', price: '15.00+', diet: 'choice', desc: 'Boneless choice of meat in a creamy cashew sauce with spices and herbs.', ...CS, photo: 'korma' },
      { name: 'Saag Curry', price: '15.00+', diet: 'choice', desc: 'Choice of meat cooked with creamy chopped spinach and spices.', photo: 'saag-chicken' },
      { name: 'Vindaloo', price: '15.00+', diet: 'choice', desc: 'Choice of meat in a rich, spicy, tangy gravy.', photo: 'vindaloo' },
      { name: 'Chettinad', price: '15.00+', diet: 'choice', photo: 'chettinad' },
      { name: 'Egg Ghotala', price: '14.00' },
      { name: 'Goat Curry', price: '17.00' },
      { name: 'Egg Curry', price: '14.00' },
      { name: 'Butter Chicken', price: '15.00' },
      { name: 'Chicken Tikka Masala', price: '15.00', photo: 'chicken-tikka-masala' },
      { name: 'Chicken Korma', price: '15.00', photo: 'korma' },
      { name: 'Chicken Kadai', price: '15.00' },
      { name: 'Methi Chicken', price: '15.00', desc: 'Chunks of chicken cooked with fenugreek, herbs and spices.', photo: 'methi-chicken' },
      { name: 'Chicken Chettinad', price: '15.00', photo: 'chettinad' },
      { name: 'Chicken Vindaloo', price: '15.00', photo: 'vindaloo' },
      { name: 'Chicken Saag', price: '15.00', photo: 'saag-chicken' },
      { name: 'Chicken Curry', price: '15.00', photo: 'chicken-curry' },
      { name: 'Desi Chicken Curry (with bone)', price: '16.00' },
      { name: 'Mango Chicken', price: '15.00', photo: 'mango-chicken-curry' },
    ],
  },
  {
    id: 'biryani', title: 'Biryani',
    items: [
      { name: 'Veg Biryani', price: '14.00', diet: 'veg', photo: 'veg-biryani' },
      { name: 'Paneer Biryani', price: '15.00', diet: 'veg' },
      { name: 'Chicken Dum Biryani (Hyderabadi)', price: '16.00', diet: 'nonveg', photo: 'chicken-biryani' },
      { name: 'Lamb Biryani', price: '16.00', diet: 'nonveg', photo: 'lamb-biryani' },
      { name: 'Goat Biryani', price: '17.00', diet: 'nonveg', photo: 'goat-biryani' },
      { name: 'Shrimp Biryani', price: '16.00', diet: 'nonveg', photo: 'shrimp-biryani' },
      { name: 'Egg Biryani', price: '14.00', diet: 'nonveg' },
      { name: 'Vijayawada Chicken Biryani', price: '16.00', diet: 'nonveg' },
      { name: 'Vijayawada Veg Biryani', price: '14.00', diet: 'veg' },
      { name: 'Boneless Chicken Biryani', price: '16.00', diet: 'nonveg' },
    ],
  },
  {
    id: 'breads', title: 'Breads', diet: 'veg',
    items: [
      { name: 'Butter Naan', price: '4.00' },
      { name: 'Bullet Naan', price: '4.00', photo: 'bullet-naan' },
      { name: 'Garlic Naan', price: '4.00' },
      { name: 'Plain Naan', price: '3.00', photo: 'plain-naan' },
      { name: 'Cheese Naan', price: '5.00', photo: 'cheese-naan' },
      { name: 'Roti', price: '3.00', photo: 'roti' },
      { name: 'Chapati', price: '3.00' },
      { name: 'Laccha Paratha', price: '4.00' },
      { name: 'Plain Paratha', price: '4.00' },
      { name: 'Onion Kulcha', price: '5.00' },
      { name: 'Kashmiri Naan', price: '5.00' },
      { name: 'Aloo Paratha', price: '5.00', photo: 'aloo-paratha' },
    ],
  },
  {
    id: 'sides', title: 'Sides & Accompaniments', diet: 'veg',
    items: [
      { name: 'Rice', price: '3.00' },
      { name: 'Papad', price: '3.00', desc: 'Crispy, thin lentil wafers.', photo: 'papad' },
      { name: 'Masala Papad', price: '5.00', photo: 'masala-papad' },
      { name: 'Mint Chutney', price: '1.00' },
      { name: 'Tamarind Chutney', price: '1.00' },
      { name: 'Yogurt', price: '2.00', photo: 'yogurt' },
      { name: 'Raita', price: '3.00', desc: 'Yogurt dip with chopped cucumbers and spices.', photo: 'raita' },
      { name: 'Tikka Masala Sauce', price: '8.00' },
      { name: 'Garden Salad', price: '8.00', photo: 'green-salad' },
    ],
  },
  {
    id: 'desserts', title: 'Desserts', diet: 'veg',
    items: [
      { name: 'Gulab Jamun', price: '5.00', desc: 'Soft fried milk dumplings soaked in rose-water sugar syrup.' },
      { name: 'Ras Malai', price: '5.00', desc: 'Homemade soft milk patties soaked in sweetened condensed milk with pistachio.', photo: 'ras-malai' },
      { name: 'Rice Kheer', price: '5.00' },
    ],
  },
  {
    id: 'drinks', title: 'Drinks',
    items: [
      { name: 'Mango Lassi', price: '4.00' },
      { name: 'Chaas', price: '4.00', photo: 'salted-lassi' },
      { name: 'Mango Juice', price: '4.00' },
      { name: 'Iced Tea', price: '3.00', photo: 'ice-tea' },
      { name: 'Masala Tea', price: '3.00' },
      { name: 'Coke', price: '2.50', photo: 'coke' },
      { name: 'Diet Coke', price: '2.50', photo: 'diet-coke' },
      { name: 'Sprite', price: '2.50', photo: 'sprite' },
      { name: 'Limca', price: '3.00' },
      { name: 'Thums Up', price: '3.00', photo: 'thumps-up' },
      { name: 'Lemonade', price: '3.00', photo: 'lemonade' },
      { name: 'Ginger Ale', price: '3.00', photo: 'ginger-ale' },
      { name: 'Water', price: '2.00', photo: 'water' },
      { name: 'Royal Crown Cola', price: '2.50', photo: 'royal-crown-cola' },
      { name: 'Dr Pepper', price: '2.50', photo: 'dr-pepper' },
      { name: 'Jaljeera', price: '3.00' },
    ],
  },
];

export const menuItemCount = menu.reduce((n, s) => n + s.items.length, 0);

export const lunchCombos: MenuItem[] = [
  { name: 'Non-Veg Meal Combo', price: '11.99', diet: 'nonveg', desc: 'A complete meal: your choice of curry, a chef’s special curry, rice, an appetizer, naan and dessert.' },
  { name: 'Veg Meal Combo', price: '11.99', diet: 'veg', desc: 'A complete vegetarian meal: your choice of curry, a chef’s special curry, rice, an appetizer, naan and dessert.' },
];
