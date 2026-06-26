export interface Restaurant {
  id: string;
  name: string;
  photos: string[];
  categories: string[];
  rating: number;
  priceRange: string;
  isOpen: boolean;
  address?: string;
  description?: string;
}

export interface Review {
  id: string;
  restaurantId: string;
  name: string;
  image: string;
  rating: number;
  text: string;
}
