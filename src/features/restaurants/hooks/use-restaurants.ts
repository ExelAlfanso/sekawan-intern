import { useInfiniteQuery } from "@tanstack/react-query";
import type { GetRestaurantsParams } from "../api/restaurant-service.ts";
import { getRestaurants } from "../api/restaurant-service.ts";

export function useRestaurants(
  filters: Omit<GetRestaurantsParams, "cursor" | "limit">
) {
  return useInfiniteQuery({
    queryKey: ["restaurants", filters],
    queryFn: ({ pageParam = 0 }) =>
      getRestaurants({ ...filters, cursor: pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
}
