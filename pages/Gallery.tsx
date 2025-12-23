
import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { GALLERY } from '../constants';
import { X } from 'lucide-react';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Luxury' | 'Corporate' | 'Nightlife'>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = filter === 'All' ? GALLERY : GALLERY.filter(item => item.category === filter);

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <SectionHeader title="Our Portfolio" subtitle="A visual journey through our most iconic events" />
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All', 'Luxury', 'Corporate', 'Nightlife'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-8 py-2 rounded-full border transition-all uppercase tracking-widest text-xs font-bold ${
                filter === cat 
                ? 'bg-[#d4af37] border-[#d4af37] text-black' 
                : 'border-white/20 text-white hover:border-[#d4af37]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="group relative h-80 overflow-hidden rounded-xl cursor-pointer"
              onClick={() => setSelectedImage(item.imageUrl)}
            >
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center p-6 text-center">
                <span className="text-[#d4af37] uppercase text-xs tracking-widest font-bold mb-2">{item.category}</span>
                <h4 className="text-xl font-luxury text-white">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Mock */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4">
          <button className="absolute top-8 right-8 text-white hover:text-[#d4af37]" onClick={() => setSelectedImage(null)}>
            <X size={40} />
          </button>
          <img src={selectedImage} alt="Fullscreen View" className="max-w-full max-h-[85vh] object-contain rounded-lg" />
        </div>
      )}
    </div>
  );
};

export default Gallery;
