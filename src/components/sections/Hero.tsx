import { motion } from 'motion/react';
import { Button } from '../ui/Button';
import { ArrowDown } from 'lucide-react';
import heroImg from '../../assets/images/quinta_casa_noche_1779750231458.png';

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-forest-900/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-900/60 via-transparent to-forest-900/80 z-10" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
          src={heroImg} 
          alt="Recepción de boda de lujo al atardecer en la quinta privada Romero" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 mt-16 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="text-champagne uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
            Quinta Romero • Santa Cruz
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-7xl text-warm-white leading-tight mb-4 drop-shadow-lg">
            El lugar perfecto <br className="hidden md:block" />
            <span className="italic text-champagne-light">para tus mejores momentos <span className="text-warm-white font-sans text-4xl">♡</span></span>
          </h1>
          <div className="text-warm-white/90 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto drop-shadow-md">
            <span className="tracking-[0.2em] uppercase text-sm font-semibold">Celebra • Disfruta • Recuerda</span><br/>
            <span className="font-serif italic text-champagne text-2xl mt-2 block">Nosotros hacemos el resto</span>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={() => window.location.href = '#contact'}>
              Reserva tu Fecha
            </Button>
            <Button variant="outline" size="lg" className="border-warm-white text-warm-white hover:bg-warm-white hover:text-forest-900" onClick={() => window.location.href = '#experience'}>
              Explora la Finca
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center justify-center text-warm-white/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest mb-4">Descubrir</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-5 h-5 text-champagne" />
        </motion.div>
      </motion.div>
    </section>
  );
}
