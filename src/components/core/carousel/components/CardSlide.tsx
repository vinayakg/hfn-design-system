import * as React from 'react';

import { cn } from '@/lib/utils';

import type { CardSlide } from '../types';

const getStarColor = (idx: number, rating?: number): string => {
  const clamped = Math.min(5, Math.max(0, rating ?? 0));

  if (idx + 1 <= Math.floor(clamped)) return 'text-yellow-400';
  if (idx < clamped) return 'text-yellow-400';
  return 'text-gray-300';
};

const CardSlideComponent: React.FC<{ slide: CardSlide }> = ({ slide }) => {
  return (
    <div className="p-4">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        {slide.image && (
          <div className="relative h-64 bg-gradient-to-br from-orange-100 to-pink-100">
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title}
              className="w-full h-full object-contain p-4"
            />
          </div>
        )}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {slide.title}
          </h3>
          {slide.subtitle && (
            <p className="text-sm text-gray-600 mb-3">{slide.subtitle}</p>
          )}
          {slide.rating && (
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, idx) => (
                <span
                  key={idx}
                  className={cn(
                    'text-lg',
                    getStarColor(idx, slide.rating ?? 0)
                  )}
                >
                  ★
                </span>
              ))}
            </div>
          )}
          {slide.description && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
              {slide.description}
            </p>
          )}
          {slide.buttonLabel && (
            <button
              onClick={slide.onButtonClick}
              className="text-orange-600 hover:text-orange-700 font-medium text-sm"
            >
              {slide.buttonLabel} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardSlideComponent;
