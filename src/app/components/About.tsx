import { Award, MapPin, BadgeCheck, ShieldCheck, Wrench, CalendarClock, Truck, CreditCard, Wifi } from 'lucide-react';
import awardImg from '../../imports/img50-768x1024.jpg';
import { T } from '../typeset';

// Facts from the shop's Yelp profile (owner's description, amenities, Q&A and
// verified license), checked December 18, 2026.
const LICENSE = 'Automotive Repair Dealer #243312';

const FACTS = [
  { icon: BadgeCheck, title: 'State licensed', text: `California Bureau of Automotive Repair, ${LICENSE}.` },
  { icon: ShieldCheck, title: 'Warranty', text: 'Every repair we do comes with our warranty on the work.' },
  { icon: CalendarClock, title: 'Weekends by appointment', text: 'Open Monday to Friday, 8:00 AM to 5:30 PM. Call to book a weekend visit.' },
  { icon: Truck, title: 'Pickup and delivery', text: 'We can pick up and deliver your car, and we run a customer shuttle.' },
  { icon: CreditCard, title: 'Credit cards', text: 'We accept credit cards, and we work with every insurance company.' },
  { icon: Wifi, title: 'Free Wi-Fi', text: 'Stay connected on free Wi-Fi while you wait at the shop.' },
];

export function About({ standalone = false }: { standalone?: boolean }) {
  return (
    <>
      <section className="py-16 bg-white relative overflow-hidden" id="about" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(6, 182, 212, 0.04) 1px, transparent 0)', backgroundSize: '40px 40px' }}>
        <div className="container mx-auto px-4 relative z-10">
          {!standalone && <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">About</h2>}

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <img
                src={awardImg}
                alt="San Francisco Small Business Excellence Award - Consumer Auto Body"
                width={768}
                height={1024}
                loading="lazy"
                className="hidden md:block float-right ml-8 mb-6 w-64 h-auto rounded-lg shadow-xl"
              />

              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                <T>{`**Consumer Auto Body** opened on Valencia Street in 2002 with a simple goal: give our neighbors upfront, no-hassle estimates and get them back on the road faster. Our team brings over 50 years of combined experience and has worked on almost every make and model.`}</T>
              </p>

              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                <T>{`Whether you've been in an accident or want to restore a car you love, no job is too big or too small. We handle everything from dents, scratches and hail damage to major collision repair, rust repair and complete reconstruction, and we work with your insurance company along the way.`}</T>
              </p>

              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                <T>{`Our paint booths have EPA-approved filtration and high-flow fans for a clean, even finish. We also offer partial or full detailing, inside and out. Tell us how you want your car to look, and we'll make it happen.`}</T>
              </p>

              <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
                <T>{`We're open Monday to Friday from 8:00 AM to 5:30 PM, and on weekends by appointment. Give us a call to schedule your free estimate.`}</T>
              </p>

              <div className="md:hidden flex justify-center mb-8">
                <img
                  src={awardImg}
                  alt="San Francisco Small Business Excellence Award - Consumer Auto Body"
                  width={768}
                  height={1024}
                  loading="lazy"
                  className="w-64 h-auto rounded-lg shadow-xl"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center p-6 bg-cyan-50 rounded-lg">
                <MapPin className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg md:text-base lg:text-lg mb-2 whitespace-nowrap">Located in the Mission</h3>
                <p className="text-neutral-600">Serving San Francisco since 2002</p>
              </div>

              <div className="text-center p-6 bg-cyan-50 rounded-lg">
                <Award className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg md:text-base lg:text-lg mb-2 whitespace-nowrap">50+ Years Combined</h3>
                <p className="text-neutral-600">Experience on almost every make</p>
              </div>

              <div className="text-center p-6 bg-cyan-50 rounded-lg">
                <BadgeCheck className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg md:text-base lg:text-lg mb-2 whitespace-nowrap">State Licensed</h3>
                <p className="text-neutral-600 whitespace-nowrap">License #243312</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {standalone && (
        <>
          <section className="py-16 bg-neutral-100">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet the Owner</h2>
                <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                  <T>{`Rob S. founded Consumer Auto Body in 2002 and still owns the shop today. Customers often mention Rob by name in their reviews, for quick estimates, straight answers and help with insurance claims.`}</T>
                </p>
                <figure className="bg-white rounded-lg shadow-md p-8 border-l-4 border-cyan-500">
                  <blockquote className="text-lg text-neutral-800 leading-relaxed italic">
                    <p className="mb-3">
                      <T>{`“I have worked on vehicles as long as I can remember. Our staff treats each car like their own. We are reliable, friendly, and trustworthy, ensuring that you drive off happy.`}</T>
                    </p>
                    <p className="mb-3">Car accidents? No problem.</p>
                    <p>
                      <T>{`We will take care of all your needs, from insurance to auto care.”`}</T>
                    </p>
                  </blockquote>
                  <figcaption className="mt-4 font-semibold text-neutral-900">Rob S., owner</figcaption>
                </figure>
              </div>
            </div>
          </section>

          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Good to Know</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {FACTS.map((f) => (
                  <div key={f.title} className="flex items-start gap-4 bg-neutral-50 p-6 rounded-lg border border-neutral-200">
                    <f.icon className="w-7 h-7 text-cyan-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-lg mb-1 whitespace-nowrap">{f.title}</h3>
                      <p className="text-neutral-600 leading-relaxed"><T narrow>{f.text}</T></p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-center mt-8">
                <a href="/services/" className="inline-flex items-center gap-2 text-cyan-700 hover:text-cyan-800 font-semibold underline underline-offset-2 whitespace-nowrap">
                  <Wrench className="w-5 h-5" />
                  See all our services
                </a>
              </p>
            </div>
          </section>
        </>
      )}
    </>
  );
}
