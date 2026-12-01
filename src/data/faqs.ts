/**
 * Every FAQ on the site lives here. /faq/ shows them all (grouped); other pages pick 5–6 by id.
 * Rule: answers may only state facts that appear elsewhere on this site / clay-oven.com.
 * Answers may contain simple inline HTML links.
 */
import { site, fullAddress } from './site';
import type { Faq } from '@/lib/schema';
import { orderUrl } from '@/lib/order';

const p = site.phone.display;
const L = site.lunchSpecial;
const O = site.ordering;
const H = site.happyHour;

export interface FaqItem extends Faq { id: string; group: string }

export const faqs: FaqItem[] = [
  // ——— About & visiting
  { id: 'cuisine', group: 'About Clayoven', q: 'What kind of food does Clayoven serve?',
    a: 'Clayoven – Cuisine of India serves North and South Indian food: clay-oven tandoori and naan, curries like butter chicken and saag paneer, Hyderabadi and Vijayawada biryani, South Indian dishes like idli sambhar and Chicken 65, and Indo-Chinese favorites such as Hakka noodles and chilli paneer.' },
  { id: 'location', group: 'About Clayoven', q: 'Where is Clayoven located?',
    a: `${site.name} is at ${fullAddress}, on Memorial Blvd just north of downtown Murfreesboro.` },
  { id: 'hours', group: 'About Clayoven', q: 'What are Clayoven’s hours?',
    a: 'We are open every day for lunch from 11:00 AM to 2:45 PM and for dinner from 4:20 PM to 9:30 PM.' },
  { id: 'contact', group: 'About Clayoven', q: 'How do I contact Clayoven?',
    a: `Call ${p} or email <a href="mailto:${site.email}">${site.email}</a>. You can also use our <a href="/contact/">contact page</a>.` },
  { id: 'price', group: 'About Clayoven', q: 'How much does a meal at Clayoven cost?',
    a: 'Most curries and entrées are $14–$17, biryanis are $14–$17, tandoor plates are $15–$20, naan and breads are $3–$5, and appetizers start at $6. The lunch combo is $11.99.' },
  { id: 'near-mtsu', group: 'About Clayoven', q: 'Is Clayoven close to MTSU?',
    a: 'Yes. Clayoven is on Memorial Blvd, about two miles from the MTSU campus — usually a short drive. See <a href="/indian-restaurant-near-mtsu/">Indian food near MTSU</a>.' },
  { id: 'gift-cards', group: 'About Clayoven', q: 'Does Clayoven sell gift cards?',
    a: 'Yes. Gift cards are available through our online ordering site at clay-oven.com.' },

  // ——— Ordering
  { id: 'order-online', group: 'Ordering, delivery & takeout', q: 'Can I order Clayoven online?',
    a: `Yes. Order online at <a href="${orderUrl('faq')}">clay-oven.com/menu</a> for pickup or delivery. Clayoven also has a free app for ordering, tracking orders and reordering favorites.` },
  { id: 'delivery', group: 'Ordering, delivery & takeout', q: 'Does Clayoven deliver, and what does it cost?',
    a: `Yes. When you order directly from Clayoven, delivery is a ${O.deliveryFee} fee with a ${O.deliveryMinimum} minimum order. Clayoven is also on Uber Eats and DoorDash.` },
  { id: 'direct-vs-apps', group: 'Ordering, delivery & takeout', q: 'Is it better to order directly or through Uber Eats and DoorDash?',
    a: `Ordering directly at clay-oven.com/menu gets you our flat ${O.deliveryFee} delivery fee (${O.deliveryMinimum} minimum) at our own menu prices. Delivery apps work too, but their fees and prices are set by each app.` },
  { id: 'takeout', group: 'Ordering, delivery & takeout', q: 'Can I pick up takeout?',
    a: `Yes. Order ahead online and choose pickup, or call ${p}. We are at ${fullAddress}.` },
  { id: 'group-order', group: 'Ordering, delivery & takeout', q: 'Can my office place a group order?',
    a: 'Yes — our online ordering supports group orders, so everyone can add their own dishes. For larger groups and events, see <a href="/indian-catering-murfreesboro/">catering</a>.' },

  // ——— Menu
  { id: 'vegetarian', group: 'Menu & dietary', q: 'Does Clayoven have vegetarian options?',
    a: 'Yes — lots. Vegetarian dishes include saag paneer, paneer tikka masala, dal tadka, dal makhani, chana masala, aloo gobi, malai kofta, veg and paneer biryani, pani puri, samosas and vegetarian Indo-Chinese dishes. See <a href="/vegetarian-indian-food-murfreesboro/">vegetarian Indian food</a>.' },
  { id: 'vegan', group: 'Menu & dietary', q: 'Are there vegan options?',
    a: 'Yes. Dishes such as chana masala, aloo gobi, bhindi do pyaza, baigan bharta, dal tadka and roti are traditionally made without dairy or egg. Ask us to confirm vegan preparation when you order.' },
  { id: 'spice', group: 'Menu & dietary', q: 'How spicy is the food?',
    a: 'It depends on the dish. Butter chicken, korma, malai chicken and dal makhani are mild; tikka masala and most biryanis are medium; Vijayawada biryani, vindaloo, Chicken 65 and Chettinad are hot.' },
  { id: 'first-timers', group: 'Menu & dietary', q: 'What should I order if I’m new to Indian food?',
    a: 'Start with butter chicken or chicken tikka masala, a garlic naan, rice and a mango lassi. Malai chicken from the tandoor and samosas are mild, easy favorites too. Our <a href="/blog/indian-food-guide-first-timers-murfreesboro/">first-timer’s guide</a> has more.' },
  { id: 'biryani-types', group: 'Menu & dietary', q: 'What kinds of biryani does Clayoven make?',
    a: 'Hyderabadi chicken dum biryani, Vijayawada chicken biryani, boneless chicken, goat, lamb, shrimp, egg, paneer, vegetable and Vijayawada veg biryani. Read about them on our <a href="/biryani-murfreesboro/">biryani page</a>.' },
  { id: 'south-indian', group: 'Menu & dietary', q: 'Do you serve South Indian food?',
    a: 'Yes — idli sambhar, Chicken 65, Veg 65, Chicken Chettinad and Andhra-style Vijayawada biryani, alongside our North Indian curries and tandoor dishes.' },
  { id: 'indo-chinese', group: 'Menu & dietary', q: 'Does Clayoven have Indo-Chinese food?',
    a: 'Yes: Hakka noodles, fried rice, Schezwan fried rice, chilli paneer, chilli chicken, Manchurian, chilli baby corn and Manchow soup. See <a href="/indo-chinese-murfreesboro/">Indo-Chinese in Murfreesboro</a>.' },

  // ——— Lunch & buffet
  { id: 'lunch-special', group: 'Lunch & buffet', q: 'Is there a lunch special?',
    a: `Yes. The lunch combo is ${L.price}, served ${L.days}, ${L.time}: your choice of curry, a chef’s special curry, rice, an appetizer, naan and dessert, in vegetarian or non-vegetarian versions.` },
  { id: 'buffet', group: 'Lunch & buffet', q: 'Does Clayoven have an Indian buffet?',
    a: site.buffet.schedule
      ? `Yes. Our buffet runs ${site.buffet.schedule}${site.buffet.price ? ` and is ${site.buffet.price} per person` : ''}.`
      : `Yes, Clayoven offers a buffet. Call ${p} to confirm the buffet schedule for the day you plan to visit.` },

  // ——— Catering & events
  { id: 'catering', group: 'Catering & private events', q: 'Does Clayoven cater?',
    a: 'Yes. Clayoven caters office meals, family gatherings, weddings, parties and celebrations in Murfreesboro and across Rutherford County, with pickup or delivery.' },
  { id: 'catering-how', group: 'Catering & private events', q: 'How do I order catering?',
    a: `Fill out the <a href="/indian-catering-murfreesboro/#catering-form">catering request form</a> with your date and time, number of guests, pickup or delivery, what you’d like to order and any dietary needs — or call ${p}.` },
  { id: 'catering-cost', group: 'Catering & private events', q: 'How much does Indian catering cost per person?',
    a: 'Catering pricing depends on the dishes you choose and how many guests you are feeding. Send a catering request with your guest count and menu ideas and we will get back to you with details.' },
  { id: 'private-events', group: 'Catering & private events', q: 'Can I host a private event at Clayoven?',
    a: `Yes. Clayoven hosts private events. Call ${p} or <a href="/private-events/">send an event inquiry</a>.` },

  // ——— Bar
  { id: 'bar', group: 'Bar & drinks', q: 'Does Clayoven have a bar?',
    a: 'Yes. Clayoven has a bar serving beer and wine, plus mocktails and classic Indian drinks like mango lassi and masala tea.' },
  { id: 'happy-hour', group: 'Bar & drinks', q: 'When is happy hour?',
    a: `Happy hour is ${H.time}${H.days ? ` ${H.days}` : ''}: appetizers ${H.deals[0].price}, wine ${H.deals[1].price} and beer ${H.deals[2].price}.` },
  { id: 'mocktails', group: 'Bar & drinks', q: 'Do you have non-alcoholic drinks?',
    a: `Yes — mocktails like the ${site.mocktails.join(', ').replace(/, ([^,]*)$/, ' and $1')}, plus mango lassi, chaas, masala tea and sodas.` },
];

export const faqById = (...ids: string[]) =>
  ids.map((id) => {
    const f = faqs.find((x) => x.id === id);
    if (!f) throw new Error(`Unknown FAQ id ${id}`);
    return f;
  });

export const faqGroups = () => {
  const groups = new Map<string, FaqItem[]>();
  for (const f of faqs) groups.set(f.group, [...(groups.get(f.group) ?? []), f]);
  return [...groups.entries()];
};
