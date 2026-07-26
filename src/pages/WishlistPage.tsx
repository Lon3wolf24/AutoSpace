import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { cars } from '../data/cars';
import CarCard from '../components/CarCard';
import Button from '../components/ui/Button';

interface WishlistPageProps {
  wishlist: string[];
  toggleWishlist: (id: string) => void;
}

const WishlistPage: React.FC<WishlistPageProps> = ({ wishlist, toggleWishlist }) => {
  const wishlistedCars = cars.filter(car => wishlist.includes(car.id));
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Link to="/" className="flex items-center text-blue-600 hover:text-blue-700">
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Link>
      </div>
      
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Wishlist</h1>
      
      {wishlistedCars.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-6">Your wishlist is empty</p>
          <Link to="/">
            <Button>Browse Cars</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistedCars.map(car => (
            <CarCard
              key={car.id}
              car={car}
              isWishlisted={true}
              onToggleWishlist={toggleWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;