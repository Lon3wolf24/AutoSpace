import React from 'react';
import CarCard from './CarCard';
import { Car } from '../types';

interface CarListingsProps {
  cars: Car[];
  wishlistedCars: string[];
  onToggleWishlist: (id: string) => void;
}

const CarListings: React.FC<CarListingsProps> = ({ 
  cars, 
  wishlistedCars, 
  onToggleWishlist 
}) => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
          Latest Car Listings
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cars.map(car => (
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

export default CarListings;