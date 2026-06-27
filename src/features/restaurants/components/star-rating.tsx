import { Star } from "lucide-react";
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

        let starClass = "fill-gray-200 text-gray-300";
        if (filled) {
          starClass = "fill-primary text-primary";
        } else if (halfFilled) {
          starClass = "fill-primary/50 text-primary";
        }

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
