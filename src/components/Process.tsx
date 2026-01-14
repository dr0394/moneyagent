import { ClipboardList, Search, Lightbulb, TrendingUp, CheckCircle } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: ClipboardList,
      title: 'Kostenlose Erstanalyse',
      description: 'Du füllst unser kurzes Formular aus oder rufst uns an. Wir besprechen deine Situation und Ziele.'
    },
    {
      icon: Search,
      title: 'Detaillierte Prüfung',
      description: 'Wir analysieren alle deine Verträge, Investments und laufenden Kosten bis ins kleinste Detail.'
    },
    {
      icon: Lightbulb,
      title: 'Optimierungsplan',
      description: 'Du erhältst einen konkreten Plan, wie wir mindestens 10.000€ für dich rausholen können.'
    },
    {
      icon: TrendingUp,
      title: 'Umsetzung',
      description: 'Wir kümmern uns um alles: Vertragsanpassungen, Umschichtungen und Optimierungen.'
    },
    {
      icon: CheckCircle,
      title: 'Langfristige Betreuung',
      description: 'Auch danach bleiben wir dein Partner und überprüfen regelmäßig weitere Optimierungsmöglichkeiten.'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" id="prozess">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border-4 border-white/50">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] font-semibold mb-2 uppercase tracking-wider text-sm">Unser Prozess</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              So einfach geht's zu <span className="italic text-[#D4AF37]">mehr Geld</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              In 5 klaren Schritten zu deinem optimierten Vermögen. Transparent, verständlich und effektiv.
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] transform -translate-y-1/2" style={{ width: 'calc(100% - 8rem)', marginLeft: '4rem' }}></div>

            <div className="grid md:grid-cols-5 gap-8 relative">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative">
                    <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200 shadow-md text-center">
                      <div className="bg-gradient-to-br from-[#D4AF37] to-[#C5A028] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                        <Icon size={28} className="text-white" />
                      </div>
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 -translate-y-12 bg-[#D4AF37] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-700 font-semibold">
              Zeitaufwand für dich: Nur 15 Minuten. Den Rest übernehmen wir.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
