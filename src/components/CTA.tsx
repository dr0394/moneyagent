import { Phone, Mail, ArrowRight } from 'lucide-react';

interface CTAProps {
  onOpenForm: () => void;
}

export default function CTA({ onOpenForm }: CTAProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="w-full">
        <div className="bg-white p-8 sm:p-12 lg:p-16">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Bereit für <span className="italic text-[#D4AF37]">mehr Geld</span>?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Lass uns gemeinsam deine Finanzen optimieren. Die Erstanalyse ist kostenlos und unverbindlich.
              Du hast nichts zu verlieren, aber mindestens 10.000€ zu gewinnen.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <button
                onClick={onOpenForm}
                className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white px-8 py-4 rounded-full hover:from-[#C5A028] hover:to-[#B69121] transition font-semibold text-lg shadow-lg hover:shadow-xl flex items-center gap-2 group"
              >
                Jetzt kostenlose Analyse starten
                <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
              </button>

              <a
                href="tel:015175072825"
                className="bg-gray-900 text-white px-8 py-4 rounded-full hover:bg-gray-800 transition font-semibold text-lg shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <Phone size={20} />
                Direkt anrufen
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="flex items-center gap-3 justify-center md:justify-end">
                <Phone size={24} className="text-[#D4AF37]" />
                <div className="text-left">
                  <p className="text-sm text-gray-500">Telefon</p>
                  <a href="tel:015175072825" className="font-semibold text-gray-900 hover:text-[#D4AF37] transition">
                    015175072825
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-center md:justify-start">
                <Mail size={24} className="text-[#D4AF37]" />
                <div className="text-left">
                  <p className="text-sm text-gray-500">E-Mail</p>
                  <a href="mailto:Markusgraulich@freenet.de" className="font-semibold text-gray-900 hover:text-[#D4AF37] transition">
                    Markusgraulich@freenet.de
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t-2 border-gray-200">
              <p className="text-2xl font-bold text-gray-900 mb-2">
                Über 500 Kunden vertrauen uns bereits
              </p>
              <p className="text-gray-600">
                Durchschnittliche Ersparnis: 18.247€ pro Jahr
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
