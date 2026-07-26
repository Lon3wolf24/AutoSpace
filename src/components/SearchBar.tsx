import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import Button from './ui/Button';
import { SearchFilters, SortOption } from '../types';
import {
  brandOptions,
  locationOptions,
  fuelOptions,
  transmissionOptions,
  bodyTypeOptions,
  sortOptions
} from '../data/filters';

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [filters, setFilters] = useState<SearchFilters>({});
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ ...filters, sortBy });
  };
  
  const toggleAdvanced = () => {
    setIsAdvancedOpen(!isAdvancedOpen);
  };
  
  return (
    <div className="w-full bg-white rounded-lg shadow-md p-4 md:p-6">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">
              Brand
            </label>
            <select
              id="brand"
              name="brand"
              value={filters.brand || ''}
              onChange={handleInputChange}
              className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Brands</option>
              {brandOptions.map(option => (
                option.value !== 'all' && (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                )
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700 mb-1">
              Budget (₹)
            </label>
            <input
              type="number"
              id="maxPrice"
              name="maxPrice"
              value={filters.maxPrice || ''}
              onChange={handleInputChange}
              placeholder="Maximum budget"
              className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <select
              id="location"
              name="location"
              value={filters.location || ''}
              onChange={handleInputChange}
              className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Locations</option>
              {locationOptions.map(option => (
                option.value !== 'all' && (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                )
              ))}
            </select>
          </div>
          
          <div className="flex items-end">
            <Button type="submit" className="w-full flex items-center justify-center">
              <Search size={18} className="mr-2" />
              Search Cars
            </Button>
          </div>
        </div>
        
        <div className="mt-4">
          <button
            type="button"
            onClick={toggleAdvanced}
            className="flex items-center text-blue-600 text-sm font-medium"
          >
            Advanced Filters
            <ChevronDown
              size={16}
              className={`ml-1 transition-transform ${isAdvancedOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
        
        {isAdvancedOpen && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div>
              <label htmlFor="fuel" className="block text-sm font-medium text-gray-700 mb-1">
                Fuel Type
              </label>
              <select
                id="fuel"
                name="fuel"
                value={filters.fuel || ''}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Fuel Types</option>
                {fuelOptions.map(option => (
                  option.value !== 'all' && (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  )
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="transmission" className="block text-sm font-medium text-gray-700 mb-1">
                Transmission
              </label>
              <select
                id="transmission"
                name="transmission"
                value={filters.transmission || ''}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Transmissions</option>
                {transmissionOptions.map(option => (
                  option.value !== 'all' && (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  )
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="bodyType" className="block text-sm font-medium text-gray-700 mb-1">
                Body Type
              </label>
              <select
                id="bodyType"
                name="bodyType"
                value={filters.bodyType || ''}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">All Body Types</option>
                {bodyTypeOptions.map(option => (
                  option.value !== 'all' && (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  )
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="minYear" className="block text-sm font-medium text-gray-700 mb-1">
                Year From
              </label>
              <input
                type="number"
                id="minYear"
                name="minYear"
                value={filters.minYear || ''}
                onChange={handleInputChange}
                min="1990"
                max={new Date().getFullYear()}
                placeholder="Minimum year"
                className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label htmlFor="maxYear" className="block text-sm font-medium text-gray-700 mb-1">
                Year To
              </label>
              <input
                type="number"
                id="maxYear"
                name="maxYear"
                value={filters.maxYear || ''}
                onChange={handleInputChange}
                min="1990"
                max={new Date().getFullYear()}
                placeholder="Maximum year"
                className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-1">
                Sort By
              </label>
              <select
                id="sortBy"
                name="sortBy"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default SearchBar;