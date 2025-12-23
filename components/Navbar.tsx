
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NavItems } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link to="/" className="flex flex-col items-center">
          <span className="text-2xl md:text-3xl font-luxury gold-gradient font-bold tracking-widest">KARMA</span>
          <span className="text-[10px] md:text-[12px] tracking-[0.3em] uppercase font-light text-white/70 -mt-1">Events</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          {NavItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm uppercase tracking-widest font-medium transition-colors hover:text-[#d4af37] ${location.pathname === item.path ? 'text-[#d4af37]' : 'text-white'}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-gold px-6 py-2.5 rounded-full text-black font-bold uppercase text-xs tracking-widest hover:scale-105 transition-transform"
          >
            Book Your Event
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-black z-40 flex flex-col items-center justify-center transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button className="absolute top-8 right-8 text-white" onClick={() => setIsOpen(false)}>
          <X size={32} />
        </button>
        <div className="flex flex-col space-y-8 items-center">
          {NavItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-2xl uppercase tracking-[0.2em] font-luxury text-white hover:text-[#d4af37]"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="mt-4 bg-gold px-8 py-3 rounded-full text-black font-bold uppercase tracking-widest"
            onClick={() => setIsOpen(false)}
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
