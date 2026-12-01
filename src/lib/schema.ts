import { site, SITE_URL, sameAsLinks, ALL_DAYS } from '@/data/site';
import { orderUrl } from '@/lib/order';
import type { MenuSection } from '@/data/menu';

/** JSON-LD builders. Everything is generated from src/data/site.ts. */

const RESTAURANT_ID = `${SITE_URL}/#restaurant`;
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const abs = (path: string) => new URL(path, SITE_URL).toString();

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: site.address.streetFull,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

const areaServed = site.areaServed.map((name) =>
  name.includes('County')
    ? { '@type': 'AdministrativeArea', name: `${name}, TN` }
    : { '@type': 'City', name: `${name}, TN` },
);

export function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    alternateName: site.shortName,
    url: `${SITE_URL}/`,
    logo: abs(site.logo),
    telephone: site.phone.e164,
    email: site.email,
    address: postalAddress,
    sameAs: sameAsLinks(),
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: site.name,
    alternateName: site.shortName,
    inLanguage: 'en-US',
    publisher: { '@id': ORG_ID },
  };
}

export function restaurant() {
  // Group days that share the same opens/closes into one spec each
  const hours = site.hours.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days.length === 7 ? ALL_DAYS : h.days,
    opens: h.opens,
    closes: h.closes,
  }));

  const r: Record<string, unknown> = {
    '@type': 'Restaurant',
    '@id': RESTAURANT_ID,
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: `${SITE_URL}/`,
    telephone: site.phone.e164,
    email: site.email,
    image: [abs(site.defaultOgImage)],
    logo: abs(site.logo),
    address: postalAddress,
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`,
    openingHoursSpecification: hours,
    servesCuisine: site.cuisines,
    priceRange: site.priceRange,
    hasMenu: abs('/menu/'),
    areaServed,
    parentOrganization: { '@id': ORG_ID },
    potentialAction: {
      '@type': 'OrderAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: orderUrl('schema'),
        actionPlatform: [
          'http://schema.org/DesktopWebPlatform',
          'http://schema.org/MobileWebPlatform',
        ],
      },
      deliveryMethod: [
        'http://purl.org/goodrelations/v1#DeliveryModePickUp',
        'http://purl.org/goodrelations/v1#DeliveryModeOwnFleet',
      ],
    },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Bar', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Catering', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Takeout', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Delivery', value: true },
    ],
  };
  if (site.acceptsReservations !== null) r.acceptsReservations = site.acceptsReservations;
  const same = sameAsLinks();
  if (same.length) r.sameAs = same;
  return r;
}

export const restaurantRef = () => ({ '@id': RESTAURANT_ID });

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export interface Faq { q: string; a: string }

export function faqPage(faqs: Faq[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function cateringService() {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/indian-catering-murfreesboro/#service`,
    name: 'Indian Catering in Murfreesboro, TN',
    serviceType: 'Indian food catering',
    description:
      'Indian catering from Clayoven – Cuisine of India for office lunches, family gatherings, parties and celebrations in Murfreesboro and Rutherford County, with pickup or delivery.',
    provider: restaurantRef(),
    areaServed,
    url: `${SITE_URL}/indian-catering-murfreesboro/`,
  };
}

export function blogPosting(p: {
  title: string; description: string; path: string; image: string;
  datePublished: string; dateModified: string;
}) {
  const author =
    site.blogAuthor.type === 'Person'
      ? { '@type': 'Person', name: site.blogAuthor.name }
      : { '@type': 'Organization', name: site.blogAuthor.name, '@id': ORG_ID };
  return {
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    mainEntityOfPage: abs(p.path),
    image: [abs(p.image)],
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    author,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}

export function webPage(p: { title: string; description: string; path: string }) {
  return {
    '@type': 'WebPage',
    '@id': `${abs(p.path)}#webpage`,
    url: abs(p.path),
    name: p.title,
    description: p.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

/** Menu → MenuSection → MenuItem, linked to the Restaurant (used on /menu/) */
export function menuSchema(sections: MenuSection[], photoUrl: Record<string, string> = {}) {
  return {
    '@type': 'Menu',
    '@id': `${SITE_URL}/menu/#menu`,
    name: `${site.name} menu`,
    url: abs('/menu/'),
    inLanguage: 'en-US',
    mainEntityOfPage: abs('/menu/'),
    provider: { '@id': RESTAURANT_ID },
    hasMenuSection: sections.map((s) => ({
      '@type': 'MenuSection',
      name: s.title,
      ...(s.intro ? { description: s.intro } : {}),
      hasMenuItem: s.items.map((i) => {
        const diet = i.diet ?? s.diet;
        return {
          '@type': 'MenuItem',
          name: i.name,
          ...(i.desc ? { description: i.desc } : {}),
          ...(i.photo && photoUrl[i.photo] ? { image: abs(photoUrl[i.photo]) } : {}),
          ...(diet === 'veg' ? { suitableForDiet: 'https://schema.org/VegetarianDiet' } : {}),
          offers: { '@type': 'Offer', price: i.price.replace('+', ''), priceCurrency: 'USD' },
        };
      }),
    })),
  };
}
