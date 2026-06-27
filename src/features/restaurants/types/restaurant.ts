export interface Restaurant {
  address?: string;
  categories: string[];
  description?: string;
  id: string;
  isOpen: boolean;
  latitude: number;
  longitude: number;
  name: string;
  photos: string[];
  priceRange: string;
  rating: number;
}

export interface Review {
  id: string;
  image: string;
  name: string;
  rating: number;
  restaurantId: string;
  text: string;
}
