import { Instagram, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-forest-900 text-warm-white pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          <div className="md:col-span-1 border-b border-warm-white/10 pb-8 md:border-0 md:pb-0">
            <h2 className="font-serif text-3xl mb-4">Quinta Romero<span className="text-champagne">.</span></h2>
            <p className="text-warm-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Una exclusiva finca privada de lujo diseñada para bodas inolvidables, retiros corporativos y eventos sociales de primer nivel.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-warm-white/5 flex items-center justify-center hover:bg-champagne hover:text-forest-900 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="uppercase tracking-widest text-xs font-semibold mb-6 text-warm-white/40">Consultas</h3>
            <ul className="space-y-4 text-warm-white/80 text-sm">
              <li>
                <a href="https://wa.me/59167732209" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-champagne transition-colors">
                  <Phone className="w-4 h-4 text-champagne" />
                  +591 677 32209
                </a>
              </li>
              <li>
                <a href="mailto:benjaminromeroperez997@gmail.com" className="flex items-center gap-3 hover:text-champagne transition-colors">
                  <Mail className="w-4 h-4 text-champagne" />
                  benjaminromeroperez997@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="uppercase tracking-widest text-xs font-semibold mb-6 text-warm-white/40">Ubicación</h3>
            <ul className="space-y-4 text-warm-white/80 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Santa Cruz de la Sierra<br />
                  Bolivia<br />
                  <a href="#location" className="text-champagne hover:underline mt-1 inline-block">Ver Mapa</a>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="uppercase tracking-widest text-xs font-semibold mb-6 text-warm-white/40">Enlaces Rápidos</h3>
            <ul className="space-y-3 text-warm-white/80 text-sm">
              <li><a href="#experience" className="hover:text-champagne transition-colors">La Experiencia</a></li>
              <li><a href="#events" className="hover:text-champagne transition-colors">Tipos de Eventos</a></li>
              <li><a href="#gallery" className="hover:text-champagne transition-colors">Galería</a></li>
              <li><a href="#faq" className="hover:text-champagne transition-colors">Preguntas Frecuentes</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-warm-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-warm-white/40 text-xs text-center md:text-left">
            © {new Date().getFullYear()} Quinta Romero Eventos de Lujo. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6 text-xs text-warm-white/40">
            <a href="#" className="hover:text-warm-white">Política de Privacidad</a>
            <a href="#" className="hover:text-warm-white">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
