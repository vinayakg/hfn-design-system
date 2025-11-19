import * as React from 'react';

import type { ImpactCardSlide } from '../types';

interface ImpactCardSlideComponentProps {
  slide: ImpactCardSlide;
}

const ImpactCardSlideComponent: React.FC<ImpactCardSlideComponentProps> = ({
  slide,
}) => {
  return (
    <div className="text-card-foreground shadow h-[460px] overflow-y-auto rounded-[14px] border border-paleGray bg-white">
      <div className="flex h-full flex-col p-0">
        <div className="relative h-[155px] w-full">
          <img
            src={slide.image}
            alt={slide.imageAlt || slide.title || 'Impact card image'}
            className="rounded-t-[8px] object-cover h-full w-full"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h3 className="mb-4 font-poppins text-base font-semibold text-[#0A0A0B]">
            {slide.title}
          </h3>
          <div className="font-poppins text-sm font-normal leading-[150%] text-[#000]">
            {slide.description}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactCardSlideComponent;
