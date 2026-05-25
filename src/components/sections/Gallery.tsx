import { motion } from 'motion/react';
import banqueteImg from '../../assets/images/quinta_jardin_noche_1779750248008.png';
import piscinaImg from '../../assets/images/quinta_casa_noche_1779750231458.png';
import canchaImg from '../../assets/images/quinta_cancha_noche_1779750263761.png';
import naturalezaImg from '../../assets/images/quinta_entrada_noche_1779750279261.png';

const galleryItems = [
  {
    title: 'Jardines Amplios',
    description: 'Espacios naturales rodeados de verde y tranquilidad. Céspedes extensos perfectos para montajes con mesas, toldos y decoración de grandes dimensiones.',
    image: banqueteImg,
    aspect: 'aspect-square md:aspect-[4/3]'
  },
  {
    title: 'Piscina Elegante',
    description: 'Acogedora y sofisticada. Un espejo de agua perfecto para fotografías, cócteles al atardecer y reflejos ambientales que le dan magia a tu evento.',
    image: piscinaImg,
    aspect: 'aspect-[3/4]'
  },
  {
    title: 'Cancha Deportiva',
    description: 'Cancha polifuncional iluminada. Ideal para confraternizaciones, actividades recreativas de empresas o complementar tu fiesta con un espacio dinámico.',
    image: canchaImg,
    aspect: 'aspect-[3/4]'
  },
  {
    title: 'Naturaleza y Privacidad',
    description: 'Caminos iluminados y cuidados detalles paisajísticos. Un entorno totalmente cercado para brindarte la privacidad y seguridad que mereces.',
    image: naturalezaImg,
    aspect: 'aspect-square md:aspect-[4/3]'
  }
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-warm-white py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-champagne uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">Galería Visual</span>
            <h2 className="font-serif text-4xl md:text-5xl text-forest-900 mb-6">Conoce nuestras<br/>instalaciones.</h2>
          </div>
          <div className="text-forest-800/60 text-sm max-w-sm md:text-right">
            Explora cada rincón de Quinta Romero. Espacios diseñados expresamente para ofrecer comodidad, elegancia y versatilidad inigualable para tu próximo gran evento.
          </div>
        </div>

        <div className="columns-1 md:columns-2 gap-8 space-y-8">
          {galleryItems.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="break-inside-avoid shadow-sm overflow-hidden rounded-sm relative group bg-forest-900"
            >
              <div className={`w-full ${item.aspect} relative overflow-hidden`}>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90"
                  referrerPolicy="no-referrer"
                />
                
                {/* Text Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/20 to-transparent flex flex-col justify-end p-8 md:p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <h3 className="font-serif text-2xl text-warm-white mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h3>
                  <p className="text-warm-white/80 text-sm leading-relaxed translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
