import * as React from 'react';

import type { TestimonialSlide } from '../types';

const TestimonialSlideComponent: React.FC<{ slide: TestimonialSlide }> = ({
  slide,
}) => {
  const customRightContent =
    typeof slide.rightContentHtml === 'string'
      ? slide.rightContentHtml.trim()
      : '';
  const hasCustomRightContent = customRightContent.length > 0;
  const MAX_DESCRIPTION_LENGTH = 240;
  const truncatedDescription = React.useMemo(() => {
    if (!slide.description) {
      return '';
    }
    const normalized = slide.description.trim();
    if (normalized.length <= MAX_DESCRIPTION_LENGTH) {
      return normalized;
    }
    const sliced = normalized.slice(0, MAX_DESCRIPTION_LENGTH);
    const trimmed = sliced.replace(/\s+$/u, '');
    return `${trimmed}...`;
  }, [slide.description]);

  return (
    <div className="relative h-full min-h-[320px] flex items-center pb-12 md:pb-0">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center">
          {slide.image && (
            <div className="flex-shrink-0">
              <div className="w-48 h-64 bg-white rounded-lg shadow-xl overflow-hidden">
                <img
                  src={slide.image}
                  alt={slide.imageAlt || slide.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          <div
            className="flex-1 bg-white/95 rounded-xl p-8 shadow-lg w-full md:w-[540px] h-[260px] md:h-[300px] overflow-hidden flex flex-col"
            style={
              slide.backgroundColor
                ? { backgroundColor: slide.backgroundColor }
                : undefined
            }
          >
            {hasCustomRightContent ? (
              <div
                className="testimonial-custom-content"
                dangerouslySetInnerHTML={{ __html: customRightContent }}
              />
            ) : (
              <>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {slide.title}
                </h3>
                {slide.author && (
                  <p className="text-orange-600 font-medium mb-4">
                    {slide.author}
                  </p>
                )}
                {truncatedDescription && (
                  <p className="text-gray-600 text-base leading-relaxed">
                    {truncatedDescription}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlideComponent;
