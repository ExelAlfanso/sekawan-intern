import { useSuspenseQuery } from "@tanstack/react-query";
import { getReviewsByRestaurantId } from "../api/restaurant-service.ts";

export function useRestaurantReviews(restaurantId: string) {
  return useSuspenseQuery({
    queryKey: ["reviews", restaurantId],
    queryFn: () => getReviewsByRestaurantId(restaurantId),
  });
}
