import { useQuery } from "@tanstack/react-query";
import { getReviewsByRestaurantId } from "../api/restaurant-service.ts";

export function useRestaurantReviews(restaurantId: string) {
  return useQuery({
    queryKey: ["reviews", restaurantId],
    queryFn: () => getReviewsByRestaurantId(restaurantId),
    enabled: Boolean(restaurantId),
  });
}
