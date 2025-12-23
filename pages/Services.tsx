
import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <SectionHeader title="Our Services" subtitle="Exceptional events tailored to your unique requirements" />
        
        <div className="space-y-24">
          {SERVICES.map((service, index) => {
            const IconComponent = (Icons as any)[service.icon];
            return (
              <div 
                key={service.id} 
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="relative group overflow-hidden rounded-2xl">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all"></div>
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <div className="flex items-center space-x-4 mb-4 text-[#d4af37]">
                    {IconComponent && <IconComponent size={32} />}
                    <span className="uppercase tracking-[0.3em] font-bold text-sm">{service.category}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-luxury mb-6 text-white">{service.title}</h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    {service.longDescription}
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {['Concept Design', 'Venue Sourcing', 'On-site Coordination', 'Vendor Management'].map((item) => (
                      <li key={item} className="flex items-center text-gray-300">
                        <Icons.Check className="text-[#d4af37] mr-2" size={18} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/contact" 
                    className="inline-block bg-gold text-black font-bold uppercase tracking-widest px-8 py-3 rounded-full hover:scale-105 transition-transform"
                  >
                    Inquire Now
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Banner */}
        <div className="mt-24 bg-gradient-to-r from-neutral-900 to-black p-12 rounded-3xl border border-[#d4af37]/20 text-center">
          <h2 className="text-3xl font-luxury mb-4">Don't see what you're looking for?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">We specialize in custom creations. Let us know your vision, and we'll build a package specifically for you.</p>
          <Link to="/contact" className="border border-[#d4af37] text-[#d4af37] px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-[#d4af37] hover:text-black transition-all">
            Start Your Custom Plan
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
