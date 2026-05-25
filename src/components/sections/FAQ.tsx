import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

const faqs = [
  {
    question: "¿Cuál es la capacidad máxima para un evento?",
    answer: "La finca puede acoger cómodamente a más de 300 invitados para una recepción al aire libre utilizando nuestros grandes jardines. Para configuraciones estructuradas o con grandes carpas, recomendamos consultar de cerca con su organizador para optimizar el plano."
  },
  {
    question: "¿Hay estacionamiento disponible en el lugar?",
    answer: "Sí, contamos con un área de estacionamiento privado amplio y seguro dentro de la propiedad que puede manejar grandes volúmenes de vehículos, además de unidades logísticas de catering y decorados."
  },
  {
    question: "¿Podemos contratar nuestro propio catering y decoradores?",
    answer: "Por supuesto. Nosotros ofrecemos el lujoso lienzo en blanco; eres libre de traer a los planificadores, decoradores y servicios de catering que prefieras. También disponemos de una lista de proveedores premium recomendados en Santa Cruz."
  },
  {
    question: "¿Hasta qué hora puede durar nuestro evento?",
    answer: "Al ser una finca privada exclusiva, ofrecemos mayor flexibilidad, respetando naturalmente las normativas municipales de ruido. Por norma general, los eventos nocturnos pueden extenderse hasta las 2:00 AM, aunque se pueden discutir horarios específicos al realizar la reserva."
  },
  {
    question: "¿Cuál es la política para imprevistos climáticos?",
    answer: "Recomendamos encarecidamente alquilar una carpa o domo de estructura transparente para grandes eventos en determinadas temporadas. La propiedad ofrece terrenos amplios y planos expresamente concebidos para instalaciones de carpas de lujo."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-stone py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-champagne uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">Información</span>
          <h2 className="font-serif text-4xl md:text-5xl text-forest-900 mb-6">Preguntas Frecuentes</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index} 
                className={cn(
                  "border border-forest-900/10 rounded-sm bg-warm-white transition-colors duration-300",
                  isOpen ? "shadow-md" : "hover:bg-warm-white/60"
                )}
              >
                <button
                  className="w-full text-left px-6 py-6 md:px-8 md:py-8 flex justify-between items-center focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-serif text-lg md:text-xl text-forest-900 font-medium pr-8">{faq.question}</span>
                  <ChevronDown 
                    className={cn(
                      "w-5 h-5 text-champagne shrink-0 transition-transform duration-500",
                      isOpen && "rotate-180"
                    )} 
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 text-forest-800/70 text-sm md:text-base leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
