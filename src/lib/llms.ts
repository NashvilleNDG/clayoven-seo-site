import { site, SITE_URL, fullAddress, formatTime, sameAsLinks } from '@/data/site';
import { dishes, CATEGORY_ORDER, spiceLabel } from '@/data/dishes';
import { faqs } from '@/data/faqs';

const strip = (html: string) => html.replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, '$2').replace(/<[^>]+>/g, '');

export const pages = [
  ['Home', '/', 'Overview, signature dishes, hours, location'],
  ['Online menu & ordering', site.ordering.url, 'Full live menu with prices; pickup & delivery (external)'],
  ['Indian buffet & lunch', '/indian-buffet-murfreesboro/', `Buffet and ${site.lunchSpecial.price} lunch combo`],
  ['Biryani', '/biryani-murfreesboro/', 'Hyderabadi dum, Vijayawada and 8 more biryanis'],
  ['Tandoori & naan', '/tandoori-murfreesboro/', 'Clay-oven dishes and breads'],
  ['Indo-Chinese', '/indo-chinese-murfreesboro/', 'Chilli paneer, Hakka noodles, Manchurian'],
  ['Vegetarian & vegan', '/vegetarian-indian-food-murfreesboro/', 'Vegetarian and vegan-friendly dishes'],
  ['Catering', '/indian-catering-murfreesboro/', 'Weddings, offices, parties; inquiry form'],
  ['Bar & happy hour', '/bar-happy-hour/', 'Happy hour, mocktails, bar bites'],
  ['Private events', '/private-events/', 'Host a private event'],
  ['Delivery & takeout', '/indian-food-delivery-murfreesboro/', 'Direct delivery terms vs apps'],
  ['Near MTSU', '/indian-restaurant-near-mtsu/', 'Directions and student picks'],
  ['Near Smyrna', '/indian-restaurant-smyrna-tn/', 'Directions from Smyrna'],
  ['Near La Vergne', '/indian-restaurant-la-vergne-tn/', 'Directions from La Vergne'],
  ['About', '/about/', 'What makes Clayoven different'],
  ['Contact', '/contact/', 'Address, hours, map, directions'],
  ['FAQ', '/faq/', `${faqs.length} questions answered`],
  ['Blog', '/blog/', 'Guides to Indian food'],
] as const;

const abs = (p: string) => (p.startsWith('http') ? p : `${SITE_URL}${p}`);

export function summary(): string {
  const hours = site.hours.map((h) => `${h.label} ${formatTime(h.opens)}–${formatTime(h.closes)}`).join('; ');
  return `# ${site.name}

> ${site.description}

## Key facts
- Name: ${site.name} (also "${site.shortName}")
- Address: ${fullAddress}
- Phone: ${site.phone.display}
- Email: ${site.email}
- Website: ${SITE_URL}/
- Online ordering & full menu: ${site.ordering.url}
- Hours (every day): ${hours}
- Cuisine: ${site.cuisines.join(', ')}; vegetarian and vegan-friendly options
- Price range: ${site.priceRange} (most mains $14–$17; lunch combo ${site.lunchSpecial.price})
- Services: ${site.services.join(', ')}
- Direct delivery: ${site.ordering.deliveryFee} fee, ${site.ordering.deliveryMinimum} minimum; also on Uber Eats and DoorDash
- Lunch combo: ${site.lunchSpecial.price}, ${site.lunchSpecial.days}, ${site.lunchSpecial.time}
- Happy hour: ${site.happyHour.time} — ${site.happyHour.deals.map((d) => `${d.item.toLowerCase()} ${d.price}`).join(', ')}
- Areas served: ${site.areaServed.join(', ')}
- Location notes: on Memorial Blvd just north of downtown Murfreesboro's Public Square; about 2 miles from MTSU
${sameAsLinks().length ? `- Profiles: ${sameAsLinks().join(', ')}\n` : ''}
## Important pages
${pages.map(([t, p, d]) => `- [${t}](${abs(p)}): ${d}`).join('\n')}

## More detail
- [llms-full.txt](${SITE_URL}/llms-full.txt): menu highlights with prices and the full FAQ
`;
}

export function full(): string {
  const menu = CATEGORY_ORDER.map((c) => {
    const ds = dishes.filter((d) => d.category === c);
    if (!ds.length) return '';
    return `### ${c}\n${ds.map((d) => `- **${d.name}**${d.price ? ` (${d.price})` : ''} — ${d.description} [${d.veg ? 'vegetarian' : 'non-veg'}${d.veganFriendly ? ', vegan-friendly' : ''}; ${spiceLabel[d.spice].toLowerCase()}]`).join('\n')}`;
  }).filter(Boolean).join('\n\n');
  return `${summary()}
## Menu highlights
Prices from the online menu at ${site.ordering.url}. Heat levels are typical for each style.

${menu}

## Frequently asked questions
${faqs.map((f) => `### ${f.q}\n${strip(f.a)}`).join('\n\n')}
`;
}
