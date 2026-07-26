/**
 * Format price in Indian Rupees format
 */
export const formatPrice = (price: number): string => {
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });
  
  return formatter.format(price);
};

/**
 * Format number with commas for Indian number system
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-IN').format(num);
};

/**
 * Format mileage with KM
 */
export const formatMileage = (mileage: number): string => {
  return `${formatNumber(mileage)} km`;
};