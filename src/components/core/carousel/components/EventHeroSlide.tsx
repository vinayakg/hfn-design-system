import * as React from 'react';

import { HFNButton } from '@/components/core/button';
import { SmartLink } from '@/components/shared/SmartLink';

import type { EventHeroSlide as EventHeroSlideType } from '../types';

const EventHeroSlideComponent: React.FC<{
  slide: EventHeroSlideType;
}> = ({ slide }) => {
  const ctaButton = slide.buttonProps ? (
    slide.buttonUrl ? (
      <SmartLink
        href={slide.buttonUrl}
        newTab={slide.buttonNewTab}
        className="block"
      >
        <HFNButton
          label={slide?.buttonProps?.buttonLabel}
          variant={slide?.buttonProps?.variant || 'solid'}
          color={slide?.buttonProps?.color || 'primary'}
          onClick={slide?.buttonProps?.onButtonClick}
          disabled={slide?.buttonProps?.disabled || false}
          className="hfn-py-3 hfn-px-8 rounded-lg"
        />
      </SmartLink>
    ) : (
      <HFNButton
        label={slide?.buttonProps?.buttonLabel}
        variant={slide?.buttonProps?.variant || 'solid'}
        color={slide?.buttonProps?.color || 'primary'}
        onClick={slide?.buttonProps?.onButtonClick}
        disabled={slide?.buttonProps?.disabled || false}
        className="hfn-py-3 hfn-px-8 rounded-lg"
      />
    )
  ) : null;

  return (
    <div className="relative h-full min-h-[440px] lg:min-h-[500px] overflow-hidden">
      {slide.image && (
        <img
          src={slide.image}
          alt={slide.imageAlt || slide.title}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 hfn-bg-background-overlay" aria-hidden />
      <div className="relative z-10 flex h-full min-h-[440px] flex-col items-center justify-center hfn-p-6 lg:min-h-[500px]">
        <div className="flex max-w-4xl flex-col items-center justify-center text-center">
          <h2 className="font-playfair text-2xl font-bold hfn-grey-50 hfn-mb-4 sm:text-3xl md:text-4xl lg:text-[42px] leading-tight">
            {slide.title}
          </h2>
          {slide.date && (
            <p className="font-publicSans text-base font-medium hfn-grey-50 hfn-mb-2 md:text-lg">
              {slide.date}
            </p>
          )}
          {slide.location && (
            <p className="font-publicSans text-base font-medium hfn-grey-50 hfn-mb-6 md:text-lg">
              {slide.location}
            </p>
          )}
          {ctaButton && <div className="hfn-mt-4">{ctaButton}</div>}
        </div>
      </div>
    </div>
  );
};

export default EventHeroSlideComponent;
