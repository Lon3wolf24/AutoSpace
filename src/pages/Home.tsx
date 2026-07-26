import React from 'react';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import { SearchFilters } from '../types';

const Home: React.FC = () => {
  const handleSearch = (filters: SearchFilters) => {
    const searchQuery = constructGoogleSearchQuery(filters);
    window.open(searchQuery, '_blank');
  };

  const constructGoogleSearchQuery = (filters: SearchFilters): string => {
    const parts = ['used'];
    
    if (filters.brand) {
      parts.push(filters.brand);
    }
    
    parts.push('cars');
    
    if (filters.maxPrice) {
      parts.push(`under ${filters.maxPrice}`);
    }
    
    if (filters.fuel && filters.fuel !== 'all') {
      parts.push(filters.fuel);
    }
    
    if (filters.transmission && filters.transmission !== 'all') {
      parts.push(filters.transmission);
    }
    
    if (filters.bodyType && filters.bodyType !== 'all') {
      parts.push(filters.bodyType);
    }
    
    if (filters.minYear && filters.maxYear) {
      parts.push(`${filters.minYear}-${filters.maxYear}`);
    } else if (filters.minYear) {
      parts.push(`after ${filters.minYear}`);
    } else if (filters.maxYear) {
      parts.push(`before ${filters.maxYear}`);
    }
    
    if (filters.location && filters.location !== 'all') {
      parts.push(`in ${filters.location}`);
    }
    
    // Add sorting parameter if specified
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-asc':
          parts.push('price low to high');
          break;
        case 'price-desc':
          parts.push('price high to low');
          break;
        case 'newest':
          parts.push('newest first');
          break;
        case 'best-deals':
          parts.push('best deals');
          break;
      }
    }
    
    const searchTerms = parts.join(' ');
    const sites = [
      'cars24.com',
      'spinny.com',
      'droom.in',
      'cardekho.com',
      'cartrade.com',
      'olx.in',
      'carwale.com'
    ].map(site => `site:${site}`).join(' OR ');
    
    return `https://www.google.com/search?q=${encodeURIComponent(`${searchTerms} ${sites}`)}`;
  };

  return (
    <>
      <Hero onSearch={handleSearch} />
      <HowItWorks />
    </>
  );
};

export default Home;