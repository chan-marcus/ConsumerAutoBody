import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import img21 from '../../imports/o__21_.jpg';
import img20 from '../../imports/o__20_.jpg';
import img19 from '../../imports/o__19_.jpg';
import img18 from '../../imports/o__18_.jpg';
import img17 from '../../imports/o__17_.jpg';
import img16 from '../../imports/o__16_.jpg';
import img15 from '../../imports/o__15_.jpg';
import img14 from '../../imports/o__14_.jpg';
import img13 from '../../imports/o__13_.jpg';
import img2015a from '../../imports/20150708_173455.webp';
import img2015b from '../../imports/20150710_110729.webp';
import img34 from '../../imports/o__34_.jpg';
import img33 from '../../imports/o__33_.jpg';
import img32 from '../../imports/o__32_.jpg';
import img3 from '../../imports/3.jpg';
import img4 from '../../imports/4.jpg';
import img12 from '../../imports/12.jpg';
import img9 from '../../imports/9.jpg';
// Added from the shop's own Yelp uploads (business account and owner Rob S.).
import y11 from '../../imports/gallery/yelp-11b.webp';
import y19 from '../../imports/gallery/yelp-19b.webp';
import y22 from '../../imports/gallery/yelp-22b.webp';
import y23 from '../../imports/gallery/yelp-23r.webp';
import y24 from '../../imports/gallery/yelp-24r.webp';
import y26 from '../../imports/gallery/yelp-26r.webp';
import y30 from '../../imports/gallery/yelp-30r.webp';
import y32 from '../../imports/gallery/yelp-32r.webp';
import y33 from '../../imports/gallery/yelp-33r.webp';
import y35 from '../../imports/gallery/yelp-35r.webp';
import y36 from '../../imports/gallery/yelp-36r.webp';
import y37 from '../../imports/gallery/yelp-37r.webp';
import y39 from '../../imports/gallery/yelp-39b.webp';
import y40 from '../../imports/gallery/yelp-40b.webp';
import y47 from '../../imports/gallery/yelp-47b.webp';
import y61 from '../../imports/gallery/yelp-61b.webp';
import y62 from '../../imports/gallery/yelp-62b.webp';
import y69 from '../../imports/gallery/yelp-69b.webp';

type Photo = { url: string; alt: string; featured?: boolean };

// Grouped car by car, damage first and finished work after. The full set shows
// on /gallery/; the home page shows the featured twelve. Keep both counts
// multiples of 6 so the 2-, 3- and 6-column grids end on full rows.
const PHOTOS: Photo[] = [
  { url: img14, alt: 'BMW sedan with front-end collision damage, before repair', featured: true },
  { url: img16, alt: 'BMW front bumper and headlight area torn open in a collision' },
  { url: img18, alt: 'BMW interior with deployed airbags after the collision' },
  { url: img15, alt: 'The same BMW after front-end repair, seen head on', featured: true },
  { url: img17, alt: 'Repaired BMW sedan with a new front bumper and hood' },
  { url: img19, alt: 'Restored BMW interior with the airbags replaced' },
  { url: img20, alt: 'Toyota Prius rear quarter cut back to bare metal for structural repair' },
  { url: img21, alt: 'Toyota Prius rear quarter rebuilt and in primer' },
  { url: y11, alt: 'Toyota Prius after repair, painted and reassembled', featured: true },
  { url: img13, alt: 'Gray Nissan sedan after rear body repair and paint' },
  { url: y39, alt: 'Nissan sedan rear bumper and trunk lid repaired and refinished' },
  { url: y23, alt: 'Silver Mercedes-Benz sedan with a crushed front end', featured: true },
  { url: y24, alt: 'The same Mercedes-Benz after front-end collision repair', featured: true },
  { url: y26, alt: 'Mercedes-Benz engine bay with new radiator support and headlights' },
  { url: y19, alt: 'Honda Accord rear structure repaired after a rear-end collision' },
  { url: y22, alt: 'Honda Accord after rear-end repair, with a new bumper and paint', featured: true },
  { url: y36, alt: 'Porsche 911 with a dented front fender and bumper' },
  { url: y37, alt: 'The same Porsche 911 after dent repair and paint', featured: true },
  { url: y32, alt: 'Dark gray SUV rear quarter panel stripped for collision repair' },
  { url: y33, alt: 'The same SUV after the rear quarter panel was rebuilt and painted', featured: true },
  { url: y35, alt: 'Blue Mazda sedan after rear bumper repair in the shop' },
  { url: img32, alt: 'Classic convertible body in primer during a full restoration' },
  { url: y69, alt: 'Classic convertible stripped to bare metal for restoration' },
  { url: img33, alt: 'Classic car hood and fender freshly painted in the paint booth' },
  { url: img34, alt: 'Classic car body painted dark gray in the paint booth', featured: true },
  { url: img9, alt: 'Classic fastback with faded paint and a primered roof, before restoration' },
  { url: img3, alt: 'The same classic fastback restored in teal paint', featured: true },
  { url: y30, alt: 'Restored teal classic fastback, rear three-quarter view' },
  { url: img12, alt: 'Classic Chevrolet El Camino refinished in metallic brown', featured: true },
  { url: img4, alt: 'Chevrolet El Camino side view after a full repaint' },
  { url: y40, alt: 'Vintage Fiat 500 in black, ready for delivery' },
  { url: y61, alt: 'Vintage Fiat 500 rear view after bodywork and paint' },
  { url: y62, alt: 'Restored black vintage Fiat 500 on the shop floor', featured: true },
  { url: img2015a, alt: 'Sedan rear section removed for frame and structural repair' },
  { url: img2015b, alt: 'Sedan rear structure rebuilt on the frame machine' },
  { url: y47, alt: 'Consumer Auto Body storefront at 923 Valencia Street' },
];

export function Gallery({ standalone = false }: { standalone?: boolean }) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const images = standalone ? PHOTOS : PHOTOS.filter((p) => p.featured);

  const handlePrevious = () => {
    setSelectedImage((prev) => (prev === 0 ? images.length - 1 : prev! - 1));
  };

  const handleNext = () => {
    setSelectedImage((prev) => (prev === images.length - 1 ? 0 : prev! + 1));
  };

  useEffect(() => {
    if (selectedImage === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <section className="py-16 bg-neutral-100 relative overflow-hidden" id="gallery" style={{ backgroundImage: 'linear-gradient(135deg, rgba(0, 0, 0, 0.02) 25%, transparent 25%), linear-gradient(225deg, rgba(0, 0, 0, 0.02) 25%, transparent 25%), linear-gradient(45deg, rgba(0, 0, 0, 0.02) 25%, transparent 25%), linear-gradient(315deg, rgba(0, 0, 0, 0.02) 25%, transparent 25%)', backgroundSize: '60px 60px', backgroundPosition: '0 0, 30px 0, 30px -30px, 0 0' }}>
      <div className="container mx-auto px-4 relative z-10">
        {!standalone && <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Work</h2>}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {images.map((image, index) => (
            <button
              type="button"
              key={image.url}
              className="relative aspect-square overflow-hidden rounded-lg shadow-md cursor-pointer group"
              onClick={() => setSelectedImage(index)}
              aria-label={`View larger: ${image.alt}`}
            >
              <img
                src={image.url}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </button>
          ))}
        </div>

        {!standalone && (
          <div className="text-center mt-10">
            <a
              href="/gallery/"
              className="inline-flex items-center gap-2 bg-white border border-neutral-300 hover:border-cyan-500 hover:text-cyan-700 transition-colors px-6 py-3 rounded-lg font-semibold shadow-sm whitespace-nowrap"
            >
              See all {PHOTOS.length} photos
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        )}
      </div>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
            className="absolute top-4 right-4 text-white hover:text-cyan-400 transition-colors"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrevious();
            }}
            className="absolute left-4 text-white hover:text-cyan-400 transition-colors"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-12 h-12" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-4 text-white hover:text-cyan-400 transition-colors"
            aria-label="Next photo"
          >
            <ChevronRight className="w-12 h-12" />
          </button>

          <img
            src={images[selectedImage].url}
            alt={images[selectedImage].alt}
            className="max-w-full max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="text-neutral-200 text-sm mt-3 text-center max-w-xl px-12">
            {images[selectedImage].alt} <span className="text-neutral-400 whitespace-nowrap">({selectedImage + 1} of {images.length})</span>
          </p>
        </div>
      )}
    </section>
  );
}
