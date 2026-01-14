import { useState, useEffect } from 'react';
import { X, Cookie } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const declineAll = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 max-w-md bg-white rounded-lg shadow-2xl z-50 border border-gray-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-[#00A86B] p-2 rounded-lg">
              <Cookie size={24} className="text-white" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Cookie-Einstellungen</h3>
          </div>
          <button onClick={declineAll} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <p className="text-gray-600 text-sm mb-4">
          Wir verwenden Cookies, um Ihnen die beste Erfahrung auf unserer Website zu bieten.
          Sie können alle Cookies akzeptieren oder ablehnen.
        </p>

        <div className="flex flex-col gap-2">
          <button
            onClick={acceptAll}
            className="w-full bg-[#00A86B] text-white px-4 py-3 rounded-lg hover:bg-[#008C5A] transition font-semibold"
          >
            Alle akzeptieren
          </button>
          <button
            onClick={declineAll}
            className="w-full bg-gray-200 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
          >
            Alle ablehnen
          </button>
        </div>

        <div className="mt-4 pt-4 border-t">
          <p className="text-xs text-gray-500">
            Mehr Informationen finden Sie in unserer{' '}
            <a href="/datenschutz" className="text-[#00A86B] hover:underline">
              Datenschutzerklärung
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
