
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { SERVICES, REVIEWS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Event" 
            className="w-full h-full object-cover brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-8xl font-luxury mb-6 leading-tight animate-fade-in">
            Luxury Events,<br />
            <span className="gold-gradient">Unforgettable</span> Experiences
          </h1>
          <p className="text-lg md:text-2xl text-white/80 font-light mb-10 tracking-wide max-w-3xl mx-auto">
            Dubai's premier destination for high-end event management, luxury parties, and elite nightlife.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/contact" className="w-full sm:w-auto bg-gold text-black font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:scale-105 transition-transform neon-glow">
              Book Your Event
            </Link>
            <Link to="/gallery" className="w-full sm:w-auto border border-white/30 text-white font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:bg-white/10 transition-colors">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800" alt="About Karma" className="rounded-lg shadow-2xl" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gold rounded-lg p-6 text-black hidden md:block">
              <span className="text-4xl font-luxury font-bold block">10+</span>
              <span className="text-xs uppercase font-bold tracking-widest">Years of Excellence in Dubai</span>
            </div>
          </div>
          <div>
            <h3 className="text-xl uppercase tracking-[0.3em] text-[#d4af37] mb-4">Welcome to Karma</h3>
            <h2 className="text-4xl md:text-5xl font-luxury mb-8">Crafting Moments of Pure Sophistication</h2>
            <p className="text-gray-400 mb-6 leading-relaxed text-lg">
              Located in the heart of Dubai, Karma Events has established itself as a leader in premium event planning. We specialize in transforming visions into reality with unmatched creativity and attention to detail.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Whether it's a high-stakes corporate gathering or an exclusive nightlife experience, our team of experts ensures every detail is executed with precision.
            </p>
            <Link to="/about" className="inline-flex items-center text-[#d4af37] font-bold uppercase tracking-widest hover:translate-x-2 transition-transform">
              Learn More About Us <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-24 bg-black/50">
        <div className="container mx-auto px-4">
          <SectionHeader title="Our Services" subtitle="Tailored experiences for every occasion" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <Link 
                key={service.id} 
                to="/services" 
                className="group relative h-[400px] overflow-hidden rounded-xl bg-neutral-900 flex items-end p-6 border border-white/5 hover:border-[#d4af37]/30 transition-all"
              >
                <div className="absolute inset-0 z-0">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                </div>
                <div className="relative z-10">
                  <h4 className="text-2xl font-luxury mb-2 text-white group-hover:text-[#d4af37] transition-colors">{service.title}</h4>
                  <p className="text-gray-400 text-sm line-clamp-2">{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Reviews Section */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <SectionHeader title="Client Impressions" subtitle="Our reputation speaks for itself" />
          <div className="flex justify-center items-center mb-12">
            <div className="flex items-center space-x-2 bg-neutral-900/50 px-6 py-3 rounded-full border border-white/10">
              <span className="text-3xl font-bold text-[#d4af37]">4.8</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < 4 ? "#d4af37" : "none"} className={i < 4 ? "text-[#d4af37]" : "text-gray-600"} />
                ))}
              </div>
              <span className="text-gray-400 ml-2">Based on 21 Google Reviews</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-neutral-900 p-8 rounded-2xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Star size={80} fill="#d4af37" />
                </div>
                <div className="flex items-center space-x-4 mb-6">
                  <img src={review.avatar} alt={review.author} className="w-12 h-12 rounded-full border border-gold" />
                  <div>
                    <h5 className="font-bold text-white">{review.author}</h5>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">{review.date}</p>
                  </div>
                </div>
                <p className="text-gray-400 italic mb-4 leading-relaxed">"{review.comment}"</p>
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#d4af37" className="text-[#d4af37]" />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/reviews" className="bg-transparent border border-[#d4af37] text-[#d4af37] px-8 py-3 rounded-full hover:bg-[#d4af37] hover:text-black transition-all font-bold uppercase tracking-widest text-sm">
              View All Testimonials
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
