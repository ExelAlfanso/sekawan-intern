import apiClient from "#/lib/axios.ts";
import type { Restaurant, Review } from "../types/restaurant.ts";

export interface GetRestaurantsParams {
  category?: string;
  cursor?: number;
  limit?: number;
  openNow?: boolean;
  priceRange?: string;
}

export interface GetRestaurantsResponse {
  allCategories: string[];
  data: Restaurant[];
  nextCursor: number | null;
}

export async function getRestaurants(
  params: GetRestaurantsParams = {}
): Promise<GetRestaurantsResponse> {
  const { data } = await apiClient.get<Restaurant[]>("/restaurants.json");

  // Extract all categories before filtering
  const allCategoriesSet = new Set<string>();
  for (const r of data) {
    for (const c of r.categories) {
      allCategoriesSet.add(c);
    }
  }
  const allCategories = [...allCategoriesSet].sort();

  // Apply filters
  let filtered = data;

  if (params.category) {
    const filterCat = params.category.toLowerCase();
    filtered = filtered.filter((r) =>
      r.categories.some((c) => c.toLowerCase() === filterCat)
    );
  }

  if (params.openNow) {
    filtered = filtered.filter((r) => r.isOpen);
  }

  if (params.priceRange) {
    filtered = filtered.filter((r) => r.priceRange === params.priceRange);
  }

  // Pagination
  const cursor = params.cursor || 0;
  const limit = params.limit || 8;
  const sliced = filtered.slice(cursor, cursor + limit);

  const nextCursor = cursor + limit < filtered.length ? cursor + limit : null;

  return {
    data: sliced,
    nextCursor,
    allCategories,
  };
}

export async function getRestaurantById(
  id: string
): Promise<Restaurant | undefined> {
  const { data } = await apiClient.get<Restaurant[]>("/restaurants.json");
  return data.find((r) => r.id === id);
}

export async function getReviewsByRestaurantId(
  restaurantId: string
): Promise<Review[]> {
  const { data } = await apiClient.get<Review[]>("/reviews.json");
  return data.filter((r) => r.restaurantId === restaurantId);
}
