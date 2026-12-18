// Customer reviews shown on the home page and /reviews/.
//
// Quotes are short excerpts copied word for word from each review, with the
// reviewer's name as it appears on Yelp or Google (last name shortened to an
// initial). Each card links to the full review on the platform, since the
// words belong to the reviewer. To refresh: sort each profile by newest,
// pick reviews with written text, keep each quote under about 15 words, and
// update RATINGS with the totals shown on the profile.
import { BUSINESS } from './site';

export type Platform = 'Yelp' | 'Google';

export type Review = {
  name: string;
  platform: Platform;
  /** Shown under the name: month and year for Yelp, year for Google (Google only shows "x months ago"). */
  when: string;
  /** What the job was, in our words, so the quote has context. */
  job: string;
  quote: string;
};

/** Ratings as shown on each profile. Checked December 18, 2026. */
export const RATINGS: { platform: Platform; rating: string; count: number; url: string }[] = [
  { platform: 'Yelp', rating: '4.8', count: 140, url: `${BUSINESS.yelpUrl}?sort_by=date_desc` },
  { platform: 'Google', rating: '4.5', count: 29, url: BUSINESS.googleUrl },
];

export const reviewUrl = (p: Platform) => RATINGS.find((r) => r.platform === p)!.url;

/** Newest first. The home page shows the first four. */
export const REVIEWS: Review[] = [
  {
    name: 'Nabil C.',
    platform: 'Yelp',
    when: 'October 2026',
    job: 'Tesla fender bender',
    quote: '…the only shop that mentioned needing an alignment due to the collision.',
  },
  {
    name: 'Karim S.',
    platform: 'Google',
    when: '2026',
    job: 'Bumper hit while parked',
    quote: 'Car looks great. I feel much better now.',
  },
  {
    name: 'Peggy C.',
    platform: 'Yelp',
    when: 'August 2026',
    job: 'Bumper repair',
    quote: 'He identified the problem quickly and made the necessary repair to my bumper.',
  },
  {
    name: 'Kelly C.',
    platform: 'Yelp',
    when: 'August 2026',
    job: 'Parking lot accident, insurance claim',
    quote: 'Rob was the first person that responded, almost immediately!',
  },
  {
    name: 'Marta F.',
    platform: 'Yelp',
    when: 'April 2026',
    job: 'Body damage repair',
    quote: 'Honesty and integrity like that are rare. The quality of work was excellent.',
  },
  {
    name: 'Chris R.',
    platform: 'Yelp',
    when: 'March 2026',
    job: 'Honda Fit bumper',
    quote: 'Rob was great: communication, drop off and pick up were easy.',
  },
  {
    name: 'Jack T.',
    platform: 'Yelp',
    when: 'September 2025',
    job: 'Matte paint scratch repair',
    quote: 'The color looks great and blends perfectly with the rest of the vehicle.',
  },
  {
    name: 'Brooke V.',
    platform: 'Google',
    when: '2025',
    job: 'Break-in damage',
    quote: 'They had me come in the same day.',
  },
];
