import * as React from 'react';

import type { CommunityTestimonialSlide } from '../types';

interface CommunityTestimonialSlideComponentProps {
  slide: CommunityTestimonialSlide;
}

const CommunityTestimonialSlideComponent: React.FC<
  CommunityTestimonialSlideComponentProps
> = ({ slide }) => {
  return (
    <div className="bg-card text-card-foreground rounded-xl border h-full border-none shadow-none">
      <div className="p-6 flex h-full flex-col items-center justify-center gap-[32px] px-[32px] pt-[32px]">
        <div>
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
            <div className="w-[77px] h-[57px] flex items-center justify-center text-6xl text-gray-300 font-serif">
              "
            </div>
          )}
        </div>
        <div>
          <p className="self-stretch text-center font-inter text-sm font-medium leading-[150%] tracking-[-0.28px] text-[var(--Text,_#2E4049)] sm:text-lg">
            {slide.quote}
          </p>
          <div className="flex justify-center pt-[3rem]">
            <img
              src={slide.authorImage}
              alt={slide.authorImageAlt || slide.authorName || 'Author'}
              width={110}
              height={110}
              className="rounded-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="py-[15px] text-center font-inter text-base font-bold leading-[150%] text-[var(--Text,_#2E4049)]">
            {slide.authorName}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CommunityTestimonialSlideComponent;
