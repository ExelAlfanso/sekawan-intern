import apiClient from "#/lib/axios.ts";
import type { Restaurant, Review } from "../types/restaurant.ts";

export async function getRestaurants(category?: string): Promise<Restaurant[]> {
  const { data } = await apiClient.get<Restaurant[]>("/restaurants.json");

  if (category) {
    return data.filter((r) =>
      r.categories.some((c) => c.toLowerCase() === category.toLowerCase())
    );
  }

  return data;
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
