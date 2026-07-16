import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail } from 'lucide-react';

/**
 * Contact Section - Professional contact information
 * Design: Premium contact cards with icons
 * Features: Contact details, CTA button, professional layout
 */
export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="container max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-dark-green mb-4">
            Skontaktuj się z nami
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto rounded-full" />
        </div>

        {/* Description */}
        <p className="text-lg text-foreground text-center mb-12 leading-relaxed">
          Świadczymy profesjonalne usługi ogrodnicze na terenie Częstochowy oraz okolic. Skontaktuj się z nami, aby otrzymać darmową wycenę lub umówić termin realizacji.
        </p>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Company Name Card */}
          <div className="rounded-lg p-8 border border-border/50 hover:border-gold/30 hover:shadow-lg transition-all duration-300" style={{background: 'linear-gradient(135deg, rgba(35, 66, 41, 0.05) 0%, rgba(201, 161, 74, 0.05) 100%)'}}>
            <div className="text-center">
              <h3 className="font-display text-2xl font-bold text-dark-green mb-2">
                F.U. Kosiarz II
              </h3>
              <p className="text-sm text-muted-foreground">Profesjonalne usługi ogrodnicze</p>
            </div>
          </div>

          {/* Location Card */}
          <div className="rounded-lg p-8 border border-border/50 hover:border-gold/30 hover:shadow-lg transition-all duration-300 group" style={{background: 'linear-gradient(135deg, rgba(79, 138, 63, 0.05) 0%, rgba(201, 161, 74, 0.05) 100%)'}}>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 bg-natural-green/10 group-hover:bg-natural-green/20 rounded-lg transition-colors duration-300">
                <MapPin className="w-6 h-6 text-natural-green" />
              </div>
              <h4 className="font-accent font-semibold text-dark-green mb-2">Obszar działania</h4>
              <p className="text-foreground/80">Częstochowa i okolice</p>
            </div>
          </div>

          {/* Phone Card */}
          <div className="rounded-lg p-8 border border-border/50 hover:border-gold/30 hover:shadow-lg transition-all duration-300 group" style={{background: 'linear-gradient(135deg, rgba(79, 138, 63, 0.05) 0%, rgba(201, 161, 74, 0.05) 100%)'}}>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 bg-natural-green/10 group-hover:bg-natural-green/20 rounded-lg transition-colors duration-300">
                <Phone className="w-6 h-6 text-natural-green" />
              </div>
              <h4 className="font-accent font-semibold text-dark-green mb-2">Telefon</h4>
              <a href="tel:+48504285720" className="text-foreground/80 hover:text-gold transition-colors duration-200">
                504 285 720
              </a>
            </div>
          </div>

          {/* Email Card */}
          <div className="rounded-lg p-8 border border-border/50 hover:border-gold/30 hover:shadow-lg transition-all duration-300 group" style={{background: 'linear-gradient(135deg, rgba(79, 138, 63, 0.05) 0%, rgba(201, 161, 74, 0.05) 100%)'}}>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 bg-natural-green/10 group-hover:bg-natural-green/20 rounded-lg transition-colors duration-300">
                <Mail className="w-6 h-6 text-natural-green" />
              </div>
              <h4 className="font-accent font-semibold text-dark-green mb-2">E-mail</h4>
              <a href="mailto:kosiarz2ogrody@op.pl" className="text-foreground/80 hover:text-gold transition-colors duration-200 break-all">
                kosiarz2ogrody@op.pl
              </a>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            className="bg-gold hover:bg-gold/90 text-white font-accent font-semibold text-lg px-12 py-7 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
            onClick={() => window.location.href = 'tel:+48504285720'}
          >
            Zadzwoń i umów bezpłatną wycenę
          </Button>
        </div>
      </div>
    </section>
  );
}
