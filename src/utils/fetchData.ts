import { Car } from '../types';

const SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTQK8pHxl-Fo1ET8-tPWYkJOuIVnGnRYSsuXdF3PxAbXFH6a0StSV6w_HzR0Irqh8Tjgljn3IcKdle2/pub?output=csv';

export async function fetchCarListings(): Promise<Car[]> {
  try {
    const response = await fetch(SHEET_URL);
    const csvText = await response.text();
    
    // Skip header row and parse CSV
    const rows = csvText.split('\n').slice(1);
    
    return rows.map(row => {
      const [name, year, price, location, mileage, fuel, transmission, imageUrl, source, externalLink] = row.split(',').map(cell => cell.trim());
      
      // Split name into brand and model (assuming format: "Brand Model")
      const [brand, ...modelParts] = name.split(' ');
      const model = modelParts.join(' ');
      
      return {
        id: `${brand}-${model}-${year}`.toLowerCase().replace(/\s+/g, '-'),
        brand,
        model,
        year: parseInt(year),
        price: parseInt(price),
        mileage: parseInt(mileage),
        location,
        fuel,
        transmission,
        imageUrl,
        source,
        externalLink,
        owners: 1, // Default value since not in sheet
      };
    });
  } catch (error) {
    console.error('Error fetching car listings:', error);
    return [];
  }
}