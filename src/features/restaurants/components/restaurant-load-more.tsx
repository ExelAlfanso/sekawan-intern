import { useRestaurantsContext } from "./restaurants-provider.tsx";

export function RestaurantLoadMore() {
  const { state, actions } = useRestaurantsContext();

  if (!state.hasMore || state.isLoading) {
    return null;
  }

  return (
    <div className="flex justify-center pt-8 pb-4">
      <button
        className="w-2/5 cursor-pointer border border-primary bg-transparent py-2.5 font-bold text-primary text-xs uppercase tracking-widest transition-colors hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        disabled={state.isFetchingNextPage}
        onClick={actions.loadMore}
        type="button"
      >
        {state.isFetchingNextPage ? "LOADING..." : "LOAD MORE"}
      </button>
    </div>
  );
}
