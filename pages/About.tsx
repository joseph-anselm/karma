
import React from 'react';
import SectionHeader from '../components/SectionHeader';

const About: React.FC = () => {
  return (
    <div className="pt-32">
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionHeader title="About Karma Events" subtitle="The Art of Luxury Planning" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="order-2 lg:order-1">
              <h3 className="text-3xl font-luxury mb-6 text-white">Our Story</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Founded in Dubai, Karma Events emerged from a passion for creating high-energy, sophisticated social experiences. In a city where luxury is the standard, we set out to redefine what "luxury" means—moving beyond the material and focusing on the emotional impact of an event.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Over the past decade, we have curated hundreds of unique events, ranging from private celebrity birthday bashes to major corporate summits. Our deep roots in Dubai’s nightlife scene give us an edge in entertainment, while our meticulous planning ensures every event is a professional masterpiece.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <img src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1200" alt="Event Setting" className="rounded-2xl shadow-2xl border border-white/5" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-neutral-900/50 p-10 rounded-2xl border border-white/5 text-center">
              <h4 className="text-2xl font-luxury mb-4 text-[#d4af37]">Vision</h4>
              <p className="text-gray-400">To be the global benchmark for creative and luxury event management, representing the spirit of Dubai.</p>
            </div>
            <div className="bg-neutral-900/50 p-10 rounded-2xl border border-white/5 text-center">
              <h4 className="text-2xl font-luxury mb-4 text-[#d4af37]">Mission</h4>
              <p className="text-gray-400">To create unforgettable moments through seamless planning, innovative design, and high-energy entertainment.</p>
            </div>
            <div className="bg-neutral-900/50 p-10 rounded-2xl border border-white/5 text-center">
              <h4 className="text-2xl font-luxury mb-4 text-[#d4af37]">Values</h4>
              <p className="text-gray-400">Precision, Creativity, and an unwavering commitment to our clients' satisfaction above all else.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Stats */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <span className="text-5xl md:text-6xl font-luxury gold-gradient block font-bold mb-2">500+</span>
            <span className="text-sm uppercase tracking-widest text-gray-500 font-bold">Events Managed</span>
          </div>
          <div>
            <span className="text-5xl md:text-6xl font-luxury gold-gradient block font-bold mb-2">10k+</span>
            <span className="text-sm uppercase tracking-widest text-gray-500 font-bold">Happy Guests</span>
          </div>
          <div>
            <span className="text-5xl md:text-6xl font-luxury gold-gradient block font-bold mb-2">24/7</span>
            <span className="text-sm uppercase tracking-widest text-gray-500 font-bold">Expert Support</span>
          </div>
          <div>
            <span className="text-5xl md:text-6xl font-luxury gold-gradient block font-bold mb-2">150+</span>
            <span className="text-sm uppercase tracking-widest text-gray-500 font-bold">Top Venues</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
