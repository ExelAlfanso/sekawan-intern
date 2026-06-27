import { Star } from "lucide-react";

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
          starClass = "fill-amber-400 text-amber-400";
        } else if (halfFilled) {
          starClass = "fill-amber-400/50 text-amber-400";
        }

        return (
          <Star
            className={`h-3.5 w-3.5 ${starClass}`}
            key={`star-${i.toString()}`}
          />
        );
      })}
    </div>
  );
}
