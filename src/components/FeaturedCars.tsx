import React from 'react';
import { ArrowRight } from 'lucide-react';
import CarCard from './CarCard';
import { Car } from '../types';

interface FeaturedCarsProps {
  cars: Car[];
  wishlistedCars: string[];
  onToggleWishlist: (id: string) => void;
}

const FeaturedCars: React.FC<FeaturedCarsProps> = ({ 
  cars, 
  wishlistedCars, 
  onToggleWishlist 
}) => {
  // Filter featured cars
  const featuredCars = cars.filter(car => car.featured);
  
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Featured Cars</h2>
          <a href="#" className="flex items-center text-blue-600 font-medium hover:text-blue-700">
            View All
            <ArrowRight size={16} className="ml-1" />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredCars.map(car => (
            <CarCard
              key={car.id}
              car={car}
              isWishlisted={wishlistedCars.includes(car.id)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;