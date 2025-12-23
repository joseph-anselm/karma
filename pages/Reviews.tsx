
import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { REVIEWS } from '../constants';
import { Star, MessageSquareQuote } from 'lucide-react';

const Reviews: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <SectionHeader title="Client Reviews" subtitle="What people say about the Karma experience" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-neutral-900/50 p-10 rounded-2xl border border-white/5 relative">
              <MessageSquareQuote className="absolute top-6 right-8 text-[#d4af37]/20" size={48} />
              <div className="flex items-center space-x-4 mb-6">
                <img src={review.avatar} alt={review.author} className="w-14 h-14 rounded-full border-2 border-[#d4af37]" />
                <div>
                  <h4 className="font-bold text-white text-lg">{review.author}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">{review.date}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "#d4af37" : "none"} className={i < review.rating ? "text-[#d4af37]" : "text-gray-600"} />
                ))}
              </div>
              <p className="text-gray-300 italic text-lg leading-relaxed">"{review.comment}"</p>
            </div>
          ))}
        </div>

        {/* Call to action for reviews */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex justify-center mb-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Logo.svg" alt="Google" className="h-8 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
          </div>
          <h3 className="text-2xl font-luxury mb-4">Did you have a Karma experience?</h3>
          <p className="text-gray-400 mb-8">We value your feedback. Share your story with the world and help us continue providing elite service across Dubai.</p>
          <button className="bg-transparent border border-[#d4af37] text-[#d4af37] px-8 py-3 rounded-full hover:bg-[#d4af37] hover:text-black transition-all font-bold uppercase tracking-widest text-sm">
            Leave a Google Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
