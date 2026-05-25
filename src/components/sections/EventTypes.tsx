import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import heroWeddingImg from '../../assets/images/quinta_jardin_noche_1779750248008.png';
import cocktailImg from '../../assets/images/quinta_casa_noche_1779750231458.png';
import canchaImg from '../../assets/images/quinta_cancha_noche_1779750263761.png';

const events = [
  {
    title: 'Bodas Exclusivas',
    description: 'Da el "Sí, quiero" rodeado de un entorno frondoso y tropical, seguido de una recepción cinematográfica al atardecer de la que tus invitados hablarán durante años.',
    image: heroWeddingImg,
  },
  {
    title: 'Cumpleaños y Celebraciones',
    description: 'Festeja de manera inolvidable. Desde quinceañeras hasta fiestas infantiles o cumpleaños de adultos, nuestros espacios se adaptan a tu estilo.',
    image: cocktailImg,
  },
  {
    title: 'Confraternizaciones y Fraternidades',
    description: 'El espacio perfecto para reuniones con tu fraternidad, grupo de amigos o retiros corporativos. Disfruta de la casa amplia, piscina y cancha.',
    image: canchaImg,
  }
];

export function EventTypes() {
  return (
    <section id="events" className="bg-beige text-forest-900 py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-champagne-light uppercase tracking-[0.2em] text-xs font-semibold mb-4 block text-forest-700">Experiencias a Medida</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-forest-900">Tu visión, elevada.</h2>
          <p className="text-forest-800/70 text-lg leading-relaxed">
            Cada evento relata una historia única. Nuestra propiedad actúa como un lienzo en blanco de lujo a la espera de ser transformado por tu imaginación y planificadores expertos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div 
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`flex flex-col h-full rounded-sm overflow-hidden shadow-sm`}
            >
              <div className="w-full relative h-64 md:h-80 overflow-hidden group bg-forest-900">
                <img 
                  src={event.image}
                  alt={event.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-warm-white p-8 md:p-10 flex flex-col flex-grow border border-forest-900/5 border-t-0">
                <h3 className="font-serif text-2xl mb-4 text-forest-900">{event.title}</h3>
                <p className="text-forest-800/70 text-sm leading-relaxed mb-8 flex-grow">
                  {event.description}
                </p>
                <div className="mt-auto">
                  <a href="#contact" className="inline-flex items-center text-xs uppercase tracking-widest font-semibold text-champagne hover:text-forest-900 transition-colors group">
                    Consultar Disponibilidad
                    <ArrowRight className="w-4 h-4 ml-2 transform transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
