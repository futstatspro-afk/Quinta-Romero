import { motion } from 'motion/react';
import { MapPin, Navigation, Map as MapIcon, Car } from 'lucide-react';
import { Button } from '../ui/Button';

export function LocationMap() {
  return (
    <section id="location" className="bg-warm-white py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center flex-col"
          >
            <span className="text-champagne uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">Ubicación</span>
            <h2 className="font-serif text-4xl md:text-5xl text-forest-900 mb-6">Escapa del ruido.<br/>Cerca de la ciudad.</h2>
            <p className="text-forest-800/70 text-lg leading-relaxed mb-8 max-w-lg">
              Ubicada en una zona privilegiada de Santa Cruz de la Sierra. La quinta ofrece privacidad y exclusividad absolutas, manteniéndose sumamente accesible para todos sus invitados locales e internacionales.
            </p>
            
            <div className="space-y-6 mb-10 max-w-md">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-sm bg-forest-900/5 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-forest-900" />
                </div>
                <div>
                  <h4 className="font-semibold text-forest-900 text-sm tracking-wide uppercase mb-1">Coordenadas</h4>
                  <p className="text-forest-800/70 text-sm">-17.863557, -63.225199</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-sm bg-forest-900/5 flex items-center justify-center shrink-0">
                  <Car className="w-5 h-5 text-forest-900" />
                </div>
                <div>
                  <h4 className="font-semibold text-forest-900 text-sm tracking-wide uppercase mb-1">Accesibilidad</h4>
                  <p className="text-forest-800/70 text-sm">Amplio estacionamiento privado dentro de la finca para invitados y vehículos de logística.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button onClick={() => window.open(`https://maps.google.com/?q=-17.863557,-63.225199`, '_blank')}>
                <MapIcon className="w-4 h-4 mr-2" />
                Abrir en Google Maps
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full relative rounded-sm overflow-hidden aspect-square md:aspect-[4/3] shadow-lg border border-forest-900/10"
          >
            {/* Embed Google Maps */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11364.550212009214!2d-63.225199!3d-17.863557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDUxJzQ4LjgiUyA2M8KwMTMnMzAuNyJX!5e0!3m2!1sen!2sbo!4v1715000000000!5m2!1sen!2sbo" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-multiply"
            ></iframe>
            {/* Overlay to style the map slightly to match branding */}
            <div className="absolute inset-0 bg-forest-900/10 pointer-events-none"></div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
