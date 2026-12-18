import { Phone } from 'lucide-react';
import { BUSINESS } from '../site';
import { T } from '../typeset';

/** Dark title band for standalone pages: breadcrumb, h1 and a one-paragraph intro. */
export function PageHero({ crumb, title, intro }: { crumb: string; title: string; intro: string }) {
  return (
    <section className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-sm text-neutral-300 mb-4">
            <ol className="flex flex-wrap items-center gap-2">
              <li><a href="/" className="hover:text-cyan-300 transition-colors">Home</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{crumb}</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
          <p className="text-xl text-cyan-100 leading-relaxed">
            <T>{intro}</T>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Closing call to action for standalone pages. */
export function PageCta() {
  return (
    <section className="py-14 bg-cyan-50 border-t border-cyan-100">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Get a free estimate</h2>
        <p className="text-lg text-neutral-700 mb-6">Call the shop or send us a few details online.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white transition-colors px-6 py-3 rounded-lg font-semibold shadow-lg whitespace-nowrap"
          >
            <Phone className="w-5 h-5" />
            Call {BUSINESS.phoneDisplay}
          </a>
          <a
            href="/contact-us/#estimate"
            className="inline-flex items-center border border-cyan-600 text-cyan-700 hover:bg-white transition-colors px-6 py-3 rounded-lg font-semibold whitespace-nowrap"
          >
            Request an estimate
          </a>
        </div>
      </div>
    </section>
  );
}
