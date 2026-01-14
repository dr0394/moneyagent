import { Shield, Users, Award, Zap } from 'lucide-react';

export default function WhyUs() {
  const reasons = [
    {
      icon: Shield,
      title: 'Geld-zurück-Garantie',
      description: 'Wenn wir nicht mindestens 10.000€ für dich rausholen, zahlst du nichts. Das ist unser Versprechen.'
    },
    {
      icon: Users,
      title: 'Persönliche Betreuung',
      description: 'Kein Callcenter, keine Warteschleifen. Du bekommst einen festen Ansprechpartner, der sich um alles kümmert.'
    },
    {
      icon: Award,
      title: 'Langjährige Expertise',
      description: 'Über 15 Jahre Erfahrung in Finanzberatung und Vermögensoptimierung. Wir wissen, worauf es ankommt.'
    },
    {
      icon: Zap,
      title: 'Schnelle Umsetzung',
      description: 'Keine endlosen Wartezeiten. Wir starten sofort mit der Analyse und Optimierung deiner Finanzen.'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border-4 border-white/50">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] font-semibold mb-2 uppercase tracking-wider text-sm">Warum Wir</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Warum <span className="italic text-[#D4AF37]">Moneyagent</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Wir sind nicht einfach nur Berater. Wir sind dein Partner für finanzielle Freiheit und mehr Vermögen.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-br from-[#D4AF37] to-[#C5A028] w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <Icon size={40} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                  <p className="text-gray-600">{reason.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 bg-gradient-to-br from-[#D4AF37] to-[#C5A028] p-8 rounded-2xl text-center text-white">
            <p className="text-2xl font-bold mb-2">Über 500 zufriedene Kunden</p>
            <p className="text-white/90">haben bereits durchschnittlich 18.000€ mehr in ihrer Tasche</p>
          </div>
        </div>
      </div>
    </section>
  );
}
