import { Shield, Clock, Euro, FileCheck, HeadphonesIcon, TrendingUp } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Shield,
      title: 'Keine Vorabkosten',
      description: 'Du zahlst nur, wenn wir Erfolg haben. Garantiert mindestens 10.000€ oder kein Honorar.'
    },
    {
      icon: Clock,
      title: 'Zeitersparnis',
      description: 'Wir übernehmen alle Verhandlungen, Anträge und Optimierungen. Du sparst wertvolle Zeit.'
    },
    {
      icon: Euro,
      title: 'Sofortige Einsparungen',
      description: 'Bereits im ersten Jahr merkst du den Unterschied in deinem Geldbeutel.'
    },
    {
      icon: FileCheck,
      title: 'Transparente Beratung',
      description: 'Keine versteckten Kosten oder Provisionen. Alles klar und nachvollziehbar.'
    },
    {
      icon: HeadphonesIcon,
      title: 'Persönlicher Ansprechpartner',
      description: 'Dein fester Berater kennt deine Situation und ist immer für dich da.'
    },
    {
      icon: TrendingUp,
      title: 'Langfristiger Erfolg',
      description: 'Wir denken nicht in Quartalen, sondern in Jahren. Dein Vermögen soll nachhaltig wachsen.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] font-semibold mb-2 uppercase tracking-wider text-sm">Vorteile</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Deine Vorteile mit <span className="italic text-[#D4AF37]">Moneyagent</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mehr als nur Beratung. Wir sind dein Partner für finanzielle Freiheit und echten Vermögensaufbau.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition group border border-gray-100">
                <div className="bg-gradient-to-br from-[#D4AF37] to-[#C5A028] w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition shadow-md">
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
