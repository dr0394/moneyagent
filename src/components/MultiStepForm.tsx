import { useState } from 'react';
import { X, ArrowRight, ArrowLeft, Check } from 'lucide-react';

interface MultiStepFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MultiStepForm({ isOpen, onClose }: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    situation: '',
    budget: '',
    goal: '',
    timeline: ''
  });

  const totalSteps = 4;

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const message = `Neue Anfrage von Moneyagent Website:

Name: ${formData.name}
E-Mail: ${formData.email}
Telefon: ${formData.phone}
Situation: ${formData.situation}
Monatliches Budget: ${formData.budget}
Ziel: ${formData.goal}
Zeitrahmen: ${formData.timeline}`;

    const whatsappMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/4915175072825?text=${whatsappMessage}`;

    const emailSubject = encodeURIComponent('Neue Anfrage über Website');
    const emailBody = encodeURIComponent(message);
    const emailUrl = `mailto:Markusgraulich@freenet.de?subject=${emailSubject}&body=${emailBody}`;

    window.open(whatsappUrl, '_blank');
    window.open(emailUrl, '_blank');

    onClose();
    setCurrentStep(1);
    setFormData({
      name: '',
      email: '',
      phone: '',
      situation: '',
      budget: '',
      goal: '',
      timeline: ''
    });
  };

  if (!isOpen) return null;

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.situation;
      case 2:
        return formData.budget && formData.goal;
      case 3:
        return formData.timeline;
      case 4:
        return formData.name && formData.email && formData.phone;
      default:
        return false;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-4 border-[#D4AF37]/20">
        <div className="sticky top-0 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] p-6 flex items-center justify-between rounded-t-3xl">
          <div>
            <h3 className="text-2xl font-bold text-white">Kostenlose Erstanalyse</h3>
            <p className="text-white/90">Schritt {currentStep} von {totalSteps}</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-white/80 transition">
            <X size={24} />
          </button>
        </div>

        <div className="p-8">
          <div className="flex gap-2 mb-8">
            {[...Array(totalSteps)].map((_, index) => (
              <div
                key={index}
                className={`h-2 flex-1 rounded-full transition-all ${
                  index < currentStep ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A028]' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          {currentStep === 1 && (
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Deine aktuelle Situation</h4>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Was beschreibt dich am besten? *</label>
                <div className="space-y-3">
                  {['Angestellter', 'Selbstständig', 'Unternehmer', 'Freiberufler', 'Beamter', 'Rentner'].map((option) => (
                    <button
                      key={option}
                      onClick={() => updateFormData('situation', option)}
                      className={`w-full p-4 border-2 rounded-xl text-left transition ${
                        formData.situation === option
                          ? 'border-[#D4AF37] bg-gradient-to-r from-[#D4AF37]/10 to-[#C5A028]/10'
                          : 'border-gray-200 hover:border-[#D4AF37]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{option}</span>
                        {formData.situation === option && <Check size={20} className="text-[#D4AF37]" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Deine finanziellen Ziele</h4>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Monatliches verfügbares Budget *</label>
                <div className="space-y-3">
                  {['< 2.000€', '2.000€ - 4.000€', '4.000€ - 6.000€', '6.000€ - 10.000€', '> 10.000€'].map((option) => (
                    <button
                      key={option}
                      onClick={() => updateFormData('budget', option)}
                      className={`w-full p-4 border-2 rounded-xl text-left transition ${
                        formData.budget === option
                          ? 'border-[#D4AF37] bg-gradient-to-r from-[#D4AF37]/10 to-[#C5A028]/10'
                          : 'border-gray-200 hover:border-[#D4AF37]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{option}</span>
                        {formData.budget === option && <Check size={20} className="text-[#D4AF37]" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Was ist dein Hauptziel? *</label>
                <div className="space-y-3">
                  {['Kosten senken', 'Rendite erhöhen', 'Vermögen aufbauen', 'Altersvorsorge optimieren', 'Alles prüfen'].map((option) => (
                    <button
                      key={option}
                      onClick={() => updateFormData('goal', option)}
                      className={`w-full p-4 border-2 rounded-xl text-left transition ${
                        formData.goal === option
                          ? 'border-[#D4AF37] bg-gradient-to-r from-[#D4AF37]/10 to-[#C5A028]/10'
                          : 'border-gray-200 hover:border-[#D4AF37]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{option}</span>
                        {formData.goal === option && <Check size={20} className="text-[#D4AF37]" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Zeitrahmen</h4>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Wie schnell möchtest du starten? *</label>
                <div className="space-y-3">
                  {['Sofort', 'In den nächsten 2 Wochen', 'In den nächsten 4 Wochen', 'Erstmal nur Informationen'].map((option) => (
                    <button
                      key={option}
                      onClick={() => updateFormData('timeline', option)}
                      className={`w-full p-4 border-2 rounded-xl text-left transition ${
                        formData.timeline === option
                          ? 'border-[#D4AF37] bg-gradient-to-r from-[#D4AF37]/10 to-[#C5A028]/10'
                          : 'border-gray-200 hover:border-[#D4AF37]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{option}</span>
                        {formData.timeline === option && <Check size={20} className="text-[#D4AF37]" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Fast geschafft! Deine Kontaktdaten</h4>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
                  placeholder="Dein vollständiger Name"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">E-Mail *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
                  placeholder="deine@email.de"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Telefon *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
                  placeholder="0151 1234567"
                />
              </div>

              <div className="bg-gradient-to-r from-[#D4AF37]/10 to-[#C5A028]/10 p-6 rounded-xl border border-[#D4AF37]/20">
                <p className="text-gray-700">
                  Nach dem Absenden öffnet sich WhatsApp und E-Mail mit deinen Angaben. Du kannst dann direkt Kontakt aufnehmen.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t-2 border-gray-100 p-6 flex items-center justify-between rounded-b-3xl">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition"
          >
            <ArrowLeft size={20} />
            Zurück
          </button>

          <button
            onClick={nextStep}
            disabled={!isStepValid()}
            className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white px-8 py-3 rounded-full hover:from-[#C5A028] hover:to-[#B69121] transition font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {currentStep === totalSteps ? 'Anfrage absenden' : 'Weiter'}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
