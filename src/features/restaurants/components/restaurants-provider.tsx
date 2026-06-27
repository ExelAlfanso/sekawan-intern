import { createContext, use, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "#/app/store.ts";
import { useRestaurants } from "../hooks/use-restaurants.ts";
import {
  clearFilters,
  setCategory,
  setOpenNow,
  setPriceRange,
} from "../store/filter-slice.ts";
import type { Restaurant } from "../types/restaurant.ts";

interface RestaurantsState {
  allCategories: string[];
  filters: {
    openNow: boolean;
    priceRange: string;
    category: string;
  };
  hasMore: boolean;
  isError: boolean;
  isFetchingNextPage: boolean;
  isLoading: boolean;
  restaurants: Restaurant[];
}

interface RestaurantsActions {
  clearFilters: () => void;
  loadMore: () => void;
  setCategory: (value: string) => void;
  setOpenNow: (value: boolean) => void;
  setPriceRange: (value: string) => void;
}

interface RestaurantsContextValue {
  actions: RestaurantsActions;
  state: RestaurantsState;
}

const RestaurantsContext = createContext<RestaurantsContextValue | null>(null);

export function useRestaurantsContext() {
  const ctx = use(RestaurantsContext);
  if (!ctx) {
    throw new Error(
      "useRestaurantsContext must be used within a RestaurantsProvider"
    );
  }
  return ctx;
}

export function RestaurantsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.filters);

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useRestaurants({
    category: filters.category,
    openNow: filters.openNow,
    priceRange: filters.priceRange,
  });

  const displayed = useMemo(
    () => data?.pages.flatMap((p) => p.data) || [],
    [data]
  );

  const allCategories = data?.pages[0]?.allCategories || [];

  const contextValue = useMemo<RestaurantsContextValue>(
    () => ({
      state: {
        restaurants: displayed,
        allCategories,
        isLoading,
        isFetchingNextPage,
        isError,
        hasMore: !!hasNextPage,
        filters: {
          openNow: filters.openNow,
          priceRange: filters.priceRange,
          category: filters.category,
        },
      },
      actions: {
        setOpenNow: (v) => dispatch(setOpenNow(v)),
        setPriceRange: (v) => dispatch(setPriceRange(v)),
        setCategory: (v) => {
          dispatch(setCategory(v));
        },
        clearFilters: () => {
          dispatch(clearFilters());
        },
        loadMore: () => fetchNextPage(),
      },
    }),
    [
      displayed,
      allCategories,
      isLoading,
      isFetchingNextPage,
      isError,
      hasNextPage,
      filters,
      dispatch,
      fetchNextPage,
    ]
  );

  return (
    <RestaurantsContext value={contextValue}>{children}</RestaurantsContext>
  );
}
