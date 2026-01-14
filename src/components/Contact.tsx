import { MapPin, Phone, Mail, Clock } from 'lucide-react';

interface ContactProps {
  onOpenForm: () => void;
}

export default function Contact({ onOpenForm }: ContactProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" id="kontakt">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border-4 border-white/50">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] font-semibold mb-2 uppercase tracking-wider text-sm">Kontakt</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Lass uns <span className="italic text-[#D4AF37]">sprechen</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kontaktiere uns für deine kostenlose Erstanalyse. Wir freuen uns darauf, deine Finanzen zu optimieren.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Kontaktinformationen</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-[#D4AF37] to-[#C5A028] p-3 rounded-xl">
                      <Phone size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Telefon</p>
                      <a href="tel:015175072825" className="text-gray-600 hover:text-[#D4AF37] transition">
                        015175072825
                      </a>
                      <p className="text-sm text-gray-500 mt-1">Ruf uns direkt an</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-[#D4AF37] to-[#C5A028] p-3 rounded-xl">
                      <Mail size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">E-Mail</p>
                      <a href="mailto:Markusgraulich@freenet.de" className="text-gray-600 hover:text-[#D4AF37] transition break-all">
                        Markusgraulich@freenet.de
                      </a>
                      <p className="text-sm text-gray-500 mt-1">Schreib uns dein Anliegen</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-[#D4AF37] to-[#C5A028] p-3 rounded-xl">
                      <Clock size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Erreichbarkeit</p>
                      <p className="text-gray-600">Mo - Fr: 9:00 - 18:00 Uhr</p>
                      <p className="text-gray-600">Sa: 10:00 - 14:00 Uhr</p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={onOpenForm}
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white px-8 py-4 rounded-full hover:from-[#C5A028] hover:to-[#B69121] transition font-semibold text-lg shadow-lg hover:shadow-xl"
              >
                Jetzt Formular ausfüllen
              </button>
            </div>

            <div>
              <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 h-full">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Warum Moneyagent?</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-[#D4AF37] rounded-full p-1 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Garantierte Ersparnis</p>
                      <p className="text-gray-600">Mindestens 10.000€ oder kein Honorar</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-[#D4AF37] rounded-full p-1 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Kostenlose Erstanalyse</p>
                      <p className="text-gray-600">Unverbindlich und ohne Risiko</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-[#D4AF37] rounded-full p-1 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Persönliche Betreuung</p>
                      <p className="text-gray-600">Fester Ansprechpartner für dich</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-[#D4AF37] rounded-full p-1 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Schnelle Umsetzung</p>
                      <p className="text-gray-600">Erste Ergebnisse in 2-3 Werktagen</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-[#D4AF37] rounded-full p-1 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Langfristige Partnerschaft</p>
                      <p className="text-gray-600">Wir bleiben auch danach an deiner Seite</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t-2 border-gray-200">
                  <p className="text-center text-gray-700">
                    <span className="font-bold text-2xl text-[#D4AF37]">500+</span><br />
                    Zufriedene Kunden vertrauen uns
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
