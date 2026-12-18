// Per-page <head> tags and JSON-LD, written into the prerendered HTML by
// scripts/prerender.mjs.
import { BUSINESS, SITE_URL } from './site';
import { SERVICES, servicePath } from './services';
import { POSTS, postPath } from './posts';

export type Head = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
  schema: object[];
};

const BUSINESS_ID = `${SITE_URL}/#business`;

const business = {
  '@type': 'AutoBodyShop',
  '@id': BUSINESS_ID,
  name: BUSINESS.name,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/favicon.png`,
  telephone: BUSINESS.phoneSchema,
  priceRange: '$$',
  foundingDate: '2002',
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.region,
    postalCode: BUSINESS.zip,
    addressCountry: 'US',
  },
  geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.lat, longitude: BUSINESS.lng },
  hasMap: BUSINESS.googleUrl,
  areaServed: { '@type': 'City', name: 'San Francisco' },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:30',
    },
  ],
  sameAs: [BUSINESS.yelpUrl, BUSINESS.googleUrl],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Auto body services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.h1.replace(/ in San Francisco$/, ''), url: SITE_URL + servicePath(s) },
    })),
  },
};

const website = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: BUSINESS.name, url: `${SITE_URL}/` };

const SIMPLE: Record<string, { title: string; description: string; crumb: string }> = {
  '/about/': {
    crumb: 'About',
    title: 'About Us | Consumer Auto Body in San Francisco',
    description:
      'Consumer Auto Body has repaired cars at 923 Valencia Street in the Mission District since 2002, with ASE and I-CAR certified technicians.',
  },
  '/services/': {
    crumb: 'Services',
    title: 'Auto Body Services in San Francisco | Consumer Auto Body',
    description:
      'Collision repair, auto painting, dent and bumper repair, frame straightening, glass, welding and detailing at our Mission District shop.',
  },
  '/gallery/': {
    crumb: 'Gallery',
    title: 'Our Work: Auto Body Repair Photos | Consumer Auto Body',
    description:
      'Photos of collision repairs, paint work and restorations finished at Consumer Auto Body on Valencia Street in San Francisco.',
  },
  '/reviews/': {
    crumb: 'Reviews',
    title: 'Customer Reviews | Consumer Auto Body in San Francisco',
    description:
      'Read what customers say about their repairs at Consumer Auto Body in the Mission District, and leave a review of your own on Google.',
  },
};

export function headFor(path: string): Head {
  if (path === '/') {
    return {
      title: 'Auto Body Shop in San Francisco | Consumer Auto Body',
      description:
        "Consumer Auto Body at 923 Valencia Street in San Francisco's Mission District: collision repair, painting, dents, frames and bumpers. Free estimates.",
      path,
      schema: [business, website],
    };
  }
  const s = SERVICES.find((x) => servicePath(x) === path);
  if (s) {
    const name = s.h1.replace(/ in San Francisco$/, '');
    return {
      title: s.title,
      description: s.description,
      path,
      schema: [
        business,
        {
          '@type': 'Service',
          name,
          serviceType: name,
          url: SITE_URL + path,
          description: s.description,
          provider: { '@id': BUSINESS_ID },
          areaServed: { '@type': 'City', name: 'San Francisco' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services/` },
            { '@type': 'ListItem', position: 3, name: s.name, item: SITE_URL + path },
          ],
        },
      ],
    };
  }
  const simple = SIMPLE[path];
  if (simple) {
    return {
      title: simple.title,
      description: simple.description,
      path,
      schema: [
        business,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: simple.crumb, item: SITE_URL + path },
          ],
        },
      ],
    };
  }
  if (path === '/contact-us/') {
    return {
      title: 'Contact Us | Consumer Auto Body in San Francisco',
      description:
        'Call (415) 285-1547, visit 923 Valencia Street in the Mission District, or request a free auto body estimate online. Open Monday to Friday, 8 AM to 5:30 PM.',
      path,
      schema: [
        business,
        { '@type': 'ContactPage', name: 'Contact Consumer Auto Body', url: SITE_URL + path, about: { '@id': BUSINESS_ID } },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: SITE_URL + path },
          ],
        },
      ],
    };
  }
  if (path === '/blog/') {
    return {
      title: 'Auto Body Tips and Advice | Consumer Auto Body',
      description:
        'Straight answers about accidents, insurance claims, break-ins and car repairs in San Francisco, from Consumer Auto Body in the Mission District.',
      path,
      schema: [
        business,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog/` },
          ],
        },
      ],
    };
  }
  const post = POSTS.find((x) => postPath(x) === path);
  if (post) {
    return {
      title: post.title,
      description: post.description,
      path,
      ogType: 'article',
      schema: [
        business,
        {
          '@type': 'BlogPosting',
          headline: post.h1,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          url: SITE_URL + path,
          mainEntityOfPage: SITE_URL + path,
          image: `${SITE_URL}/og-image.jpg`,
          author: { '@id': BUSINESS_ID },
          publisher: { '@id': BUSINESS_ID },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog/` },
            { '@type': 'ListItem', position: 3, name: post.h1, item: SITE_URL + path },
          ],
        },
      ],
    };
  }
  return {
    title: 'Page Not Found | Consumer Auto Body',
    description: 'That page doesn’t exist. Find our services, address and phone number on the Consumer Auto Body home page.',
    path,
    noindex: true,
    schema: [],
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderHead(h: Head): string {
  const url = SITE_URL + h.path;
  const tags = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${h.ogType ?? 'website'}" />`,
    `<meta property="og:site_name" content="${BUSINESS.name}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    h.noindex ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
  if (h.schema.length) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': h.schema }).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.filter(Boolean).join('\n    ');
}
