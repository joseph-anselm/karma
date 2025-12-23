
import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, light = false }) => {
  return (
    <div className="text-center mb-16 px-4">
      <h2 className={`text-3xl md:text-5xl font-luxury mb-4 ${light ? 'text-white' : 'gold-gradient'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-sm md:text-base uppercase tracking-widest max-w-2xl mx-auto ${light ? 'text-white/70' : 'text-gray-400'}`}>
          {subtitle}
        </p>
      )}
      <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
    </div>
  );
};

export default SectionHeader;
