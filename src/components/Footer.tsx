import { Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Money<span className="text-[#D4AF37]">agent</span></h3>
            <p className="text-gray-300 mb-4">
              Dein Partner für finanzielle Freiheit. Wir sorgen dafür, dass du mehr Geld hast durch intelligente Kostenprüfung und Investment-Optimierung.
            </p>
            <p className="text-gray-300 font-semibold">
              Garantiert mindestens 10.000€ mehr für dich.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Schnelllinks</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => document.getElementById('leistungen')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-300 hover:text-[#D4AF37] transition">
                  Leistungen
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('prozess')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-300 hover:text-[#D4AF37] transition">
                  Prozess
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('bewertungen')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-300 hover:text-[#D4AF37] transition">
                  Bewertungen
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-300 hover:text-[#D4AF37] transition">
                  FAQ
                </button>
              </li>
              <li>
                <button onClick={() => document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth' })} className="text-gray-300 hover:text-[#D4AF37] transition">
                  Kontakt
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Kontakt</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone size={20} className="text-[#D4AF37] mt-1" />
                <a href="tel:015175072825" className="text-gray-300 hover:text-[#D4AF37] transition">
                  015175072825
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={20} className="text-[#D4AF37] mt-1" />
                <a href="mailto:Markusgraulich@freenet.de" className="text-gray-300 hover:text-[#D4AF37] transition break-all">
                  Markusgraulich@freenet.de
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-300 text-sm">
              © 2026 Moneyagent. Alle Rechte vorbehalten.
            </p>
            <div className="flex gap-6">
              <a href="/impressum" className="text-gray-300 hover:text-[#D4AF37] transition text-sm">
                Impressum
              </a>
              <a href="/datenschutz" className="text-gray-300 hover:text-[#D4AF37] transition text-sm">
                Datenschutz
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
