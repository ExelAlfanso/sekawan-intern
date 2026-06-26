import { useQuery } from "@tanstack/react-query";
import { getRestaurants } from "../api/restaurant-service.ts";

export function useRestaurants(category?: string) {
  return useQuery({
    queryKey: ["restaurants", { category: category || "" }],
    queryFn: () => getRestaurants(category),
  });
}
