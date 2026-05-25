import { motion } from 'motion/react';
import { MessageCircle, Calendar } from 'lucide-react';
import { Button } from '../ui/Button';

export function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-forest-900 text-warm-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] mix-blend-overlay"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-4xl text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <span className="text-champagne uppercase tracking-[0.2em] text-xs font-semibold mb-6 block">Reserva</span>
          <h2 className="font-serif text-5xl md:text-6xl mb-8 leading-tight">
            Asegura la fecha en <br className="hidden md:block"/>nuestro calendario.
          </h2>
          <p className="text-warm-white/70 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto font-light">
            Debido a nuestro compromiso con la exclusividad y el impecable mantenimiento de la propiedad, organizamos un número estrictamente limitado de eventos premium por temporada. 
          </p>

          <div className="bg-warm-white text-forest-900 p-8 md:p-12 rounded-sm shadow-2xl max-w-2xl mx-auto text-left">
            <h3 className="font-serif text-2xl mb-6 text-center">Consultar Disponibilidad</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-forest-900/60 mb-2">Nombre</label>
                  <input type="text" className="w-full bg-stone/50 border border-forest-900/10 rounded-sm px-4 py-3 focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-forest-900/60 mb-2">Apellidos</label>
                  <input type="text" className="w-full bg-stone/50 border border-forest-900/10 rounded-sm px-4 py-3 focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-colors" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-forest-900/60 mb-2">Fecha del Evento (Aprox.)</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-forest-900/40" />
                    <input type="date" className="w-full bg-stone/50 border border-forest-900/10 rounded-sm pl-10 pr-4 py-3 focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-colors text-forest-900/80" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-forest-900/60 mb-2">Tipo de Evento</label>
                  <select className="w-full bg-stone/50 border border-forest-900/10 rounded-sm px-4 py-3 focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-colors text-forest-900/80 appearance-none">
                    <option>Boda</option>
                    <option>Cumpleaños</option>
                    <option>Confraternización / Fraternidad</option>
                    <option>Otro evento social</option>
                  </select>
                </div>
              </div>
              
              <div>
                <Button type="submit" className="w-full h-14 text-sm mt-4">
                  Solicitar Información
                </Button>
              </div>
            </form>

            <div className="mt-8 pt-8 border-t border-forest-900/10 flex flex-col items-center">
              <p className="text-xs uppercase tracking-widest font-semibold text-forest-900/40 mb-4">O reserva tu fecha directamente</p>
              <Button variant="secondary" className="w-full md:w-auto h-14" onClick={() => window.open('https://wa.me/59167732209', '_blank')}>
                <MessageCircle className="w-5 h-5 mr-3" />
                Reservar con un Asesor (67732209)
              </Button>
            </div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
}
