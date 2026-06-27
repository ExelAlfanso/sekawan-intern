import { Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin } from "lucide-react";
import { cn } from "#/lib/utils.ts";
import { useRestaurantDetail } from "../hooks/use-restaurant-detail.ts";
import { useRestaurantReviews } from "../hooks/use-restaurant-reviews.ts";
import { ReviewCard } from "./review-card.tsx";
import { StarRating } from "./star-rating.tsx";

export function RestaurantDetail({ restaurantId }: { restaurantId: string }) {
  const {
    data: restaurant,
    isLoading: isLoadingDetail,
    isError: isErrorDetail,
  } = useRestaurantDetail(restaurantId);
  const { data: reviews = [], isLoading: isLoadingReviews } =
    useRestaurantReviews(restaurantId);

  if (isLoadingDetail) {
    return (
      <div className="container mx-auto max-w-5xl px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-24 rounded bg-gray-200" />
          <div className="h-[400px] w-full rounded-xl bg-gray-200" />
          <div className="space-y-4">
            <div className="h-10 w-1/2 rounded bg-gray-200" />
            <div className="h-6 w-1/4 rounded bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  if (isErrorDetail || !restaurant) {
    return (
      <div className="container mx-auto max-w-5xl px-4 py-16 text-center">
        <h2 className="mb-4 font-bold text-2xl text-gray-900">
          Restaurant not found
        </h2>
        <p className="mb-8 text-gray-600">
          We couldn't find the restaurant you were looking for.
        </p>
        <Link
          className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary/90"
          to="/"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to list
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      {/* Back Button */}
      <Link
        className="mb-8 inline-flex items-center gap-2 font-medium text-gray-600 transition-colors hover:text-primary"
        to="/"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to restaurants
      </Link>

      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        {/* Main Content */}
        <div className="space-y-8">
          {/* Hero Image */}
          <div className="overflow-hidden rounded-2xl bg-gray-100">
            <img
              alt={restaurant.name}
              className="aspect-video w-full object-cover"
              height={450}
              src={restaurant.photos[0]}
              width={800}
            />
          </div>

          {/* Restaurant Info */}
          <div>
            <h1 className="mb-3 font-bold text-4xl text-gray-900">
              {restaurant.name}
            </h1>
            <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <div className="flex items-center gap-2">
                <StarRating maxStars={5} rating={restaurant.rating} />
                <span className="font-medium text-gray-700">
                  {restaurant.rating}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span
                  className={cn(
                    "relative flex h-2.5 w-2.5",
                    restaurant.isOpen
                      ? "text-accent-open"
                      : "text-accent-closed"
                  )}
                >
                  <span
                    className={cn(
                      "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
                      restaurant.isOpen ? "bg-accent-open" : "bg-accent-closed"
                    )}
                  />
                  <span
                    className={cn(
                      "relative inline-flex h-2.5 w-2.5 rounded-full",
                      restaurant.isOpen ? "bg-accent-open" : "bg-accent-closed"
                    )}
                  />
                </span>
                <span className="font-medium uppercase tracking-wider">
                  {restaurant.isOpen ? "Open Now" : "Closed"}
                </span>
              </div>
              <div className="font-medium text-gray-500">
                {restaurant.priceRange}
              </div>
            </div>

            <div className="mb-6 flex items-start gap-2 text-gray-600">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
              <span>{restaurant.address}</span>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed">
              {restaurant.description}
            </p>
          </div>

          <hr className="border-gray-200" />

          {/* Reviews Section */}
          <div>
            <h2 className="mb-6 font-bold text-2xl text-gray-900">Reviews</h2>
            {renderReviews()}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 font-bold text-gray-900 text-lg">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {restaurant.categories.map((category) => (
                <span
                  className="rounded-full bg-primary/10 px-4 py-1.5 font-medium text-primary text-sm"
                  key={category}
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  function renderReviews() {
    if (isLoadingReviews) {
      return (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              className="h-32 w-full animate-pulse rounded-lg bg-gray-100"
              key={`review-skeleton-${i.toString()}`}
            />
          ))}
        </div>
      );
    }

    if (reviews.length > 0) {
      return (
        <div className="space-y-4">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      );
    }

    return <p className="text-gray-500 italic">No reviews yet.</p>;
  }
}
