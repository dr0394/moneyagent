import { Check, Star } from 'lucide-react';

interface HeroProps {
  onOpenForm: () => void;
}

export default function Hero({ onOpenForm }: HeroProps) {
  return (
    <section className="pt-40 pb-20 px-4 sm:px-6 lg:px-8" id="hero">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50">
          <div className="relative min-h-[600px] flex items-center">
            <div className="absolute inset-0">
              <img
                src="https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Finanzberatung"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
            </div>

            <div className="relative z-10 px-8 sm:px-12 lg:px-16 py-12 max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Mindestens 10.000€ mehr Geld für dich, <span className="italic">garantiert.</span>
              </h1>

              <p className="text-white/90 text-lg sm:text-xl mb-8 max-w-2xl">
                Wir sorgen dafür dass du mehr Geld hast durch intelligente Prüfung deiner Kostenseite und Investments.
              </p>

              <button
                onClick={onOpenForm}
                className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white px-8 py-4 rounded-full hover:from-[#C5A028] hover:to-[#B69121] transition font-semibold text-lg shadow-lg hover:shadow-xl inline-flex items-center gap-2"
              >
                Jetzt Analyse starten
                <span>→</span>
              </button>
            </div>

            <div className="absolute bottom-8 right-8 bg-white p-6 rounded-xl shadow-xl hidden lg:block">
              <div className="flex items-center gap-3 mb-2">
                <img
                  src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                  alt="Google"
                  className="h-6"
                />
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="fill-[#FBBC04] text-[#FBBC04]" />
                  ))}
                </div>
              </div>
              <p className="text-gray-900 font-semibold">5.0 Sterne Bewertung</p>
              <p className="text-gray-600 text-sm">von zufriedenen Kunden</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
