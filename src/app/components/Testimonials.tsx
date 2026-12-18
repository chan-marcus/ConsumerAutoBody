import { Star, Quote, ArrowRight } from 'lucide-react';
import { BUSINESS } from '../site';
import { RATINGS, REVIEWS, reviewUrl } from '../reviews';
import { T } from '../typeset';

function Stars({ size = 'w-5 h-5' }: { size?: string }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`${size} text-yellow-500 fill-yellow-500`} />
      ))}
    </div>
  );
}

export function Testimonials({ standalone = false }: { standalone?: boolean }) {
  const reviews = standalone ? REVIEWS : REVIEWS.slice(0, 4);

  return (
    <section className="py-16 bg-neutral-100 relative overflow-hidden" id="testimonials" style={{ backgroundImage: 'linear-gradient(45deg, rgba(0, 0, 0, 0.015) 25%, transparent 25%, transparent 75%, rgba(0, 0, 0, 0.015) 75%, rgba(0, 0, 0, 0.015)), linear-gradient(45deg, rgba(0, 0, 0, 0.015) 25%, transparent 25%, transparent 75%, rgba(0, 0, 0, 0.015) 75%, rgba(0, 0, 0, 0.015))', backgroundSize: '60px 60px', backgroundPosition: '0 0, 30px 30px' }}>
      <div className="container mx-auto px-4 relative z-10">
        {!standalone && (
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">What Our Customers Say</h2>
        )}

        {/* Ratings as shown on each profile */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10">
          {RATINGS.map((r) => (
            <a
              key={r.platform}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 bg-white rounded-lg shadow-md px-6 py-4 hover:shadow-lg transition-shadow"
            >
              <div>
                <p className="font-bold text-neutral-900">{r.platform}</p>
                <p className="text-sm text-neutral-500 whitespace-nowrap">{r.count} reviews</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-neutral-900">{r.rating}</span>
                <Star className="w-7 h-7 text-yellow-500 fill-yellow-500" aria-label="stars" />
              </div>
            </a>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {reviews.map((r) => (
            <figure key={r.name} className="bg-white p-6 sm:p-8 rounded-lg shadow-lg relative flex flex-col min-w-0">
              <Quote className="w-10 h-10 text-cyan-200 absolute top-4 right-4" aria-hidden="true" />
              <div className="mb-4" role="img" aria-label="5 out of 5 stars">
                <Stars />
              </div>
              <blockquote className="text-xl text-neutral-800 leading-relaxed mb-6">
                <p><T>{`“${r.quote}”`}</T></p>
              </blockquote>
              <figcaption className="mt-auto border-t pt-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                <div>
                  <p className="font-bold text-neutral-900">{r.name}</p>
                  <p className="text-sm text-neutral-500 whitespace-nowrap">{r.job}</p>
                </div>
                <a
                  href={reviewUrl(r.platform)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cyan-700 hover:text-cyan-800 font-semibold sm:text-right whitespace-nowrap"
                >
                  {r.platform}, {r.when}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {!standalone && (
            <a
              href="/reviews/"
              className="inline-flex items-center gap-2 bg-white border border-neutral-300 hover:border-cyan-500 hover:text-cyan-700 transition-colors px-6 py-3 rounded-lg font-semibold shadow-sm whitespace-nowrap"
            >
              More reviews
              <ArrowRight className="w-5 h-5" />
            </a>
          )}
          {standalone && (
            <a
              href={reviewUrl('Yelp')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-neutral-300 hover:border-cyan-500 hover:text-cyan-700 transition-colors px-6 py-3 rounded-lg font-semibold shadow-sm whitespace-nowrap"
            >
              Read all reviews on Yelp
            </a>
          )}
          <a
            href={BUSINESS.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white border border-neutral-300 hover:border-cyan-500 hover:text-cyan-700 transition-colors px-6 py-3 rounded-lg font-semibold shadow-sm whitespace-nowrap"
          >
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            Review us on Google
          </a>
        </div>
      </div>
    </section>
  );
}
