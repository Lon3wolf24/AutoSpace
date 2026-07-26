export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  location: string;
  fuel: string;
  transmission: string;
  owners: number;
  imageUrl: string;
  featured?: boolean;
  source: string;
  externalLink: string;
  bodyType: string;
  marketPrice?: number;
  listingDate: string;
}

export interface SearchFilters {
  brand?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  location?: string;
  fuel?: string;
  transmission?: string;
  bodyType?: string;
  minYear?: number;
  maxYear?: number;
}

export type SortOption = 'price-asc' | 'price-desc' | 'newest' | 'best-deals';

export type PopularSearch = {
  id: string;
  label: string;
  count: number;
};

export type FilterOption = {
  value: string;
  label: string;
};