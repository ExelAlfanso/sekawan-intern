import { Link } from "@tanstack/react-router";
import { cn } from "#/lib/utils.ts";
import type { Restaurant } from "../types/restaurant.ts";
import { StarRating } from "./star-rating.tsx";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const category = restaurant.categories[0] ?? "Restaurant";

  return (
    <article className="flex flex-col overflow-hidden">
      {/* Image */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-gray-200">
        <img
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          height={400}
          loading="lazy"
          src={restaurant.photos[0]}
          width={600}
        />
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 pt-3">
        <h3 className="line-clamp-2 font-bold text-gray-900 text-sm leading-tight">
          {restaurant.name}
        </h3>

        <StarRating rating={restaurant.rating} />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <span className="uppercase">{category}</span>
            <span>·</span>
            <span>{restaurant.priceRange}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span
              className={cn(
                "inline-block h-2 w-2 rounded-full",
                restaurant.isOpen ? "bg-accent-open" : "bg-accent-closed"
              )}
            />
            <span
              className={cn(
                restaurant.isOpen ? "text-accent-open" : "text-accent-closed"
              )}
            >
              {" "}
              {restaurant.isOpen ? "OPEN NOW" : "CLOSED"}
            </span>
          </div>
        </div>
      </div>

      {/* Learn More */}
      <Link
        className="mt-3 block w-full rounded-sm bg-primary px-4 py-2 text-center font-bold text-white text-xs tracking-wider no-underline transition-colors hover:bg-primary/90"
        params={{ restaurantId: restaurant.id }}
        to="/restaurants/$restaurantId"
      >
        LEARN MORE
      </Link>
    </article>
  );
}
