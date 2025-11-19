import * as React from 'react';

import type { CommunityTestimonialSlide } from '../types';

interface CommunityTestimonialSlideComponentProps {
  slide: CommunityTestimonialSlide;
}

const CommunityTestimonialSlideComponent: React.FC<
  CommunityTestimonialSlideComponentProps
> = ({ slide }) => {
  return (
    <div className="bg-[#F9FAFB] rounded-xl h-full w-full flex flex-col pb-12">
      <div className="p-8 flex flex-1 flex-col items-center justify-center gap-6">
        {/* Large quotation marks */}
        <div className="flex justify-center">
          {slide.quoteIcon ? (
            <img
              src={slide.quoteIcon}
              alt="quote"
              width={77}
              height={57}
              className="object-contain"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="text-7xl text-gray-300 font-serif leading-none">
              "
            </div>
          )}
        </div>

        {/* Quote text */}
        <p className="text-center font-inter text-base font-normal leading-relaxed text-[#2E4049] max-w-2xl">
          {slide.quote}
        </p>

        {/* Avatar */}
        <div className="flex flex-col items-center gap-3 pt-4">
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            {slide.authorImage ? (
              <img
                src={slide.authorImage}
                alt={slide.authorImageAlt || slide.authorName || 'Author'}
                width={64}
                height={64}
                className="rounded-full object-cover w-full h-full"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gray-400"></div>
            )}
          </div>
          <p className="text-center font-inter text-base font-medium text-[#2E4049]">
            {slide.authorName}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CommunityTestimonialSlideComponent;
