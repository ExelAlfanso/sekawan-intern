import { createFileRoute } from "@tanstack/react-router";
import { RestaurantDetail } from "#/features/restaurants/components/restaurant-detail.tsx";

export const Route = createFileRoute("/restaurants/$restaurantId")({
  component: RestaurantDetailRoute,
});

function RestaurantDetailRoute() {
  const { restaurantId } = Route.useParams();
  return <RestaurantDetail restaurantId={restaurantId} />;
}
