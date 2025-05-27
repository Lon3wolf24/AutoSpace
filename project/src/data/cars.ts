import { Car, PopularSearch, FilterOption } from '../types';

// Sample car data
export const cars: Car[] = [
  {
    id: '1',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    year: 2022,
    price: 650000,
    mileage: 15000,
    location: 'Delhi',
    fuel: 'Petrol',
    transmission: 'Manual',
    owners: 1,
    imageUrl: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg',
    featured: true
  },
  {
    id: '2',
    brand: 'Hyundai',
    model: 'i20',
    year: 2021,
    price: 750000,
    mileage: 12000,
    location: 'Mumbai',
    fuel: 'Petrol',
    transmission: 'Automatic',
    owners: 1,
    imageUrl: 'https://images.pexels.com/photos/193021/pexels-photo-193021.jpeg',
    featured: true
  },
  {
    id: '3',
    brand: 'Honda',
    model: 'City',
    year: 2020,
    price: 850000,
    mileage: 25000,
    location: 'Bangalore',
    fuel: 'Petrol',
    transmission: 'Manual',
    owners: 1,
    imageUrl: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg',
    featured: false
  },
  {
    id: '4',
    brand: 'Tata',
    model: 'Nexon',
    year: 2022,
    price: 950000,
    mileage: 10000,
    location: 'Chennai',
    fuel: 'Diesel',
    transmission: 'Manual',
    owners: 1,
    imageUrl: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg',
    featured: true
  },
  {
    id: '5',
    brand: 'Mahindra',
    model: 'XUV700',
    year: 2022,
    price: 1850000,
    mileage: 8000,
    location: 'Hyderabad',
    fuel: 'Diesel',
    transmission: 'Automatic',
    owners: 1,
    imageUrl: 'https://images.pexels.com/photos/2127733/pexels-photo-2127733.jpeg',
    featured: true
  },
  {
    id: '6',
    brand: 'Toyota',
    model: 'Fortuner',
    year: 2019,
    price: 2950000,
    mileage: 45000,
    location: 'Delhi',
    fuel: 'Diesel',
    transmission: 'Automatic',
    owners: 1,
    imageUrl: 'https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg',
    featured: false
  },
  {
    id: '7',
    brand: 'Kia',
    model: 'Seltos',
    year: 2021,
    price: 1450000,
    mileage: 18000,
    location: 'Mumbai',
    fuel: 'Petrol',
    transmission: 'Manual',
    owners: 1,
    imageUrl: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg',
    featured: false
  },
  {
    id: '8',
    brand: 'Maruti Suzuki',
    model: 'Baleno',
    year: 2020,
    price: 750000,
    mileage: 30000,
    location: 'Pune',
    fuel: 'Petrol',
    transmission: 'Manual',
    owners: 2,
    imageUrl: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg',
    featured: false
  }
];

// Popular searches
export const popularSearches: PopularSearch[] = [
  { id: '1', label: 'Maruti Swift under 7 Lakh', count: 1243 },
  { id: '2', label: 'Toyota Fortuner Delhi', count: 856 },
  { id: '3', label: 'Honda City Petrol', count: 712 },
  { id: '4', label: 'Hyundai i20 Mumbai', count: 698 },
  { id: '5', label: 'Tata Nexon Diesel', count: 584 }
];

// Filter options
export const brandOptions: FilterOption[] = [
  { value: 'all', label: 'All Brands' },
  { value: 'Maruti Suzuki', label: 'Maruti Suzuki' },
  { value: 'Honda', label: 'Honda' },
  { value: 'Hyundai', label: 'Hyundai' },
  { value: 'Tata', label: 'Tata' },
  { value: 'Mahindra', label: 'Mahindra' },
  { value: 'Toyota', label: 'Toyota' },
  { value: 'Kia', label: 'Kia' }
];

export const locationOptions: FilterOption[] = [
  { value: 'all', label: 'All Locations' },
  { value: 'Delhi', label: 'Delhi' },
  { value: 'Mumbai', label: 'Mumbai' },
  { value: 'Bangalore', label: 'Bangalore' },
  { value: 'Chennai', label: 'Chennai' },
  { value: 'Hyderabad', label: 'Hyderabad' },
  { value: 'Pune', label: 'Pune' }
];

export const fuelOptions: FilterOption[] = [
  { value: 'all', label: 'All Fuel Types' },
  { value: 'Petrol', label: 'Petrol' },
  { value: 'Diesel', label: 'Diesel' },
  { value: 'Electric', label: 'Electric' },
  { value: 'CNG', label: 'CNG' }
];

export const transmissionOptions: FilterOption[] = [
  { value: 'all', label: 'All Transmissions' },
  { value: 'Manual', label: 'Manual' },
  { value: 'Automatic', label: 'Automatic' }
];