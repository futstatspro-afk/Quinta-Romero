import { motion } from 'motion/react';
import aerialImg from '../../assets/images/quinta_jardin_noche_1779750248008.png';
import poolsideImg from '../../assets/images/quinta_casa_noche_1779750231458.png';

export function VenueExperience() {
  return (
    <section id="experience" className="bg-warm-white py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center mb-24 lg:mb-32">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="aspect-[4/5] md:aspect-square lg:aspect-[4/5] overflow-hidden rounded-sm relative z-10 w-full max-w-md mx-auto lg:max-w-none">
              <img 
                src={aerialImg} 
                alt="Vista amplia de los jardines de la finca" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-4 md:-right-10 w-48 aspect-square border translate-z-0 border-champagne z-0 hidden md:block" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center flex-col"
          >
            <span className="text-champagne uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">La Finca</span>
            <h2 className="font-serif text-4xl md:text-5xl text-forest-900 mb-6">Un santuario diseñado<br/>para tu visión.</h2>
            <p className="text-forest-800/70 text-lg leading-relaxed mb-8 max-w-lg">
              Con el exuberante paisaje tropical como telón de fondo, nuestra quinta trasciende los espacios de eventos convencionales. Con amplios jardines abiertos, una majestuosa arquitectura residencial y espacios al aire libre cuidadosamente divididos, el lugar se adapta a la perfección tanto a grandes celebraciones como a retiros íntimos y exclusivos.
            </p>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 max-w-md border-t border-forest-900/10 pt-8 mt-4">
              <div>
                <h4 className="font-serif text-xl text-forest-900 mb-2 uppercase text-sm tracking-widest">Casa Amplia</h4>
                <p className="text-sm text-forest-800/60 font-medium">Cómoda, elegante y totalmente equipada.</p>
              </div>
              <div>
                <h4 className="font-serif text-xl text-forest-900 mb-2 uppercase text-sm tracking-widest">Espacios Naturales</h4>
                <p className="text-sm text-forest-800/60 font-medium">Rodeados de verde y tranquilidad.</p>
              </div>
            </div>
          </motion.div>
          
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex justify-center flex-col"
          >
            <span className="text-champagne uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">Ambiente Inmersivo</span>
            <h2 className="font-serif text-4xl md:text-5xl text-forest-900 mb-6">Tu evento,<br/><span className="italic">inolvidable</span> ♡</h2>
            <p className="text-forest-800/70 text-lg leading-relaxed mb-8 max-w-lg">
              A medida que se acerca la luz del atardecer, la finca se transforma. Una iluminación cálida y personalizada resalta los detalles arquitectónicos, mientras que la espléndida zona de la piscina se convierte en un espejo perfecto para fotos y reflejos ambientales.
            </p>
            <ul className="space-y-4 max-w-md">
              <li className="flex items-start gap-4 text-forest-800">
                <span className="w-1.5 h-1.5 rounded-full bg-champagne mt-2 shrink-0"></span>
                <span><strong className="uppercase tracking-widest text-xs">Capacidad:</strong><br/> Para eventos íntimos o grandes celebraciones.</span>
              </li>
              <li className="flex items-start gap-4 text-forest-800">
                <span className="w-1.5 h-1.5 rounded-full bg-champagne mt-2 shrink-0"></span>
                <span><strong className="uppercase tracking-widest text-xs">Privacidad y Seguridad:</strong><br/> Para que solo te preocupes por disfrutar.</span>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-sm relative z-10 w-full shadow-2xl">
              <img 
                src={poolsideImg} 
                alt="Evento de lujo nocturno junto a la piscina" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
