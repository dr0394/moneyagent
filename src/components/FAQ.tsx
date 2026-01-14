import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Wie garantiert ihr mindestens 10.000€ Ersparnis?',
      answer: 'Wir haben über 15 Jahre Erfahrung und wissen genau, wo versteckte Kosten lauern. Durch detaillierte Analyse deiner Verträge, Versicherungen und Investments finden wir garantiert Optimierungspotenzial. Sollten wir keine 10.000€ für dich rausholen, zahlst du kein Honorar.'
    },
    {
      question: 'Was kostet eure Beratung?',
      answer: 'Unsere Erstanalyse ist komplett kostenlos. Du zahlst nur ein Erfolgshonorar, wenn wir tatsächlich Einsparungen für dich erzielen. Dieses Honorar ist ein kleiner Prozentsatz der Ersparnis, die du realisierst - du profitierst also immer deutlich mehr als du zahlst.'
    },
    {
      question: 'Wie lange dauert der Optimierungsprozess?',
      answer: 'Die Erstanalyse führen wir innerhalb von 2-3 Werktagen durch. Die Umsetzung der Optimierungen dauert je nach Komplexität 2-6 Wochen. In dieser Zeit kümmern wir uns um alle Formalitäten, Kündigungen und Neuabschlüsse.'
    },
    {
      question: 'Muss ich meine ganzen Unterlagen zusammensuchen?',
      answer: 'Nein, das ist nicht nötig. In unserem Erstgespräch besprechen wir, welche Unterlagen relevant sind. Viele Informationen können wir auch direkt bei deinen Anbietern anfragen. Wir machen dir den Prozess so einfach wie möglich.'
    },
    {
      question: 'Seid ihr unabhängig oder vermittelt ihr Produkte?',
      answer: 'Wir sind komplett unabhängig und an keine Produktanbieter gebunden. Unser Fokus liegt auf deinem Vorteil, nicht auf Provisionen. Wir analysieren objektiv und empfehlen nur, was wirklich Sinn macht.'
    },
    {
      question: 'Was passiert nach der Optimierung?',
      answer: 'Du erhältst eine langfristige Betreuung. Wir überprüfen regelmäßig, ob weitere Optimierungen möglich sind und informieren dich proaktiv über Änderungen am Markt, die für dich relevant sein könnten.'
    },
    {
      question: 'Für wen lohnt sich eure Dienstleistung?',
      answer: 'Für jeden, der Versicherungen, Investments oder Finanzprodukte hat. Besonders profitieren Angestellte, Selbstständige und Familien mit mehreren Verträgen. Wenn du mehr als 2.000€ monatlich verdienst, finden wir garantiert Optimierungspotenzial.'
    },
    {
      question: 'Kann ich kündigen oder bin ich langfristig gebunden?',
      answer: 'Du gehst keine langfristige Bindung ein. Nach der Optimierung kannst du jederzeit entscheiden, ob du unsere laufende Betreuung weiter nutzen möchtest. Es gibt keine Mindestvertragslaufzeit.'
    }
  ];

  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Häufig gestellte <span className="text-[#D4AF37]">Fragen</span>
          </h2>
          <p className="text-xl text-gray-600">
            Hier findest du Antworten auf die wichtigsten Fragen. Ist deine Frage nicht dabei? Ruf uns einfach an!
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition text-left"
              >
                <span className="font-semibold text-gray-900 text-lg">{faq.question}</span>
                <ChevronDown
                  size={24}
                  className={`text-[#00A86B] transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-5 bg-white">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
