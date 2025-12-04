import * as React from 'react';

import type { ImpactCardSlide } from '../types';

interface ImpactCardSlideComponentProps {
  slide: ImpactCardSlide;
  sliderWrapperClass: string;
}

const ImpactCardSlideComponent: React.FC<ImpactCardSlideComponentProps> = ({
  slide,
  sliderWrapperClass = 'h-[460px]',
}) => {
  // If icon is provided, use the simple icon-based layout
  if (slide?.icon) {
    return (
      <div
        className={`text-card-foreground h-full rounded-2xl border border-gray-50 bg-white shadow-sm hover:shadow-md transition-shadow w-full ${sliderWrapperClass}`}
      >
        <div className="p-4 sm:p-5 md:p-6">
          <div className="items-left mb-3 flex flex-col gap-3 md:flex-row md:items-center">
            <div className="h-10 w-10 rounded-xl border border-solid border-[#B7B9BB] bg-white p-2 shadow-sm flex-shrink-0">
              <img
                alt={slide.iconAlt || 'Card Icon'}
                loading="lazy"
                width={24}
                height={24}
                decoding="async"
                src={slide.icon}
                style={{ color: 'transparent' }}
              />
            </div>
            <h3 className="text-sm font-semibold md:text-lg text-gray-900">
              {slide.title}
            </h3>
          </div>
          <p className="text-[12px] leading-relaxed text-gray-600 md:text-sm">
            {slide.description}
          </p>
        </div>
      </div>
    );
  }

  // Otherwise, use the image-based layout
  const heightClass =
    slide?.imageHeightClass || 'h-[180px] sm:h-[200px] md:h-[220px]';
  return (
    <div
      className={`text-card-foreground shadow-md hover:shadow-lg transition-shadow overflow-hidden rounded-xl sm:rounded-[16px] border border-gray-200 bg-white w-full ${sliderWrapperClass}`}
    >
      <div className="flex h-full flex-col p-0">
        {slide?.image && (
          <div className={`relative w-full flex-shrink-0 ${heightClass}`}>
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title || 'Impact card image'}
              className="rounded-t-xl sm:rounded-t-[16px] object-cover h-full w-full"
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
        {slide?.imageBlock}
        <div className="flex flex-1 flex-col p-2 sm:p-3 md:p-4 lg:p-5">
          <h3 className="mb-2 sm:mb-3 font-poppins text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-[#0A0A0B] leading-snug">
            {slide.title}
          </h3>
          <p className="font-poppins text-xs sm:text-sm md:text-base font-normal leading-relaxed text-gray-700 line-clamp-3">
            {slide.description}
          </p>
          {slide.content && (
            <p className="font-poppins text-xs sm:text-sm md:text-base font-normal leading-relaxed text-gray-700 mt-1 sm:mt-2 line-clamp-2">
              {slide.content}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImpactCardSlideComponent;
