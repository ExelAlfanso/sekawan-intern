import { useRestaurantReviews } from "../hooks/use-restaurant-reviews.ts";
import { ReviewCard } from "./review-card.tsx";

export function RestaurantReviews({ restaurantId }: { restaurantId: string }) {
  const { data: reviews } = useRestaurantReviews(restaurantId);

  if (reviews.length === 0) {
    return <p className="text-gray-500 italic">No reviews yet.</p>;
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
