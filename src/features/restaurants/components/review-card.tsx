import type { Review } from "../types/restaurant.ts";
import { StarRating } from "./star-rating.tsx";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <img
          alt={review.name}
          className="h-10 w-10 rounded-full object-cover"
          height={40}
          loading="lazy"
          src={review.image}
          width={40}
        />
        <div className="flex flex-col">
          <span className="font-semibold text-gray-900 text-sm">
            {review.name}
          </span>
          <StarRating maxStars={5} rating={review.rating} />
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
    </div>
  );
}
