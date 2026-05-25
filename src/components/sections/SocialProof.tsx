import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function SocialProof() {
  return (
    <section className="bg-forest-900 text-warm-white py-24 border-y border-forest-800 relative z-10 w-full overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 text-center divide-x divide-forest-800 pb-16 border-b border-forest-800">
          <div>
            <div className="text-4xl md:text-5xl font-serif text-champagne mb-2">5+</div>
            <div className="text-xs uppercase tracking-widest text-warm-white/60">Hectáreas de Jardín</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-serif text-champagne mb-2">200+</div>
            <div className="text-xs uppercase tracking-widest text-warm-white/60">Capacidad Invitados</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-serif text-champagne mb-2">15 min</div>
            <div className="text-xs uppercase tracking-widest text-warm-white/60">Al Centro Ciudad</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-serif text-champagne mb-2">100%</div>
            <div className="text-xs uppercase tracking-widest text-warm-white/60">Privacidad Garantizada</div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex justify-center gap-1 mb-8 text-champagne">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <blockquote className="font-serif text-2xl md:text-4xl leading-relaxed text-warm-white mb-8">
            "Quinta Romero nos brindó un escenario absolutamente impresionante para nuestra boda. La transición de la ceremonia en el exuberante jardín por la tarde a la recepción nocturna iluminada junto a la piscina fue pura magia. Nuestros invitados quedaron maravillados."
          </blockquote>
          <div className="text-sm font-sans uppercase tracking-[0.2em] text-champagne-light">
            — Sofía y Mateo, Boda Destacada
          </div>
        </motion.div>
      </div>
    </section>
  );
}
