import { cn } from "#/lib/utils.ts";
import { useRestaurantsContext } from "./restaurants-provider.tsx";

const PRICE_OPTIONS = ["$", "$$", "$$$", "$$$$"];

export function RestaurantFilter() {
  const { state, actions } = useRestaurantsContext();
  const { filters, allCategories } = state;

  const hasActiveFilters =
    filters.openNow || filters.priceRange !== "" || filters.category !== "";

  return (
    <div className="flex flex-wrap items-center gap-3 border-gray-200 border-y py-3">
      <span className="font-medium text-gray-500 text-sm">Filter By:</span>

      {/* Open Now Toggle */}
      <label
        className="flex cursor-pointer select-none items-center gap-2 border-gray-200 border-b bg-white px-3 py-1.5 text-sm transition-colors hover:border-gray-400 focus-within:border-primary"
        htmlFor="open-now-toggle"
      >
        <input
          checked={filters.openNow}
          className="h-4 w-4 cursor-pointer accent-primary"
          id="open-now-toggle"
          onChange={(e) => actions.setOpenNow(e.target.checked)}
          onClick={(e) => {
            if (filters.openNow) {
              e.preventDefault();
              actions.setOpenNow(false);
            }
          }}
          type="radio"
        />
        Open Now
      </label>

      {/* Price Filter */}
      <select
        className="cursor-pointer appearance-none border-gray-200 border-b bg-white px-3 py-1.5 pr-8 text-sm transition-colors hover:border-gray-400 focus:border-primary focus:outline-none"
        id="price-filter"
        onChange={(e) => actions.setPriceRange(e.target.value)}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 8px center",
        }}
        value={filters.priceRange}
      >
        <option value="">Price</option>
        {PRICE_OPTIONS.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      {/* Categories Filter */}
      <select
        className="cursor-pointer appearance-none border-gray-200 border-b bg-white px-3 py-1.5 pr-8 text-sm transition-colors hover:border-gray-400 focus:border-primary focus:outline-none"
        id="category-filter"
        onChange={(e) => actions.setCategory(e.target.value)}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 8px center",
        }}
        value={filters.category}
      >
        <option value="">Categories</option>
        {allCategories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <button
        className={cn(
          "ml-auto cursor-pointer border border-primary px-10 py-2 font-medium text-primary text-sm transition-colors hover:text-primary/80 disabled:text-gray-200",
          `${hasActiveFilters ? "border-primary" : "border-gray-200"}`,
        )}
        disabled={!hasActiveFilters}
        onClick={actions.clearFilters}
        type="button"
      >
        CLEAR ALL
      </button>
    </div>
  );
}
