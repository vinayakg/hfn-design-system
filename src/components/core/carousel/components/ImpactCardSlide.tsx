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
        className={`text-card-foreground h-full rounded-xl border bg-white p-6 shadow-sm ${sliderWrapperClass}`}
      >
        <div className="p-0">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-xl text-white">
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
          <h3 className="mb-2 text-lg font-semibold text-gray-900">
            {slide.title}
          </h3>
          <p className="text-sm leading-relaxed text-gray-600">
            {slide.description}
          </p>
        </div>
      </div>
    );
  }

  // Otherwise, use the image-based layout
  const heightClass =
    slide?.imageHeightClass || 'h-[140px] sm:h-[155px] md:h-[165px]';
  return (
    <div
      className={`text-card-foreground shadow-md hover:shadow-lg transition-shadow overflow-y-auto rounded-[16px] border border-gray-200 bg-white w-full ${sliderWrapperClass}`}
    >
      <div className="flex h-full flex-col p-0">
        {slide?.image && (
          <div className={`relative w-full ${heightClass}`}>
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title || 'Impact card image'}
              className="rounded-t-[16px] object-cover h-full w-full"
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
        {slide?.imageBlock}
        <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-6 justify-between">
          <div>
            <h3 className="mb-3 sm:mb-4 font-poppins text-base sm:text-lg md:text-xl font-semibold text-[#0A0A0B] leading-tight">
              {slide.title}
            </h3>
            <div className="font-poppins text-sm sm:text-base font-normal leading-relaxed text-gray-700">
              {slide.description}
            </div>
            <div className="font-poppins text-sm sm:text-base font-normal leading-relaxed text-gray-700 mt-2">
              {slide.content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactCardSlideComponent;
