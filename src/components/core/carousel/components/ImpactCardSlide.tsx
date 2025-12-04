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
  const heightClass =
    slide?.imageHeightClass || 'h-[120px] sm:h-[140px] md:h-[155px]';
  return (
    <div
      className={`text-card-foreground shadow overflow-y-auto rounded-[14px] border border-paleGray bg-white w-full ${sliderWrapperClass}`}
    >
      <div className="flex h-full flex-col p-0">
        {slide?.image && (
          <div className={`relative w-full ${heightClass}`}>
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title || 'Impact card image'}
              className="rounded-t-[8px] object-cover h-full w-full"
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
        {slide?.imageBlock}
        <div className="flex flex-1 flex-col p-3 sm:p-4">
          <h3 className="mb-2 sm:mb-3 md:mb-4 font-poppins text-sm sm:text-base font-semibold text-[#0A0A0B]">
            {slide.title}
          </h3>
          <div className="font-poppins text-xs sm:text-sm font-normal leading-[150%] text-[#000]">
            {slide.description}
          </div>
          <div className="font-poppins text-xs sm:text-sm font-normal leading-[150%] text-[#000]">
            {slide.content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactCardSlideComponent;
