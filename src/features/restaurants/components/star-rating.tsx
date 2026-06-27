import { Star, StarHalf } from "lucide-react";
import { cn } from "#/lib/utils.ts";

interface StarRatingProps {
  maxStars?: number;
  rating: number;
}

export function StarRating({ rating, maxStars = 5 }: StarRatingProps) {
  return (
    <div
      aria-label={`${rating} out of ${maxStars} stars`}
      className="flex items-center gap-0.5"
      role="img"
    >
      {Array.from({ length: maxStars }, (_, i) => {
        const filled = i < Math.floor(rating);
        const halfFilled = !filled && i < rating;

        if (halfFilled) {
          return (
            <div className="relative h-3.5 w-3.5" key={`star-${i.toString()}`}>
              <Star className="absolute top-0 left-0 h-3.5 w-3.5 fill-gray-200 text-gray-300" />
              <StarHalf className="absolute top-0 left-0 h-3.5 w-3.5 fill-primary text-primary" />
            </div>
          );
        }

        const starClass = filled
          ? "fill-primary text-primary"
          : "fill-gray-200 text-gray-300";

        return (
          <Star
            className={cn("h-3.5 w-3.5", starClass)}
            key={`star-${i.toString()}`}
          />
        );
      })}
    </div>
  );
}
