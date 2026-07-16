import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

/**
 * Hero Section - Full-screen premium garden showcase
 * Design: Large background image with semi-transparent text panel
 * Features: Animated entrance, smooth scroll indicator, CTA buttons
 */
export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToServices = () => {
    const element = document.querySelector('#why-us');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToGallery = () => {
    const element = document.querySelector('#gallery');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/manus-storage/hero-garden_f6073ee8.png"
          alt="Beautiful garden"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container max-w-2xl mx-auto px-4">
        <div
          className={`bg-white/90 backdrop-blur-md rounded-xl p-8 md:p-12 shadow-2xl transform transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Main Heading */}
          <h1
            className={`font-display text-4xl md:text-5xl font-bold text-dark-green mb-4 transform transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Kosiarz II – profesjonalne usługi ogrodnicze
          </h1>

          {/* Subtitle */}
          <p
            className={`text-lg text-foreground mb-8 leading-relaxed transform transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Tworzymy piękne ogrody, dbamy o zieleń i kompleksowo zajmujemy się pielęgnacją terenów zielonych.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transform transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Button
              className="bg-gold hover:bg-gold/90 text-black font-accent font-semibold text-base px-8 py-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Darmowa wycena
            </Button>
            <Button
              variant="outline"
              className="border-2 border-dark-green text-dark-green hover:bg-dark-green hover:text-white font-accent font-semibold text-base px-8 py-6 rounded-lg transition-all duration-300"
              onClick={scrollToGallery}
            >
              Zobacz realizacje
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce transition-opacity duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <button
          onClick={scrollToServices}
          className="flex flex-col items-center gap-2 text-white hover:text-gold transition-colors"
        >
          <span className="text-sm font-medium">Odkryj więcej</span>
          <ChevronDown size={24} className="animate-pulse" />
        </button>
      </div>
    </section>
  );
}
