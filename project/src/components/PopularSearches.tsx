import React from 'react';
import { Search } from 'lucide-react';
import { PopularSearch } from '../types';
import { formatNumber } from '../utils/formatters';

interface PopularSearchesProps {
  searches: PopularSearch[];
}

const PopularSearches: React.FC<PopularSearchesProps> = ({ searches }) => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
          Popular Searches
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {searches.map(search => (
            <a
              key={search.id}
              href="#"
              className="bg-white rounded-lg shadow-sm p-4 flex items-center hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3 flex-shrink-0">
                <Search size={20} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-800">{search.label}</h3>
                <p className="text-gray-500 text-sm">
                  {formatNumber(search.count)} results
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularSearches;