import { site } from '@/data/site';

/**
 * Build the external ordering URL with UTM tags so orders that start on the new site can be
 * attributed in Owner.com / GA. `placement` describes where the button lives:
 * header, hero, mobile_bar, footer, page-<slug>, etc.
 */
export function orderUrl(placement: string, campaign = 'order_now'): string {
  const u = new URL(site.ordering.url);
  u.searchParams.set('utm_source', 'clayovenmurfreesboro');
  u.searchParams.set('utm_medium', 'website');
  u.searchParams.set('utm_campaign', campaign);
  u.searchParams.set('utm_content', placement);
  return u.toString();
}

/** Same destination, tagged as a menu view rather than an order CTA */
export const menuUrl = (placement: string) => orderUrl(placement, 'view_menu');
