import React from 'react';
import { Search, Filter, ExternalLink } from 'lucide-react';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
          How It Works
        </h2>
        
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-center text-lg mb-8">
            We help you search the best used car deals across top platforms using smart filters. 
            Results are powered by Google and redirected to trusted car websites.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Filter className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Select Filters</h3>
              <p className="text-gray-600">Choose your preferred brand, budget, and other specifications</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Smart Search</h3>
              <p className="text-gray-600">Our system searches across multiple trusted platforms</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <ExternalLink className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Find Deals</h3>
              <p className="text-gray-600">Get redirected to the best matching car listings</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;