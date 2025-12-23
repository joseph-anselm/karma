
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, Twitter, ArrowUp } from 'lucide-react';
import { NavItems, CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-3xl font-luxury gold-gradient font-bold tracking-widest">KARMA</span>
              <span className="text-xs tracking-[0.3em] uppercase font-light text-white/70 -mt-1">Events</span>
            </Link>
            <p className="text-gray-500 leading-relaxed">
              Dubai's boutique event management firm specialized in luxury, nightlife, and corporate experiences. Bringing your vision to life with precision.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Facebook, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#d4af37] hover:border-[#d4af37] transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-luxury text-xl mb-8">Navigation</h4>
            <ul className="space-y-4">
              {NavItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-500 hover:text-[#d4af37] transition-colors uppercase text-xs tracking-widest font-bold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Col */}
          <div>
            <h4 className="text-white font-luxury text-xl mb-8">Our Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-500 hover:text-[#d4af37] transition-colors text-sm">Luxury Planning</Link></li>
              <li><Link to="/services" className="text-gray-500 hover:text-[#d4af37] transition-colors text-sm">Nightlife & Clubs</Link></li>
              <li><Link to="/services" className="text-gray-500 hover:text-[#d4af37] transition-colors text-sm">Corporate Events</Link></li>
              <li><Link to="/services" className="text-gray-500 hover:text-[#d4af37] transition-colors text-sm">Private Parties</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-luxury text-xl mb-8">Reach Us</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-start space-x-3">
                <span className="text-[#d4af37]">Add:</span>
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-[#d4af37]">Tel:</span>
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-[#d4af37]">Mail:</span>
                <span>{CONTACT_INFO.email}</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-[#d4af37]">Hours:</span>
                <span>{CONTACT_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-gray-600 text-xs tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Karma Events Dubai. All Rights Reserved.
          </p>
          <button 
            onClick={scrollToTop} 
            className="group flex items-center space-x-2 text-gray-500 hover:text-white transition-colors"
          >
            <span className="text-xs uppercase tracking-widest font-bold">Back to Top</span>
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-black transition-all">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
