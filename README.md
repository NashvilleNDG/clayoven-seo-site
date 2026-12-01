# clayovenmurfreesboro.com

The marketing and SEO site for **Clayoven – Cuisine of India**, 710 Memorial Blvd, Suite 220, Murfreesboro, TN 37129.

It's built with Astro 7 (static output) and Tailwind CSS 4, and deploys on Vercel. Ordering stays on the old site, **https://clay-oven.com/menu** (Owner.com). Every Order and Menu button links there with UTM tags.

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run qa         # post-build checks: titles, H1s, canonicals, links, UTMs, JSON-LD, NAP
npm run preview
npm run og         # regenerate favicons + 1200×630 OG images (after adding pages/changing titles)
```

## Where things live

| What | File |
|---|---|
| **All business facts** (NAP, hours, links, delivery terms, happy hour, TODOs) | `src/data/site.ts` |
| Menu highlights (names and prices from clay-oven.com/menu) | `src/data/dishes.ts` |
| Every FAQ (`/faq/` shows all of them; each page picks 5–6) | `src/data/faqs.ts` |
| Image slots (filename, alt, shot brief) | `src/data/images.ts` |
| JSON-LD builders (Organization, WebSite, Restaurant, Service, FAQPage, BreadcrumbList, BlogPosting) | `src/lib/schema.ts` |
| Order URL + UTM helper | `src/lib/order.ts` |
| `llms.txt` / `llms-full.txt` (generated from the data files) | `src/lib/llms.ts` |
| Blog posts (Markdown) | `src/content/blog/` |
| Headers, redirects, CSP, caching | `vercel.json` |

**Adding photos:** save a file in `src/assets/images/` with the exact filename from [docs/IMAGE-SHOT-LIST.md](docs/IMAGE-SHOT-LIST.md). Astro builds AVIF and WebP versions automatically.

**Open items:** [docs/TODO.md](docs/TODO.md).

## Order tracking

`orderUrl(placement)` appends:

`?utm_source=clayovenmurfreesboro&utm_medium=website&utm_campaign=order_now&utm_content=<placement>`

Menu links use `utm_campaign=view_menu`. When `PUBLIC_GA4_ID` is set, every link with a `data-order` attribute also fires a GA4 `order_click` event with its `placement`. gtag.js loads on the visitor's first interaction, or 3.5 s after page load, so it stays off the critical rendering path.

## Launch checklist

### 1. Import into Vercel
1. Go to vercel.com → **Add New → Project → Import** `NashvilleNDG/clayoven-seo-site`.
2. Vercel detects the Astro framework automatically. Leave build command `npm run build` and output directory `dist`.
3. Under **Environment Variables**, add the keys from `.env.example` that you have values for.
4. Click **Deploy**, then check the `*.vercel.app` preview.

### 2. Add the domain and DNS
1. Project → **Settings → Domains** → add `clayovenmurfreesboro.com`, then add `www.clayovenmurfreesboro.com` and choose **Redirect to clayovenmurfreesboro.com (308)**. `vercel.json` also 301s `www` to the apex.
2. At your DNS provider:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |

   Vercel may show a project-specific value instead (for example `xxxx.vercel-dns-017.com`). If it does, use the value Vercel shows. Remove any other A or AAAA records on `@`.
3. Wait until both domains show **Valid Configuration**. Vercel issues the SSL certificate automatically.

### 3. Google Search Console
1. Go to search.google.com/search-console → **Add property**.
   - **Domain property (recommended):** enter `clayovenmurfreesboro.com` and add the TXT record Google gives you at your DNS provider.
   - **URL-prefix alternative:** choose the *HTML tag* method, put the token in `PUBLIC_GSC_VERIFICATION` in Vercel, redeploy, then click Verify.
2. Go to **Sitemaps** → submit `https://clayovenmurfreesboro.com/sitemap-index.xml`.
3. Use **URL Inspection** → **Request indexing** for `/`, `/biryani-murfreesboro/` and `/indian-catering-murfreesboro/`.
4. Run each page type through the Rich Results Test (search.google.com/test/rich-results).
