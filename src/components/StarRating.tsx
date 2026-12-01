import React from 'react';
import { StarIcon } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: string;
}

export function StarRating({ rating, size = 'h-3.5 w-3.5' }: StarRatingProps) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`Rating ${rating} dari 5`}>
      {[1, 2, 3, 4, 5].map((n) =>
      <StarIcon
        key={n}
        aria-hidden="true"
        className={`${size} ${rating >= n - 0.25 ? 'fill-gold text-gold' : 'fill-line text-line'}`} />

      )}
    </span>);

}