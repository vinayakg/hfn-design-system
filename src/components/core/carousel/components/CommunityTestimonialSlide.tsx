import * as React from 'react';

import type { CommunityTestimonialSlide } from '../types';
import { HFNIcon } from '../../icon';

interface CommunityTestimonialSlideComponentProps {
  slide: CommunityTestimonialSlide;
  displayAvatar: boolean;
}

const CommunityTestimonialSlideComponent: React.FC<
  CommunityTestimonialSlideComponentProps
> = ({ slide, displayAvatar }) => {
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
            <HFNIcon
              name="opening-double-quotes"
              size={60}
              color="#d6d6d6"
              fill="#d6d6d6"
            />
          )}
        </div>

        {/* Quote text */}
        <p className="p-6 text-center font-inter text-base font-normal leading-relaxed text-[#2E4049] max-w-2xl">
          {slide.quote}
        </p>

        {/* Avatar */}
        {displayAvatar && (
          <div className="flex flex-col items-center gap-3 pt-4">
            {slide?.authorImage && (
              <div className="w-24 h-24 rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src={slide.authorImage}
                  alt={slide.authorImageAlt || slide.authorName || 'Author'}
                  width={110}
                  height={110}
                  className="rounded-full object-cover w-full h-full"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}
            <p className="text-center font-inter text-base font-medium text-[#2E4049]">
              {slide.authorName}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityTestimonialSlideComponent;
