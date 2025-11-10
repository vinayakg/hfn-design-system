import * as React from 'react';

import { HFNButton } from '@/components/core/button';

import type { ContentSlide } from '../types';

const ContentSlideComponent: React.FC<{ slide: ContentSlide }> = ({
  slide,
}) => {
  return (
    <div className="relative h-full min-h-[400px]">
      {slide.image && (
        <div className="absolute inset-0">
          <img
            src={slide.image}
            alt={slide.imageAlt || slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      )}

      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 leading-tight">
                {slide.title}
              </h2>
              {slide.description && (
                <p className="text-white/90 text-base md:text-lg mb-4">
                  {slide.description}
                </p>
              )}
              <div className="flex gap-8 text-center">
                <div>
                  <p className="text-4xl font-bold">18</p>
                  <p className="text-sm text-white/80">Registered scholars</p>
                </div>
                <div>
                  <p className="text-4xl font-bold">9</p>
                  <p className="text-sm text-white/80">PhD scholars</p>
                </div>
                <div>
                  <p className="text-4xl font-bold">50+</p>
                  <p className="text-sm text-white/80">Published studies</p>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-white/95 rounded-xl p-6 shadow-2xl">
              {slide.category && (
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {slide.category}
                </span>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {slide.title}
              </h3>
              {slide.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-4">
                  {slide.description}
                </p>
              )}
              {slide.date && (
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <span>📅</span>
                  <span>{slide.date}</span>
                </div>
              )}
              {slide.buttonLabel && (
                <HFNButton
                  label={slide.buttonLabel}
                  variant="solid"
                  color="primary"
                  onClick={slide.onButtonClick}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentSlideComponent;
