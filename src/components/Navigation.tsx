import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  onOpenForm: () => void;
}

export default function Navigation({ onOpenForm }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="bg-white/95 backdrop-blur-md border border-[#D4AF37]/20 rounded-2xl shadow-2xl">
        <div className="px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-900">Money<span className="text-[#D4AF37]">agent</span></span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('leistungen')} className="text-gray-700 hover:text-[#D4AF37] transition font-medium">
                Leistungen
              </button>
              <button onClick={() => scrollToSection('prozess')} className="text-gray-700 hover:text-[#D4AF37] transition font-medium">
                Prozess
              </button>
              <button onClick={() => scrollToSection('bewertungen')} className="text-gray-700 hover:text-[#D4AF37] transition font-medium">
                Bewertungen
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-gray-700 hover:text-[#D4AF37] transition font-medium">
                FAQ
              </button>
              <button onClick={() => scrollToSection('kontakt')} className="text-gray-700 hover:text-[#D4AF37] transition font-medium">
                Kontakt
              </button>
              <button
                onClick={onOpenForm}
                className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white px-6 py-3 rounded-full hover:from-[#C5A028] hover:to-[#B69121] transition font-semibold shadow-lg"
              >
                Jetzt Anfragen
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900">
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-6 py-4 space-y-3">
              <button onClick={() => scrollToSection('leistungen')} className="block w-full text-left py-2 text-gray-700">
                Leistungen
              </button>
              <button onClick={() => scrollToSection('prozess')} className="block w-full text-left py-2 text-gray-700">
                Prozess
              </button>
              <button onClick={() => scrollToSection('bewertungen')} className="block w-full text-left py-2 text-gray-700">
                Bewertungen
              </button>
              <button onClick={() => scrollToSection('faq')} className="block w-full text-left py-2 text-gray-700">
                FAQ
              </button>
              <button onClick={() => scrollToSection('kontakt')} className="block w-full text-left py-2 text-gray-700">
                Kontakt
              </button>
              <button
                onClick={() => {
                  onOpenForm();
                  setIsOpen(false);
                }}
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white px-6 py-3 rounded-full hover:from-[#C5A028] hover:to-[#B69121] transition font-semibold"
              >
                Jetzt Anfragen
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
