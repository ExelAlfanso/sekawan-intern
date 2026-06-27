import { createContext, use, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "#/app/store.ts";
import { useRestaurants } from "../hooks/use-restaurants.ts";
import {
  clearFilters,
  setCategory,
  setOpenNow,
  setPriceRange,
} from "../store/filter-slice.ts";
import type { Restaurant } from "../types/restaurant.ts";

const ITEMS_PER_PAGE = 8;

interface RestaurantsState {
  allCategories: string[];
  filters: {
    openNow: boolean;
    priceRange: string;
    category: string;
  };
  hasMore: boolean;
  isError: boolean;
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
  const [displayCount, setDisplayCount] = useState(ITEMS_PER_PAGE);

  const categoryParam = filters.category || undefined;
  const {
    data: rawRestaurants = [],
    isLoading,
    isError,
  } = useRestaurants(categoryParam);

  const allCategories = useMemo(() => {
    const cats = new Set<string>();
    for (const r of rawRestaurants) {
      for (const c of r.categories) {
        cats.add(c);
      }
    }
    return [...cats].sort();
  }, [rawRestaurants]);

  const filtered = useMemo(() => {
    let result = rawRestaurants;

    if (filters.openNow) {
      result = result.filter((r) => r.isOpen);
    }

    if (filters.priceRange) {
      result = result.filter((r) => r.priceRange === filters.priceRange);
    }

    return result;
  }, [rawRestaurants, filters.openNow, filters.priceRange]);

  const displayed = filtered.slice(0, displayCount);
  const hasMore = displayCount < filtered.length;

  const contextValue = useMemo<RestaurantsContextValue>(
    () => ({
      state: {
        restaurants: displayed,
        allCategories,
        isLoading,
        isError,
        hasMore,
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
          setDisplayCount(ITEMS_PER_PAGE);
        },
        clearFilters: () => {
          dispatch(clearFilters());
          setDisplayCount(ITEMS_PER_PAGE);
        },
        loadMore: () => setDisplayCount((prev) => prev + ITEMS_PER_PAGE),
      },
    }),
    [displayed, allCategories, isLoading, isError, hasMore, filters, dispatch]
  );

  return (
    <RestaurantsContext value={contextValue}>{children}</RestaurantsContext>
  );
}
