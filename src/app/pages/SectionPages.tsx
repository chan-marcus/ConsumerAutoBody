// Standalone pages for the home page's sections, linked from the main menu.
import type { ReactNode } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PageHero, PageCta } from '../components/PageHero';
import { About } from '../components/About';
import { Gallery } from '../components/Gallery';
import { Services } from '../components/Services';
import { Certifications } from '../components/Certifications';
import { Testimonials } from '../components/Testimonials';
import { RATINGS } from '../reviews';

const [yelp, google] = RATINGS;

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export function AboutPage() {
  return (
    <Shell>
      <PageHero
        crumb="About"
        title="About Consumer Auto Body"
        intro="Upfront, no-hassle estimates and careful repairs from our shop on Valencia Street, open since 2002 and run by owner Rob S."
      />
      <About standalone />
      <Certifications />
      <PageCta />
    </Shell>
  );
}

export function GalleryPage() {
  return (
    <Shell>
      <PageHero
        crumb="Gallery"
        title="Our Work"
        intro="Photos of collision repairs, paint work and restorations finished in our Mission District shop. Tap any photo to see it full size."
      />
      <Gallery standalone />
      <PageCta />
    </Shell>
  );
}

export function ServicesPage() {
  return (
    <Shell>
      <PageHero
        crumb="Services"
        title="Auto Body Services"
        intro="San Francisco's Mission District auto body shop with over 50 years of combined experience. No job is too big or too small, from collision repair and paint to detailing and everything in between."
      />
      <Services standalone />
      <Certifications />
      <PageCta />
    </Shell>
  );
}

export function ReviewsPage() {
  return (
    <Shell>
      <PageHero
        crumb="Reviews"
        title="Customer Reviews"
        intro={`Consumer Auto Body is rated ${yelp.rating} stars on Yelp and ${google.rating} stars on Google. Here is what recent customers said about their repairs.`}
      />
      <Testimonials standalone />
      <PageCta />
    </Shell>
  );
}
