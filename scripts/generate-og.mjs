// Generates favicons/app icons and branded 1200x630 Open Graph images for every page.
// Run: npm run og   (re-run after adding pages or changing titles)
import sharp from 'sharp';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const root = new URL('../public/', import.meta.url);
mkdirSync(new URL('og/', root), { recursive: true });
mkdirSync(new URL('icons/', root), { recursive: true });

const fav = readFileSync(new URL('favicon.svg', root));
for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  await sharp(fav, { density: 600 }).resize(size, size).png().toFile(new URL(`icons/${name}`, root).pathname);
}
// maskable icon with safe-zone padding
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#1C1917' } })
  .composite([{ input: await sharp(fav, { density: 600 }).resize(360, 360).png().toBuffer(), gravity: 'center' }])
  .png().toFile(new URL('icons/icon-maskable-512.png', root).pathname);
// favicon.ico (32x32 PNG-in-ICO)
const png32 = await sharp(fav, { density: 300 }).resize(32, 32).png().toBuffer();
const ico = Buffer.alloc(6 + 16);
ico.writeUInt16LE(0, 0); ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4);
ico.writeUInt8(32, 6); ico.writeUInt8(32, 7); ico.writeUInt8(0, 8); ico.writeUInt8(0, 9);
ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12); ico.writeUInt32LE(png32.length, 14); ico.writeUInt32LE(22, 18);
writeFileSync(new URL('favicon.ico', root), Buffer.concat([ico, png32]));

const pages = {
  menu: ['Clayoven Menu', 'Prices & photos · Murfreesboro, TN'],
  default: ['Indian Restaurant, Bar & Catering', 'Murfreesboro, TN'],
  home: ['Indian Restaurant in Murfreesboro, TN', 'Tandoori · Biryani · Indo-Chinese'],
  'indian-buffet-murfreesboro': ['Indian Buffet & Lunch Specials', '$11.99 lunch combo · Murfreesboro'],
  'biryani-murfreesboro': ['Biryani in Murfreesboro', 'Hyderabadi dum · Vijayawada'],
  'tandoori-murfreesboro': ['Tandoori Chicken & Naan', 'From our clay oven'],
  'indo-chinese-murfreesboro': ['Indo-Chinese in Murfreesboro', 'Chilli paneer · Hakka noodles'],
  'vegetarian-indian-food-murfreesboro': ['Vegetarian & Vegan Indian Food', 'Paneer · Dal · Chana · Veg biryani'],
  'indian-catering-murfreesboro': ['Indian Catering in Murfreesboro', 'Weddings · Offices · Parties'],
  'bar-happy-hour': ['Bar & Happy Hour', '5–7 PM · Memorial Blvd'],
  'private-events': ['Private Events & Parties', 'Murfreesboro, TN'],
  'indian-food-delivery-murfreesboro': ['Indian Food Delivery & Takeout', '$4 delivery · $25 minimum'],
  'indian-restaurant-smyrna-tn': ['Indian Food Near Smyrna, TN', '20–25 minutes via I-24'],
  'indian-restaurant-near-mtsu': ['Indian Food Near MTSU', 'About 2 miles from campus'],
  'indian-restaurant-la-vergne-tn': ['Indian Food Near La Vergne, TN', '25–30 minutes via I-24'],
  about: ['About Clayoven', 'Cuisine of India · Murfreesboro'],
  contact: ['Contact & Directions', '710 Memorial Blvd, Suite 220'],
  faq: ['Clayoven FAQ', 'Hours · Menu · Delivery · Catering'],
  blog: ['The Clayoven Blog', 'Guides to Indian food'],
  privacy: ['Privacy Policy', 'clayovenmurfreesboro.com'],
  'blog-hyderabadi-vs-vijayawada-biryani': ['Hyderabadi vs Vijayawada Biryani', 'What’s the difference?'],
  'blog-indian-food-guide-first-timers-murfreesboro': ['Indian Food for First-Timers', 'A Murfreesboro guide'],
  'blog-plan-indian-catering-wedding-office-party': ['Planning Indian Catering', 'Weddings · Offices · Parties'],
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const wrap = (text, max) => {
  const words = text.split(' '); const lines = []; let line = '';
  for (const w of words) { if ((line + ' ' + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += ' ' + w; }
  lines.push(line.trim()); return lines;
};

for (const [slug, [title, sub]] of Object.entries(pages)) {
  const lines = wrap(title, 22);
  const fs = lines.length > 2 ? 64 : 76;
  const titleSvg = lines.map((l, i) => `<text x="80" y="${250 + i * (fs + 8)}" font-family="Georgia, 'Times New Roman', serif" font-size="${fs}" font-weight="700" fill="#FBF6EE">${esc(l)}</text>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="a" cx="15%" cy="0%" r="80%"><stop offset="0" stop-color="#E3A33B" stop-opacity=".35"/><stop offset="1" stop-color="#E3A33B" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="95%" cy="100%" r="70%"><stop offset="0" stop-color="#B5532F" stop-opacity=".65"/><stop offset="1" stop-color="#B5532F" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#1C1917"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/>
  <g transform="translate(910 170) scale(4.2)" opacity=".95"><path d="M8 58V34C8 19.6 18.7 8 32 8s24 11.6 24 26v24z" fill="#B5532F"/><path d="M20 58V40c0-7.2 5.4-13 12-13s12 5.8 12 13v18z" fill="#1C1917"/><path d="M32 50c-4.6 0-7-3.2-7-6.6 0-4.4 4.2-6.4 4.2-10.4 2.8 1.8 3 4.4 2.6 6.4 1.2-.6 2.2-2 2.4-3.6 2.4 2 3.8 4.6 3.8 7.6 0 3.4-2.4 6.6-6 6.6z" fill="#E3A33B"/></g>
  <text x="80" y="120" font-family="Georgia, serif" font-size="44" font-weight="700" fill="#FBF6EE">Clayoven</text>
  <text x="80" y="152" font-family="Helvetica, Arial, sans-serif" font-size="18" letter-spacing="6" fill="#E3A33B">CUISINE OF INDIA</text>
  ${titleSvg}
  <text x="80" y="${250 + lines.length * (fs + 8) + 20}" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#F0C77D">${esc(sub)}</text>
  <rect x="80" y="520" width="1040" height="2" fill="#FBF6EE" opacity=".15"/>
  <text x="80" y="570" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#FBF6EE" opacity=".85">710 Memorial Blvd, Suite 220 · Murfreesboro, TN · (615) 962-7161</text>
</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(new URL(`og/${slug}.png`, root).pathname);
}
console.log('Generated icons +', Object.keys(pages).length, 'OG images');
