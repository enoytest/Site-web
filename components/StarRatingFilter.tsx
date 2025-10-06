import React, { useState } from 'react';

interface StarRatingFilterProps {
  rating: number;
  setRating: (rating: number) => void;
}

const StarRatingFilter: React.FC<StarRatingFilterProps> = ({ rating, setRating }) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center space-x-1 cursor-pointer">
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <button
            type="button"
            key={index}
            className="text-2xl bg-transparent border-none p-0"
            onClick={() => setRating(starValue === rating ? 0 : starValue)} // Click again to reset
            onMouseEnter={() => setHoverRating(starValue)}
            onMouseLeave={() => setHoverRating(0)}
            aria-label={`Filter by ${starValue} stars or more`}
          >
            <ion-icon
              name={starValue <= (hoverRating || rating) ? 'star' : 'star-outline'}
              class={`transition-colors duration-200 ${starValue <= (hoverRating || rating) ? 'text-brand-secondary' : 'text-gray-600'}`}
            ></ion-icon>
          </button>
        );
      })}
    </div>
  );
};

export default StarRatingFilter;
