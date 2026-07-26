import React from 'react';
import SearchBar from './SearchBar';
import { SearchFilters } from '../types';

interface HeroProps {
  onSearch: (filters: SearchFilters) => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-gray-50 z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            All your car deals in one place
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Find your perfect used car at the best price. Compare deals from verified sellers across India.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <SearchBar onSearch={onSearch} />
        </div>
      </div>
    </section>
  );
};

export default Hero;