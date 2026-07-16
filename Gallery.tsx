import { useState } from 'react';
import { X } from 'lucide-react';

/**
 * Gallery Section - Masonry layout with lightbox
 * Design: Professional gallery with hover effects
 * Features: Responsive grid, lightbox modal, smooth animations
 */
export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: '/manus-storage/ogrod-trawnik-01_e2be6bf7.png',
      alt: 'Nowo założony trawnik przy domu',
      category: 'Trawniki',
    },
    {
      src: '/manus-storage/ogrod-trawnik-02_8f11ea60.png',
      alt: 'Trawnik i nasadzenia przy nowoczesnym domu',
      category: 'Trawniki',
    },
    {
      src: '/manus-storage/nasadzenia-iglaki_86b2fbe1.png',
      alt: 'Nasadzenia drzew iglastych w ogrodzie',
      category: 'Nasadzenia',
    },
    {
      src: '/manus-storage/ogrod-altana_f9f55d4e.png',
      alt: 'Ogród z trawnikiem, rabatami i drewnianą altaną',
      category: 'Aranżacje',
    },
    {
      src: '/manus-storage/frezowanie-pnia_a21daf6b.png',
      alt: 'Frezowanie pnia na terenie ogrodu',
      category: 'Prace ziemne',
    },
    {
      src: '/manus-storage/przycinka-z-podnosnika-zima_6b026b33.png',
      alt: 'Zimowa pielęgnacja drzewa z podnośnika',
      category: 'Pielęgnacja drzew',
    },
    {
      src: '/manus-storage/formowanie-zywoplotu_a21dd5d9.png',
      alt: 'Profesjonalne formowanie wysokiego żywopłotu',
      category: 'Żywopłoty',
    },
    {
      src: '/manus-storage/przycinka-z-podnosnika_de8dbf11.png',
      alt: 'Przycinanie wysokich drzew z podnośnika',
      category: 'Pielęgnacja drzew',
    },
    {
      src: '/manus-storage/ogrod-trawnik-04_6e34d879.png',
      alt: 'Gotowy trawnik przy domu jednorodzinnym',
      category: 'Trawniki',
    },
  ];

  return (
    <section id="gallery" className="py-20 md:py-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-dark-green mb-4">
            Galeria realizacji
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto rounded-full" />
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer aspect-square"
              onClick={() => setSelectedImage(image.src)}
            >
              {/* Image */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end">
                <div className="w-full p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-accent font-semibold text-sm">{image.category}</p>
                  <p className="text-xs text-white/80">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors duration-200"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
