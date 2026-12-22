// What the blog page needs beyond the posts themselves: topics, pictures and
// the "Most Read" list. A new post needs a line in BLOG or the build fails.
import type { Post } from './posts';
import shopFront from '../imports/gallery/yelp-47b.webp';
import crashedFront from '../imports/gallery/yelp-23r.webp';
import sportsCar from '../imports/gallery/yelp-36r.webp';
import cabin from '../imports/o__19_.jpg';
import openQuarter from '../imports/gallery/yelp-32r.webp';
import wheelSide from '../imports/gallery/yelp-11b.webp';
import frontApart from '../imports/o__16_.jpg';
import bareFrame from '../imports/gallery/yelp-19b.webp';
import quarterPanel from '../imports/gallery/yelp-33r.webp';
import rearBumper from '../imports/gallery/yelp-22b.webp';

/** Topics in sidebar order. */
export const TOPICS = ['Accidents', 'Insurance Claims', 'Break-Ins and Road Damage', 'Repairs and Estimates'] as const;
export type Topic = (typeof TOPICS)[number];

// Pictures are the shop's own photos. They show our work in general, not the
// event a post is about, so they carry no caption.
const BLOG: Record<string, { topic: Topic; photo: string }> = {
  'insurance-choose-body-shop-california': { topic: 'Insurance Claims', photo: shopFront },
  'after-car-accident-san-francisco': { topic: 'Accidents', photo: crashedFront },
  'insurance-claim-or-pay-out-of-pocket': { topic: 'Insurance Claims', photo: sportsCar },
  'car-break-in-san-francisco': { topic: 'Break-Ins and Road Damage', photo: cabin },
  'muni-city-vehicle-hit-your-car-san-francisco': { topic: 'Accidents', photo: openQuarter },
  'pothole-damage-claim-san-francisco': { topic: 'Break-Ins and Road Damage', photo: wheelSide },
  'how-to-read-body-shop-estimate': { topic: 'Repairs and Estimates', photo: frontApart },
  'frame-straightening-cost': { topic: 'Repairs and Estimates', photo: bareFrame },
  'scraped-car-on-wall-how-to-report': { topic: 'Accidents', photo: quarterPanel },
  'hit-and-run-san-francisco': { topic: 'Accidents', photo: rearBumper },
};

export function blogInfo(post: Post) {
  const info = BLOG[post.slug];
  if (!info) throw new Error(`Add ${post.slug} to BLOG in src/app/blog.ts`);
  return info;
}

// Ranked by Google clicks, then impressions, from Search Console for the three
// months to December 21, 2026. The site has no page-view analytics, so refresh
// this by hand now and then.
export const MOST_READ = [
  'after-car-accident-san-francisco',
  'muni-city-vehicle-hit-your-car-san-francisco',
  'car-break-in-san-francisco',
  'how-to-read-body-shop-estimate',
  'insurance-claim-or-pay-out-of-pocket',
];

export function readMinutes(post: Post) {
  const text = [post.lead, ...post.sections.flatMap((s) => [s.heading, ...(s.body ?? []), ...(s.list ?? []), ...(s.steps ?? []).flat(), ...(s.after ?? [])])];
  return Math.max(1, Math.round(text.join(' ').split(/\s+/).length / 225));
}
