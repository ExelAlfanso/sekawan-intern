import { createFileRoute, redirect } from "@tanstack/react-router";
import { store } from "#/app/store.ts";
import { getClientAuth, login } from "#/features/auth/store/auth-slice.ts";
import { RestaurantDetail } from "#/features/restaurants/components/restaurant-detail.tsx";

export const Route = createFileRoute("/restaurants/$restaurantId")({
  ssr: false,
  beforeLoad: () => {
    const auth = getClientAuth(store.getState().auth);
    if (auth === null) {
      return;
    }

    if (!(auth.isAuthenticated && auth.username)) {
      throw redirect({
        to: "/login",
      });
    }

    store.dispatch(login(auth.username));
  },
  component: RestaurantDetailRoute,
});

function RestaurantDetailRoute() {
  const { restaurantId } = Route.useParams();
  return <RestaurantDetail restaurantId={restaurantId} />;
}
