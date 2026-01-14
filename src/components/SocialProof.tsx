import { Star, Quote } from 'lucide-react';

export default function SocialProof() {
  const reviews = [
    {
      name: 'Sebastian Hoffmann',
      text: 'Ich war skeptisch, aber Moneyagent hat tatsächlich über 12.000€ in meinen Versicherungen und Investments gefunden. Einfach unglaublich!',
      rating: 5,
      date: 'vor 2 Wochen'
    },
    {
      name: 'Julia Schneider',
      text: 'Endlich jemand, der sich wirklich um meine Finanzen kümmert. Die Beratung war top und die Ergebnisse sprechen für sich. Absolute Empfehlung!',
      rating: 5,
      date: 'vor 1 Monat'
    },
    {
      name: 'Michael Wagner',
      text: 'Nach nur einem Termin hatte ich einen klaren Plan. Die Umsetzung lief reibungslos und ich spare jetzt jährlich über 15.000€. Danke!',
      rating: 5,
      date: 'vor 3 Wochen'
    },
    {
      name: 'Anna Richter',
      text: 'Professionell, transparent und effektiv. Meine Altersvorsorge wurde komplett optimiert und ich habe jetzt viel bessere Konditionen.',
      rating: 5,
      date: 'vor 1 Woche'
    },
    {
      name: 'Thomas Becker',
      text: 'Ich zahle jetzt 40% weniger für meine Versicherungen bei gleicher Leistung. Warum habe ich das nicht schon früher gemacht?',
      rating: 5,
      date: 'vor 2 Monaten'
    },
    {
      name: 'Lisa Zimmermann',
      text: 'Die persönliche Betreuung macht den Unterschied. Mein Berater ist immer erreichbar und kümmert sich um alles. Absolut empfehlenswert!',
      rating: 5,
      date: 'vor 3 Wochen'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white px-4 sm:px-6 lg:px-8" id="bewertungen">
      <div className="w-full">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img
              src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
              alt="Google"
              className="h-8"
            />
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} className="fill-[#FBBC04] text-[#FBBC04]" />
              ))}
              <span className="text-2xl font-bold text-gray-900 ml-2">5.0</span>
            </div>
          </div>
          <p className="text-[#D4AF37] font-semibold mb-2 uppercase tracking-wider text-sm">Bewertungen</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Das sagen unsere <span className="italic text-[#D4AF37]">Kunden</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Über 500 zufriedene Kunden haben ihre Finanzen optimiert. Lies selbst, was sie über uns sagen.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                  alt="Google"
                  className="h-5"
                />
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-[#FBBC04] text-[#FBBC04]" />
                  ))}
                </div>
              </div>

              <Quote size={32} className="text-[#D4AF37] mb-3" />

              <p className="text-gray-700 mb-4">{review.text}</p>

              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-gray-700">
            Durchschnittliche Ersparnis: <span className="font-bold text-[#D4AF37] text-2xl">18.247€</span> pro Kunde
          </p>
        </div>
      </div>
    </section>
  );
}
