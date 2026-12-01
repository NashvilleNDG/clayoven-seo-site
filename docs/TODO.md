# Launch TODOs

Every open item is listed here. Fill these in `src/data/site.ts` unless another file is named. Until a value is filled, the site **hides** it, so no broken links or made-up values go live.

## Must confirm before launch

| # | Item | Where | Notes |
|---|---|---|---|
| 1 | **Phone number** | `site.phone` | The brief says (615) 962-7161, but clay-oven.com lists **(775) 305-6890**, probably an Owner.com tracking number. Use the number on the Google Business Profile. NAP must match exactly. |
| 2 | **Hours** | `site.hours` | Confirmed by the user 2026-12-02: daily 11:00 AM–2:30 PM and 4:30–9:30 PM (clay-oven.com showed 2:45 / 4:20). Make sure GBP matches. |
| 3 | **Lunch-special days** | `site.lunchSpecial.days` | clay-oven.com says "Mon, Wed–Sun" (no Tuesday). Confirm. |
| 4 | **Happy hour** | `site.happyHour` | 5–7 PM, $7 apps, $6 wine, $5 beer came from the brief and isn't on the old site. Confirm the prices, and add which days (`days`). |
| 5 | **Mocktails** | `site.mocktails` + `/bar-happy-hour/` | Mojito, Mango Mule, Rosewater Lemonade and Shirley Temple aren't on the online menu. Confirm them and their short descriptions. |
| 6 | **Buffet days, hours and price** | `site.buffet.schedule` / `.price` | No buffet is listed on clay-oven.com. Until this is filled, pages say "call to confirm the buffet schedule". |
| 7 | **Geo coordinates** | `site.geo` | 35.8527889, -86.3949667, taken from clay-oven.com schema. Check them against the GBP pin. |

## Links and profiles

| # | Item | Where |
|---|---|---|
| 8 | Google Business Profile URL | `site.social.googleBusinessProfile` (turns on the "Read Google reviews" button and adds it to `sameAs`) |
| 9 | Google "write a review" link | `site.social.googleReviewUrl` |
| 10 | Yelp URL | `site.social.yelp` |
| 11 | Uber Eats store URL | `site.ordering.uberEats` |
| 12 | DoorDash store URL | `site.ordering.doorDash` |
| 13 | Facebook: is `profile.php?id=61582056998251` the right page? A vanity URL is better if one exists. | `site.social.facebook` |

## Business details

| # | Item | Where |
|---|---|---|
| 14 | Private-event capacity (seated / standing) | `site.events.capacity` |
| 15 | Reservations: yes or no? | `site.acceptsReservations` |
| 16 | Parking details | `site.parking` (shown on `/contact/`) |
| 17 | Catering packages, tray sizes and per-person pricing | `/indian-catering-murfreesboro/` "Trays & menus" table |
| 18 | Owner or chef name, bio and photo for About (E-E-A-T) | `/about/` (marked with an HTML comment) |
| 19 | Blog author: a real person instead of "The Clayoven Kitchen" | `site.blogAuthor` |
| 20 | Privacy policy review and effective date | `/privacy/` |
| 21 | Halal? Only add this if it's certified. The site currently says nothing about it. | n/a |

## Integrations (env vars, set in Vercel)

| # | Variable | Purpose |
|---|---|---|
| 22 | `PUBLIC_FORM_ENDPOINT` | Catering and event form endpoint (Web3Forms `https://api.web3forms.com/submit` or a Formspree URL). Until it's set, the form shows a "please call us" message. |
| 23 | `PUBLIC_FORM_ACCESS_KEY` | Web3Forms access key (leave blank for Formspree) |
| 24 | `PUBLIC_GA4_ID` | GA4 measurement ID; turns on analytics and the `order_click` event |
| 25 | `PUBLIC_GSC_VERIFICATION` | Search Console HTML-tag token |

## Photos

| # | Item |
|---|---|
| 26 | Dish photos are real (from the owner's Drive). **7 slots are still Unsplash stock**: lunch thali, buffet, catering, bar, dining room, private events and takeout. The storefront slot is empty. Details: [STOCK-PHOTOS.md](STOCK-PHOTOS.md). Shot list: [IMAGE-SHOT-LIST.md](IMAGE-SHOT-LIST.md) |
| 27 | **Menu prices** on `/menu/` are copied from clay-oven.com/menu (2026-12-02). When prices or dishes change there, update `src/data/menu.ts` too. Photos for Butter Chicken, Tandoori Chicken, Saag Paneer, Garlic Naan, Gulab Jamun and Mango Lassi would fill the remaining gaps. |
