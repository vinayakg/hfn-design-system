import * as React from 'react';

import type { ImageGallerySlide } from '../types';

const ImageGallerySlideComponent: React.FC<{ slide: ImageGallerySlide }> = ({
  slide,
}) => {
  return (
    <div className="relative h-full min-h-[400px]">
      <img
        src={slide.image}
        alt={slide.imageAlt || 'Gallery image'}
        className="w-full h-full object-cover"
      />
      {slide.caption && (
        <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4">
          <p className="text-center">{slide.caption}</p>
        </div>
      )}
    </div>
  );
};

export default ImageGallerySlideComponent;
