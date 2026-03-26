import * as React from 'react';

import type { ImpactCardSlide } from '../types';

interface ImpactCardSlideComponentProps {
  slide: ImpactCardSlide;
  sliderWrapperClass?: string;
}

const ImpactCardSlideComponent: React.FC<ImpactCardSlideComponentProps> = ({
  slide,
}) => {
  // If icon is provided, use the simple icon-based layout
  if (slide?.icon) {
    return (
      <div className="w-full h-full">
        {/* Mobile Version - Optimized for small screens */}
        <div className="md:hidden text-card-foreground rounded-xl border bg-white p-6 shadow-sm w-full h-[140px]">
          <div className="p-0 h-full flex flex-col">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-xl text-white flex-shrink-0">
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
            <p className="text-sm leading-relaxed text-gray-600 line-clamp-3">
              {slide.description}
            </p>
          </div>
        </div>

        {/* Desktop Version - Optimized for larger screens */}
        <div className="hidden md:block text-card-foreground rounded-xl border bg-white p-6 shadow-sm w-full h-[150px]">
          <div className="p-0 h-full flex flex-col">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-xl text-white flex-shrink-0">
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
            <p className="text-sm leading-relaxed text-gray-600 line-clamp-3">
              {slide.description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Otherwise, use the image-based layout
  return (
    <div className="h-full">
      {/* Mobile Version - Compact image card */}
      <div className="md:hidden text-card-foreground shadow-md hover:shadow-lg transition-shadow overflow-hidden rounded-xl border border-[#e9e9ee] bg-white h-[260px]">
        <div className="flex h-full flex-col p-0">
          {slide?.image && (
            <div className="relative w-[300px] flex-shrink-0 h-[130px]">
              <img
                src={slide.image}
                alt={slide.imageAlt || slide.title || 'Impact card image'}
                className="rounded-t-xl object-cover h-full w-full"
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          {slide?.imageBlock}
          <div className="flex flex-col p-3 flex-1 overflow-hidden">
            <h3 className="mb-1.5 font-poppins text-sm font-semibold text-[#0A0A0B] leading-tight">
              {slide.title}
            </h3>
            <p className="font-poppins text-xs font-normal leading-snug text-gray-700 line-clamp-5">
              {slide.description}
            </p>
            {slide.content && (
              <p className="font-poppins text-xs font-normal leading-snug break-words text-gray-700 mt-1 line-clamp-2">
                {slide.content}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Version - Full-featured image card */}
      <div className="hidden md:block text-card-foreground shadow-md hover:shadow-lg transition-shadow overflow-hidden rounded-[16px] border border-[#e9e9ee] bg-white w-full min-h-[250px]">
        <div className="flex h-full flex-col p-0">
          {slide?.image && (
            <div className="relative w-full flex-shrink-0 min-h-[180px]">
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
          <div className="flex flex-col p-5 flex-1 overflow-hidden">
            <h3 className="mb-2 font-poppins text-lg font-semibold text-[#0A0A0B] leading-tight">
              {slide.title}
            </h3>
            <p className="font-poppins text-sm font-normal leading-snug text-gray-700 line-clamp-5">
              {slide.description}
            </p>
            {slide.content && (
              <p className="font-poppins text-sm font-normal leading-snug text-gray-700 mt-1.5 line-clamp-2">
                {slide.content}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactCardSlideComponent;
