import { useState, useEffect } from 'react';

/**
 * Custom hook to manage wishlist functionality
 */
export const useWishlist = () => {
  // Initialize with wishlist from localStorage or empty array
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('autospace-wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('autospace-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Add or remove car from wishlist
  const toggleWishlist = (carId: string) => {
    setWishlist(prev => 
      prev.includes(carId)
        ? prev.filter(id => id !== carId)
        : [...prev, carId]
    );
  };

  // Check if car is in wishlist
  const isInWishlist = (carId: string): boolean => {
    return wishlist.includes(carId);
  };

  return { wishlist, toggleWishlist, isInWishlist };
};