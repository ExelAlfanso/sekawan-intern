import { RestaurantCard } from "./restaurant-card.tsx";
import { useRestaurantsContext } from "./restaurants-provider.tsx";

export function RestaurantGrid() {
  const { state } = useRestaurantsContext();
  const { restaurants, isLoading, isError } = state;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div className="animate-pulse" key={`skeleton-${i.toString()}`}>
            <div className="aspect-[4/3] w-full rounded-lg bg-gray-200" />
            <div className="space-y-2 pt-3">
              <div className="h-4 w-3/4 rounded bg-gray-200" />
              <div className="h-3 w-1/2 rounded bg-gray-200" />
              <div className="h-3 w-1/3 rounded bg-gray-200" />
            </div>
            <div className="mt-3 h-9 w-full rounded bg-gray-200" />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center">
        <p className="font-semibold text-lg text-red-600">
          Something went wrong
        </p>
        <p className="text-gray-500 text-sm">
          Failed to load restaurants. Please try again later.
        </p>
      </div>
    );
  }

  if (restaurants.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center">
        <p className="font-semibold text-gray-700 text-lg">
          No restaurants found
        </p>
        <p className="text-gray-500 text-sm">
          Try adjusting your filters to see more results.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
      ))}
    </div>
  );
}

export function RestaurantLoadMore() {
  const { state, actions } = useRestaurantsContext();

  if (!state.hasMore || state.isLoading) {
    return null;
  }

  return (
    <div className="flex justify-center pt-8 pb-4">
      <button
        className="cursor-pointer rounded-sm border-2 border-primary bg-transparent px-10 py-2.5 font-bold text-primary text-xs uppercase tracking-widest transition-colors hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        disabled={state.isFetchingNextPage}
        onClick={actions.loadMore}
        type="button"
      >
        {state.isFetchingNextPage ? "LOADING..." : "LOAD MORE"}
      </button>
    </div>
  );
}
