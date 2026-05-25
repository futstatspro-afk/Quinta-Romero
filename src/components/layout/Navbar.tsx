import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MapPin } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experiencia', href: '#experience' },
    { name: 'Eventos', href: '#events' },
    { name: 'Galería', href: '#gallery' },
    { name: 'Ubicación', href: '#location' },
    { name: 'Preguntas Frecuentes', href: '#faq' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        isScrolled ? "bg-warm-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#" className="flex-shrink-0 z-50">
          <h1 className={cn(
            "font-serif text-2xl tracking-wide",
            isScrolled ? "text-forest-900" : "text-warm-white"
          )}>
            Quinta Romero<span className="text-champagne">.</span>
          </h1>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "text-sm uppercase tracking-widest font-medium transition-colors hover:text-champagne",
                isScrolled ? "text-forest-900/80" : "text-warm-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Action */}
        <div className="hidden md:flex items-center gap-4">
          <Button 
            variant={isScrolled ? "primary" : "secondary"} 
            size="sm"
            onClick={() => window.open('https://wa.me/59167732209', '_blank')}
          >
            Reserva tu Fecha
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="text-forest-900 w-6 h-6" />
          ) : (
            <Menu className={cn("w-6 h-6", isScrolled ? "text-forest-900" : "text-warm-white")} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-warm-white flex flex-col items-center justify-center gap-8 z-40"
          >
            <div className="flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="font-serif text-2xl text-forest-900 hover:text-champagne transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4 w-64">
              <Button onClick={() => { setMobileMenuOpen(false); window.open('https://wa.me/59167732209', '_blank'); }}>
                Reserva tu Fecha
              </Button>
              <div className="flex items-center justify-center gap-2 text-forest-900/60 text-sm mt-4">
                <MapPin className="w-4 h-4" />
                <span>Santa Cruz de la Sierra, BO</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
