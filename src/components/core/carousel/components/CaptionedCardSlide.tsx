import * as React from 'react';

import { cn } from '@/lib/utils';

import type { CaptionedCardSlide } from '../types';

interface CaptionedCardSlideComponentProps {
  slide: CaptionedCardSlide;
  isActive?: boolean;
}

const CaptionedCardSlideComponent: React.FC<
  CaptionedCardSlideComponentProps
> = ({ slide, isActive = false }) => {
  const hasHref =
    typeof slide.href === 'string' && slide.href.trim().length > 0;
  const handleClick =
    typeof slide.onClick === 'function' ? slide.onClick : undefined;
  const hasImage = typeof slide.image === 'string' && slide.image.length > 0;

  const cardContent = (
    <div
      className={cn(
        'group block h-full transition-transform duration-500 ease-in-out',
        isActive ? 'scale-[1.04]' : 'hover:scale-[1.02]'
      )}
      style={{
        width: '600px',
        maxWidth: '100%',
        height: '400px',
      }}
    >
      <div
        className={cn(
          'flex h-full flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition-shadow duration-300',
          isActive ? 'shadow-2xl' : 'group-hover:shadow-md'
        )}
      >
        <div
          className="flex-1 overflow-hidden bg-gray-100"
          style={{ minHeight: 0 }}
        >
          {hasImage ? (
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title || 'Slide image'}
              className={cn(
                'h-full w-full object-cover transition-transform duration-700',
                isActive ? 'scale-110' : 'group-hover:scale-105'
              )}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-200 text-gray-500">
              <span className="text-sm font-medium uppercase tracking-wide">
                No image
              </span>
            </div>
          )}
        </div>
        <div className="bg-black px-4 py-3">
          <p
            className="truncate text-xs font-semibold uppercase tracking-[0.15em] text-white"
            title={slide.title}
          >
            {slide.title || 'Untitled'}
          </p>
        </div>
      </div>
    </div>
  );

  if (hasHref) {
    const rel =
      slide.rel || (slide.target === '_blank' ? 'noopener noreferrer' : '');
    return (
      <a
        href={slide.href!.trim()}
        target={slide.target}
        rel={rel || undefined}
        className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-black/60 focus-visible:ring-offset-2"
        aria-label={slide.title}
      >
        {cardContent}
      </a>
    );
  }

  if (handleClick) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="block h-full w-full cursor-pointer bg-transparent p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-black/60 focus-visible:ring-offset-2"
        aria-label={slide.title}
      >
        {cardContent}
      </button>
    );
  }

  return cardContent;
};

export default CaptionedCardSlideComponent;
