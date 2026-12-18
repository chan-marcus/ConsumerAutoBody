// Customer reviews shown on the home page and /reviews/.
//
// Quotes are short excerpts copied word for word from each review, with the
// reviewer's name as it appears on Yelp or Google (last name shortened to an
// initial). Each card links to the full review on the platform, since the
// words belong to the reviewer. To refresh: sort each profile by newest,
// pick 5-star reviews with written text and keep each quote under about
// 15 words. The site doesn't show overall rating numbers or review counts.
import { BUSINESS } from './site';

export type Platform = 'Yelp' | 'Google';

export type Review = {
  name: string;
  /** Star rating on the platform. Only 5-star reviews are shown. */
  stars: 1 | 2 | 3 | 4 | 5;
  platform: Platform;
  /** Shown under the name: month and year for Yelp, year for Google (Google only shows "x months ago"). */
  when: string;
  /** What the job was, in our words, so the quote has context. */
  job: string;
  quote: string;
};

/** Where each platform's reviews live, newest first where the platform allows. */
const PROFILE_URLS: Record<Platform, string> = {
  Yelp: `${BUSINESS.yelpUrl}?sort_by=date_desc`,
  Google: BUSINESS.googleUrl,
};

export const reviewUrl = (p: Platform) => PROFILE_URLS[p];

/** Newest first. The home page shows the first four. */
const ALL_REVIEWS: Review[] = [
  {
    name: 'Nabil C.',
    stars: 5,
    platform: 'Yelp',
    when: 'October 2026',
    job: 'Tesla fender bender',
    quote: '…the only shop that mentioned needing an alignment due to the collision.',
  },
  {
    name: 'Karim S.',
    stars: 5,
    platform: 'Google',
    when: '2026',
    job: 'Bumper hit while parked',
    quote: 'Car looks great. I feel much better now.',
  },
  {
    name: 'Peggy C.',
    stars: 5,
    platform: 'Yelp',
    when: 'August 2026',
    job: 'Bumper repair',
    quote: 'He identified the problem quickly and made the necessary repair to my bumper.',
  },
  {
    name: 'Kelly C.',
    stars: 5,
    platform: 'Yelp',
    when: 'August 2026',
    job: 'Parking lot accident, insurance claim',
    quote: 'Rob was the first person that responded, almost immediately!',
  },
  {
    name: 'Marta F.',
    stars: 5,
    platform: 'Yelp',
    when: 'April 2026',
    job: 'Body damage repair',
    quote: 'Honesty and integrity like that are rare. The quality of work was excellent.',
  },
  {
    name: 'Chris R.',
    stars: 5,
    platform: 'Yelp',
    when: 'March 2026',
    job: 'Honda Fit bumper',
    quote: 'Rob was great: communication, drop off and pick up were easy.',
  },
  {
    name: 'Jack T.',
    stars: 5,
    platform: 'Yelp',
    when: 'September 2025',
    job: 'Matte paint scratch repair',
    quote: 'The color looks great and blends perfectly with the rest of the vehicle.',
  },
  {
    name: 'Brooke V.',
    stars: 5,
    platform: 'Google',
    when: '2025',
    job: 'Break-in damage',
    quote: 'They had me come in the same day.',
  },
];

/** Only 5-star reviews are ever shown on the site. */
export const REVIEWS = ALL_REVIEWS.filter((r) => r.stars === 5);
