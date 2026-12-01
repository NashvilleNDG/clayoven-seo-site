# Photos: real vs. stock

## Real Clayoven photos
All dish photos are now **real Clayoven photos** from the owner's Google Drive folder (shared 2026-12-02). They live in `src/assets/menu/` as `<dish>-clayoven-murfreesboro.jpg`, resized to 1600px wide. They're used on `/menu/`, in the dish cards, on the homepage and in the page heroes. `hero-tandoori-mix-grill-clayoven-murfreesboro.jpg` is the homepage hero: the mix-grill photo on a widened, feathered marble background so the headline has room on the left.

Some Drive photos aren't used because the dish isn't on the current online menu: Cut Mirchi, Sev Puri, Hara Bhara Kabab, Puri, Bhatura, Cheese Angoori, Coconut Curry, the Monagadi dishes, Mushroom Makhani, Methi Malai Muttar, Lamb Chops, Lamb Boti Kebab, Karai Kudi, Sambar Soup, Coffee, Sparkling Water and DSC08324 (an unnamed mango drink). Veg Pakora isn't used either, because the menu lists *Onion* Pakora. If any of these dishes are added to the menu, copy the photo in and set `photo` in `src/data/menu.ts`.

Menu items still without a photo show as text rows with prices, so nothing looks broken. Among them: Butter Chicken, Tandoori Chicken, Saag Paneer, Garlic & Butter Naan, Gulab Jamun, Mango Lassi, Vijayawada Biryani, Dal Makhani and Veg Samosa.

## Still stock (free Unsplash photos, Unsplash License)
These slots have no matching real photo yet: the lunch thali, buffet, catering, bar, dining room, private events and takeout. They are stand-ins, **not photos of Clayoven**. Replace them by overwriting the file in `src/assets/images/` with the same name, then update its `alt` in `src/data/images.ts`.

| File | Unsplash photo |
|---|---|
| `indian-lunch-buffet-murfreesboro-clayoven.jpg` | https://images.unsplash.com/photo-1742281257687-092746ad6021 |
| `lunch-thali-combo-clayoven-murfreesboro.jpg` | https://images.unsplash.com/photo-1680993032090-1ef7ea9b51e5 |
| `indian-catering-trays-murfreesboro-clayoven.jpg` | https://images.unsplash.com/photo-1742281257707-0c7f7e5ca9c6 |
| `clayoven-bar-cocktails-murfreesboro.jpg` | https://images.unsplash.com/photo-1596463989140-3b600dab72e5 |
| `clayoven-dining-room-interior-murfreesboro.jpg` | https://images.unsplash.com/photo-1667388969250-1c7220bf3f37 |
| `private-event-space-indian-restaurant-murfreesboro.jpg` | https://images.unsplash.com/photo-1562050344-f7ad946cee35 |
| `indian-food-delivery-takeout-murfreesboro.jpg` | https://images.unsplash.com/photo-1681374241388-6d2150c14473 |

The storefront slot (`clayoven-storefront-710-memorial-blvd-murfreesboro`) is left empty on purpose: a stock storefront would misrepresent the restaurant.
