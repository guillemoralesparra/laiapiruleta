import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-scroll';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', to: 'hero' },
    { name: 'Sobre mí', to: 'about' },
    { name: 'Servicios', to: 'services' },
    { name: 'Contacto', to: 'booking' }
  ];

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 max-w-6xl flex justify-between items-center">
        <Link 
          to="hero" 
          smooth={true} 
          duration={500} 
          className="text-2xl font-semibold tracking-wide text-sage-dark cursor-pointer"
        >
          Laia Ginebra
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-80}
              className="text-sage-dark hover:text-sage-light transition-colors font-medium cursor-pointer"
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="booking" 
            smooth={true} 
            duration={500} 
            offset={-80}
            className="bg-sage-dark text-cream px-6 py-2 rounded-full hover:bg-sage-light transition-all cursor-pointer font-medium"
          >
            Pedir Cita
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-sage-dark"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-cream shadow-lg py-4 px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-80}
              className="block text-sage-dark font-medium py-2 cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="booking" 
            smooth={true} 
            duration={500} 
            offset={-80}
            className="block text-center bg-sage-dark text-cream px-6 py-3 rounded-full hover:bg-sage-light transition-all cursor-pointer font-medium mt-2"
            onClick={() => setIsOpen(false)}
          >
            Pedir Cita
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
