import { TrendingUp, Target, DollarSign } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: TrendingUp,
      title: 'Anlageberatung',
      description: 'Professionelle Beratung für deine Investments. Wir analysieren deine aktuelle Situation und entwickeln eine maßgeschneiderte Anlagestrategie, die zu deinen Zielen passt.',
      benefits: [
        'Individuelle Anlagestrategie',
        'Risikooptimierte Portfolios',
        'Langfristige Vermögensplanung',
        'Regelmäßige Überprüfung'
      ]
    },
    {
      icon: Target,
      title: 'Renditeoptimierung',
      description: 'Maximiere die Rendite deiner bestehenden Investments. Durch intelligente Umschichtung und Optimierung holen wir mehr aus deinem Geld heraus.',
      benefits: [
        'Analyse bestehender Anlagen',
        'Kostenoptimierung',
        'Steuereffiziente Strategien',
        'Performance-Monitoring'
      ]
    },
    {
      icon: DollarSign,
      title: 'Kostenreduzierung',
      description: 'Senke deine laufenden Kosten bei Versicherungen und Finanzprodukten. Wir finden teure Verträge und verhandeln bessere Konditionen für dich.',
      benefits: [
        'Versicherungs-Check',
        'Vertragsoptimierung',
        'Anbietervergleich',
        'Sofortige Einsparungen'
      ]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" id="leistungen">
      <div className="w-full">
        <div className="bg-white p-8 sm:p-12 lg:p-16">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] font-semibold mb-2 uppercase tracking-wider text-sm">Unsere Expertise</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Unsere Leistungen für <span className="italic text-[#D4AF37]">deinen Erfolg</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Drei starke Säulen für mehr Vermögen: Intelligente Anlageberatung, systematische Renditeoptimierung und konsequente Kostenreduzierung.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition group">
                  <div className="bg-gradient-to-br from-[#D4AF37] to-[#C5A028] w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-[#D4AF37] font-bold">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
