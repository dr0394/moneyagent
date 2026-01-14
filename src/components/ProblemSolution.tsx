import { AlertCircle, TrendingUp } from 'lucide-react';

export default function ProblemSolution() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border-4 border-white/50">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-red-50 p-8 rounded-2xl border-l-4 border-red-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-red-100 p-3 rounded-xl">
                  <AlertCircle size={32} className="text-red-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Das Problem</h2>
              </div>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span>Du zahlst zu viel für Versicherungen und Finanzprodukte</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span>Deine Investments bringen nicht die Rendite, die möglich wäre</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span>Du verlierst Jahr für Jahr tausende Euro durch schlechte Konditionen</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold text-xl">•</span>
                  <span>Niemand hat bisher deine Finanzen wirklich optimiert</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#D4AF37] to-[#C5A028] p-8 rounded-2xl text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white p-3 rounded-xl">
                  <TrendingUp size={32} className="text-[#D4AF37]" />
                </div>
                <h2 className="text-3xl font-bold">Die Lösung</h2>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="font-bold text-xl">✓</span>
                  <span>Wir analysieren deine komplette Kostenseite und finden versteckte Sparpotenziale</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-xl">✓</span>
                  <span>Optimierung deiner Investments für maximale Rendite bei kontrolliertem Risiko</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-xl">✓</span>
                  <span>Garantiert mindestens 10.000€ mehr für dich oder du zahlst nichts</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-xl">✓</span>
                  <span>Persönliche Betreuung durch erfahrene Finanzexperten</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
