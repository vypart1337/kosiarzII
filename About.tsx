/**
 * About Section - Company information
 * Design: Clean, professional layout with company story
 * Features: Responsive text, premium typography
 */
export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-muted">
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-dark-green mb-4">
            O nas
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto rounded-full" />
        </div>

        <div className="space-y-6 text-lg leading-relaxed text-foreground">
          <div className="bg-white rounded-lg p-8 shadow-md border border-border/50">
            <h3 className="font-display text-2xl font-semibold text-dark-green mb-4">
              Kim jesteśmy
            </h3>
            <p>
              Kosiarz II to profesjonalna firma ogrodnicza z wieloletnim doświadczeniem w branży. Specjalizujemy się w kompleksowych usługach ogrodniczych, od projektowania i zakładania ogrodów, poprzez ich pielęgnację, aż po specjalistyczne zabiegi takie jak wycinka drzew czy przycinanie żywopłotów.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-md border border-border/50">
            <h3 className="font-display text-2xl font-semibold text-dark-green mb-4">
              Nasze doświadczenie
            </h3>
            <p>
              Przez 27 lat działalności realizowaliśmy ponad 250 projektów ogrodów, zdobywając zaufanie ponad 500 zadowolonych klientów. Nasze doświadczenie to gwarancja profesjonalizmu i najwyższej jakości wykonania każdego zlecenia.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-md border border-border/50">
            <h3 className="font-display text-2xl font-semibold text-dark-green mb-4">
              Dlaczego warto nam zaufać
            </h3>
            <p>
              Pracujemy na sprawdzonym sprzęcie i najlepszych materiałach. Każdy projekt realizujemy z pełnym zaangażowaniem i dbałością o szczegóły. Nasz zespół to doświadczeni specjaliści, którzy zawsze dotrzymują umów i terminów. Gwarantujemy profesjonalne podejście, transparentną komunikację i rezultaty, które przekraczają oczekiwania.
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-md border border-border/50">
            <h3 className="font-display text-2xl font-semibold text-dark-green mb-4">
              Nasze wartości
            </h3>
            <p>
              Reprezentujemy wartości profesjonalizmu, niezawodności i zaangażowania. Wierzymy, że każdy ogród ma potencjał, a nasza rola to go odkryć i rozwinąć. Stawiamy na długoterminowe relacje z klientami, oparte na zaufaniu i satysfakcji. Nasze motto: "Tworzymy piękne ogrody, dbamy o zieleń" – to nie tylko slogan, to nasze codzienne zobowiązanie.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
