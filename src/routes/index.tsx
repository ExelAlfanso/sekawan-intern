import { createFileRoute, redirect } from "@tanstack/react-router";
import { store } from "#/app/store.ts";
import { getClientAuth, login } from "#/features/auth/store/auth-slice.ts";
import { RestaurantFilter } from "#/features/restaurants/components/restaurant-filter.tsx";
import { RestaurantGrid } from "#/features/restaurants/components/restaurant-grid.tsx";
import { RestaurantLoadMore } from "#/features/restaurants/components/restaurant-load-more.tsx";
import { RestaurantsProvider } from "#/features/restaurants/components/restaurants-provider.tsx";

export const Route = createFileRoute("/")({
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
  component: Home,
});

function Home() {
  return (
    <RestaurantsProvider>
      <main className="page-wrap py-10">
        {/* Header */}
        <header className="mb-8">
          <h1 className="font-bold text-3xl text-gray-900">Restaurants</h1>
          <p className="mt-2 max-w-lg text-gray-500 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </header>

        {/* Filters */}
        <RestaurantFilter />

        {/* Restaurant List */}
        <section className="mt-8">
          <h2 className="mb-6 font-bold text-gray-900 text-lg">
            All Restaurants
          </h2>
          <RestaurantGrid />
          <RestaurantLoadMore />
        </section>
      </main>
    </RestaurantsProvider>
  );
}
