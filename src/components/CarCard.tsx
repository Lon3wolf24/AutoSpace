import React from 'react';
import { Heart } from 'lucide-react';
import { Car } from '../types';
import { formatPrice, formatMileage } from '../utils/formatters';
import Badge from './ui/Badge';

interface CarCardProps {
  car: Car;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, isWishlisted, onToggleWishlist }) => {
  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onToggleWishlist(car.id);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg">
      {/* Image Container with Aspect Ratio */}
      <div className="relative pt-[56.25%]">
        {/* Featured Badge */}
        {car.featured && (
          <div className="absolute top-2 left-2 z-10">
            <Badge variant="primary">Featured</Badge>
          </div>
        )}
        
        {/* Source Badge */}
        <div className="absolute top-2 left-2 z-10">
          <Badge variant="secondary">{car.source}</Badge>
        </div>
        
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2 right-2 z-10 p-2 rounded-full ${
            isWishlisted ? 'bg-red-100' : 'bg-white/80'
          } hover:bg-red-100 transition-colors`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            size={20}
            className={isWishlisted ? 'text-red-500 fill-red-500' : 'text-gray-500'}
          />
        </button>
        
        {/* Car Image */}
        <img
          src={car.imageUrl}
          alt={`${car.brand} ${car.model}`}
          className="absolute top-0 left-0 w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      
      {/* Card Content */}
      <div className="p-4">
        {/* Car Title */}
        <h3 className="font-bold text-lg text-gray-800 mb-1">{car.year} {car.brand} {car.model}</h3>
        
        {/* Price */}
        <p className="text-blue-600 font-bold text-xl mb-2">
          {formatPrice(car.price)}
        </p>
        
        {/* Details */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-3">
          <div className="flex items-center">
            <span className="text-gray-600 text-sm">Location:</span>
            <span className="text-gray-800 text-sm font-medium ml-1">{car.location}</span>
          </div>
          <div className="flex items-center">
            <span className="text-gray-600 text-sm">Mileage:</span>
            <span className="text-gray-800 text-sm font-medium ml-1">{formatMileage(car.mileage)}</span>
          </div>
          <div className="flex items-center">
            <span className="text-gray-600 text-sm">Fuel:</span>
            <span className="text-gray-800 text-sm font-medium ml-1">{car.fuel}</span>
          </div>
          <div className="flex items-center">
            <span className="text-gray-600 text-sm">Transmission:</span>
            <span className="text-gray-800 text-sm font-medium ml-1">{car.transmission}</span>
          </div>
        </div>
        
        {/* View Deal Button */}
        <a
          href={car.externalLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          View Deal
        </a>
      </div>
    </div>
  );
};

export default CarCard;