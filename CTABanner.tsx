import { Button } from '@/components/ui/button';

/**
 * CTA Banner Section - Full-width banner with forest background
 * Design: Large image with centered text and prominent CTA button
 * Features: Overlay for text contrast, smooth transitions
 */
export default function CTABanner() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/manus-storage/banner-forest_c7fb1c39.png"
          alt="Forest banner"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container max-w-2xl mx-auto px-4 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
          Zaprojektujemy dla Ciebie wymarzony ogród
        </h2>

        <p className="text-lg text-white/90 mb-8 leading-relaxed">
          Nasz zespół ekspertów jest gotów wcielić Twoją wizję w rzeczywistość.
        </p>

        <Button
          className="bg-gold hover:bg-gold/90 text-white font-accent font-semibold text-base px-10 py-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
          onClick={scrollToContact}
        >
          Skontaktuj się
        </Button>
      </div>
    </section>
  );
}
