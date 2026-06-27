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
        className="flex cursor-pointer select-none items-center gap-2 rounded-md border border-gray-200 px-3 py-1.5 text-sm transition-colors hover:border-gray-400 data-[active=true]:border-blue-900 data-[active=true]:bg-blue-900/5"
        data-active={filters.openNow}
        htmlFor="open-now-toggle"
      >
        <input
          checked={filters.openNow}
          className="sr-only"
          id="open-now-toggle"
          onChange={(e) => actions.setOpenNow(e.target.checked)}
          type="checkbox"
        />
        <span
          className="flex h-4 w-7 items-center rounded-full px-0.5 transition-colors"
          style={{
            backgroundColor: filters.openNow ? "#1b2e4b" : "#d1d5db",
          }}
        >
          <span
            className="block h-3 w-3 rounded-full bg-white shadow-sm transition-transform"
            style={{
              transform: filters.openNow ? "translateX(12px)" : "translateX(0)",
            }}
          />
        </span>
        Open Now
      </label>

      {/* Price Filter */}
      <select
        className="cursor-pointer appearance-none rounded-md border border-gray-200 bg-white px-3 py-1.5 pr-8 text-sm transition-colors hover:border-gray-400 focus:border-blue-900 focus:outline-none"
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
        className="cursor-pointer appearance-none rounded-md border border-gray-200 bg-white px-3 py-1.5 pr-8 text-sm transition-colors hover:border-gray-400 focus:border-blue-900 focus:outline-none"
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

      {/* Clear All */}
      {hasActiveFilters ? (
        <button
          className="ml-auto cursor-pointer font-medium text-blue-900 text-sm transition-colors hover:text-blue-700"
          onClick={actions.clearFilters}
          type="button"
        >
          CLEAR ALL
        </button>
      ) : null}
    </div>
  );
}
