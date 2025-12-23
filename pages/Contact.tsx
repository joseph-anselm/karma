
import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { CONTACT_INFO } from '../constants';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for reaching out! Our event specialists will contact you shortly.');
  };

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <SectionHeader title="Contact Us" subtitle="Let's start planning your next masterpiece" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Details */}
          <div>
            <h3 className="text-3xl font-luxury mb-8 text-white">Get in Touch</h3>
            <p className="text-gray-400 mb-12 text-lg">
              Whether you have a fully formed concept or just the spark of an idea, our team is ready to bring it to life in Dubai.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="bg-neutral-900 p-4 rounded-xl border border-white/5 group-hover:border-[#d4af37]/50 transition-colors">
                  <Phone className="text-[#d4af37]" size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-500 font-bold mb-1">Phone</h4>
                  <p className="text-xl text-white font-medium">{CONTACT_INFO.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6 group">
                <div className="bg-neutral-900 p-4 rounded-xl border border-white/5 group-hover:border-[#d4af37]/50 transition-colors">
                  <Mail className="text-[#d4af37]" size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-500 font-bold mb-1">Email</h4>
                  <p className="text-xl text-white font-medium">{CONTACT_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-neutral-900 p-4 rounded-xl border border-white/5 group-hover:border-[#d4af37]/50 transition-colors">
                  <MapPin className="text-[#d4af37]" size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-500 font-bold mb-1">Address</h4>
                  <p className="text-xl text-white font-medium">{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-neutral-900 p-4 rounded-xl border border-white/5 group-hover:border-[#d4af37]/50 transition-colors">
                  <Clock className="text-[#d4af37]" size={24} />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gray-500 font-bold mb-1">Operating Hours</h4>
                  <p className="text-xl text-white font-medium">{CONTACT_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a 
                href={CONTACT_INFO.whatsapp} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center space-x-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform"
              >
                <MessageCircle size={24} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-neutral-900 p-8 md:p-12 rounded-3xl border border-white/5">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Full Name</label>
                  <input required type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37] transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Email Address</label>
                  <input required type="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37] transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Phone Number</label>
                  <input required type="tel" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37] transition-colors" placeholder="+971..." />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Event Type</label>
                  <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37] transition-colors appearance-none">
                    <option>Luxury Party</option>
                    <option>Corporate Event</option>
                    <option>Nightlife Experience</option>
                    <option>Custom Package</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Message</label>
                <textarea required rows={5} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#d4af37] transition-colors" placeholder="Tell us about your vision..."></textarea>
              </div>
              <button type="submit" className="w-full bg-gold text-black font-bold uppercase tracking-widest py-4 rounded-lg flex items-center justify-center space-x-2 hover:scale-[1.02] transition-transform">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-24 h-[450px] rounded-3xl overflow-hidden border border-white/5 relative grayscale hover:grayscale-0 transition-all duration-700">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178524451703!2d55.27050517538183!3d25.197201877712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f4334adcc62f7%3A0x6d88b0f44923f03b!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1714150000000!5m2!1sen!2sae" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
