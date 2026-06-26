import { useQuery } from "@tanstack/react-query";
import { getRestaurantById } from "../api/restaurant-service.ts";

export function useRestaurantDetail(id: string) {
  return useQuery({
    queryKey: ["restaurant", id],
    queryFn: () => getRestaurantById(id),
    enabled: Boolean(id),
  });
}
