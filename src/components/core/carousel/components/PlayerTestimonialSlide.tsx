import * as React from 'react';

import type { PlayerTestimonialSlide } from '../types';

interface PlayerTestimonialSlideComponentProps {
  slide: PlayerTestimonialSlide;
}

const PlayerTestimonialSlideComponent: React.FC<
  PlayerTestimonialSlideComponentProps
> = ({ slide }) => {
  return (
    <div className="flex flex-col items-center">
      {/* Testimonial Text */}
      <div className="md:w-[600px] h-auto">
        <p className="text-center md:px-0 px-4">
          <p>{slide.testimonial}</p>
        </p>
      </div>

      {/* Player Image */}
      <div className="flex flex-col items-center mt-4">
        <div className="relative w-[60px] h-[60px] md:w-[120px] md:h-[120px]">
          <img
            src={slide.playerImage}
            alt={slide.playerImageAlt || slide.playerName}
            className="rounded-full object-cover"
            style={{
              position: 'absolute',
              height: '100%',
              width: '100%',
              inset: 0,
              color: 'transparent',
            }}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      {/* Player Name and Role */}
      <div className="mt-4">
        <h3 className="text-[16px] text-primary font-semibold mb-1 text-center">
          {slide.playerName}
        </h3>
        <p className="text-gray-600 text-sm text-center">{slide.playerRole}</p>
      </div>
    </div>
  );
};

export default PlayerTestimonialSlideComponent;
