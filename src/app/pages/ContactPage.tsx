import { Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EstimateForm } from '../components/EstimateForm';
import { BUSINESS } from '../site';
import { T } from '../typeset';

const MAP_EMBED = 'https://maps.google.com/maps?q=923+Valencia+Street,+San+Francisco,+CA+94110&z=16&output=embed';
const DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=923+Valencia+Street+San+Francisco+CA+94110';

export function ContactPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <main>
        <section className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <nav aria-label="Breadcrumb" className="text-sm text-neutral-300 mb-4">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><a href="/" className="hover:text-cyan-300 transition-colors">Home</a></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-white">Contact</li>
                </ol>
              </nav>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
              <p className="text-xl text-cyan-100 leading-relaxed">
                <T>Call the shop, stop by on Valencia Street, or send us the form below and we will get back to you about a free estimate.</T>
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto items-start">
              <div className="space-y-5">
                <div className="bg-neutral-50 p-6 rounded-lg border border-neutral-200 flex items-start gap-4">
                  <Phone className="w-6 h-6 text-cyan-600 flex-shrink-0 mt-1" />
                  <div>
                    <h2 className="font-bold text-lg mb-1">Phone</h2>
                    <a href={BUSINESS.phoneHref} className="text-cyan-700 hover:text-cyan-800 text-xl font-semibold whitespace-nowrap">
                      {BUSINESS.phoneDisplay}
                    </a>
                    <p className="text-neutral-600 text-sm mt-1">Call to book a free estimate</p>
                  </div>
                </div>

                <div className="bg-neutral-50 p-6 rounded-lg border border-neutral-200 flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-cyan-600 flex-shrink-0 mt-1" />
                  <div>
                    <h2 className="font-bold text-lg mb-1">Address</h2>
                    <p className="text-neutral-700">{BUSINESS.street}</p>
                    <p className="text-neutral-700">San Francisco, CA {BUSINESS.zip}</p>
                    <a
                      href={DIRECTIONS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-cyan-700 hover:text-cyan-800 font-semibold underline underline-offset-2 whitespace-nowrap"
                    >
                      Get directions
                    </a>
                  </div>
                </div>

                <div className="bg-neutral-50 p-6 rounded-lg border border-neutral-200 flex items-start gap-4">
                  <Clock className="w-6 h-6 text-cyan-600 flex-shrink-0 mt-1" />
                  <div>
                    <h2 className="font-bold text-lg mb-1">Hours</h2>
                    <p className="text-neutral-700">Monday to Friday</p>
                    <p className="text-neutral-700 whitespace-nowrap">8:00 AM to 5:30 PM</p>
                    <p className="text-neutral-600 text-sm mt-1">Weekends by appointment only</p>
                  </div>
                </div>

                <div className="bg-cyan-50 p-6 rounded-lg border border-cyan-200 flex items-start gap-4">
                  <ShieldCheck className="w-6 h-6 text-cyan-600 flex-shrink-0 mt-1" />
                  <div>
                    <h2 className="font-bold text-lg mb-1">Insurance claims</h2>
                    <p className="text-neutral-700 leading-relaxed">
                      <T>We work with every insurance company and can talk with your adjuster about the estimate and any added damage.</T>
                    </p>
                  </div>
                </div>
              </div>

              <EstimateForm />
            </div>
          </div>
        </section>

        <section className="pb-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto rounded-lg overflow-hidden shadow-lg h-[420px]">
              <iframe
                src={MAP_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map of Consumer Auto Body at 923 Valencia Street"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
