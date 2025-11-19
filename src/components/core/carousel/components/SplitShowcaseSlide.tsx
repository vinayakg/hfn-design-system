import * as React from 'react';

import { cn } from '@/lib/utils';

import type { SplitShowcaseSlide, ButtonLayoutConfig } from '../types';

const getButtonLayoutClasses = (
  layout?: ButtonLayoutConfig,
  defaultDirection: 'horizontal' | 'vertical' = 'vertical'
) => {
  if (!layout) {
    return {
      container: 'flex flex-col sm:flex-row gap-3',
    };
  }

  const direction = layout.direction || defaultDirection;
  const responsive = layout.responsive || {};
  const gap = layout.gap ?? 12;
  const wrap = layout.wrap ?? false;

  // Build responsive classes
  const mobileDir = responsive.mobile || direction;
  const tabletDir = responsive.tablet || direction;
  const desktopDir = responsive.desktop || direction;

  const baseClasses = 'flex items-center justify-start';
  const wrapClass = wrap ? 'flex-wrap' : 'flex-nowrap';

  // Mobile (default)
  const mobileClasses = mobileDir === 'vertical' ? 'flex-col' : 'flex-row';

  // Tablet (sm:)
  const tabletClasses =
    tabletDir === 'vertical' ? 'sm:flex-col' : 'sm:flex-row';

  // Desktop (md:)
  const desktopClasses =
    desktopDir === 'vertical' ? 'md:flex-col' : 'md:flex-row';

  return {
    container: cn(
      baseClasses,
      wrapClass,
      mobileClasses,
      tabletClasses,
      desktopClasses
    ),
    gap: gap,
  };
};

interface SplitShowcaseSlideComponentProps {
  slide: SplitShowcaseSlide;
  goToNext: () => void;
  goToPrev: () => void;
  showArrows?: boolean;
}

const SplitShowcaseSlideComponent: React.FC<
  SplitShowcaseSlideComponentProps
> = ({ slide, goToNext, goToPrev, showArrows }) => {
  const [imageError, setImageError] = React.useState(false);
  const batches = slide.batches ?? [];
  const images = slide.images ?? [];
  const primaryCta = slide.cta?.primary;
  const secondaryCta = slide.cta?.secondary;
  const firstImage = images[0];

  return (
    <div
      className="w-full max-w-[1200px] mx-auto rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[42%_58%]"
      style={{
        boxShadow: '0 8px 30px rgba(12, 17, 24, 0.06)',
        minHeight: '520px',
        alignItems: 'stretch',
      }}
      role="region"
      aria-label={`Event spotlight: ${slide.title}`}
    >
      <div
        className="relative p-6 md:p-8 lg:p-10 flex flex-col justify-center"
        style={{
          background: '#F0ECE3',
          backdropFilter: 'blur(10px)',
          minHeight: '520px',
        }}
      >
        <h2
          className="mb-6"
          style={{
            fontSize: '24px',
            fontWeight: 700,
            color: '#0B1220',
            lineHeight: 1.3,
          }}
        >
          {slide.title}
        </h2>

        <div className="space-y-3 mb-6">
          {batches.length === 0 && (
            <div className="rounded-lg px-4 py-3 text-sm text-gray-600">
              Schedule will be announced soon.
            </div>
          )}
          {batches.map((batch) => (
            <div
              key={batch.id}
              className="rounded-lg px-4 py-3 flex items-center justify-between"
              style={{
                background: 'rgba(209, 204, 195, 0.65)',
              }}
            >
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  style={{ color: '#0546A4' }}
                >
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span
                  style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#0546A4',
                  }}
                >
                  {batch.label}:
                </span>
              </div>

              <span
                style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#3B4553',
                  textAlign: 'right',
                }}
              >
                {batch.dateRange}
              </span>
            </div>
          ))}
        </div>

        {slide.venue && slide.venue.name ? (
          <div className="flex items-center gap-2 mb-6">
            <svg
              className="w-5 h-5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
              style={{ color: '#0B1220' }}
            >
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
            {slide.venue.mapUrl ? (
              <a
                href={slide.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline hover:no-underline transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
                style={{
                  color: '#0B1220',
                  fontSize: '14px',
                }}
              >
                {slide.venue.name}
                {slide.venue.region && `, ${slide.venue.region}`}
                <svg
                  className="w-4 h-4 inline-block ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            ) : (
              <span
                style={{
                  color: '#1F2937',
                  fontSize: '14px',
                }}
              >
                {slide.venue.name}
                {slide.venue.region && `, ${slide.venue.region}`}
              </span>
            )}
          </div>
        ) : null}

        <div
          className={getButtonLayoutClasses(slide.buttonLayout).container}
          style={{
            gap: `${getButtonLayoutClasses(slide.buttonLayout).gap}px`,
            marginTop: 'auto',
          }}
        >
          {secondaryCta && secondaryCta.label && secondaryCta.url ? (
            <a
              href={secondaryCta.url}
              className="px-6 py-3 rounded-lg text-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex-1"
              style={{
                border: '1.5px solid #0546A4',
                background: 'transparent',
                color: '#0546A4',
                fontSize: '15px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(5, 70, 164, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              {secondaryCta.label}
            </a>
          ) : null}
          {primaryCta && primaryCta.label && primaryCta.url ? (
            <a
              href={primaryCta.url}
              className="px-6 py-3 rounded-lg text-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex-1"
              style={{
                background: '#0A4AB0',
                color: '#fff',
                fontSize: '15px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#093E92';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#0A4AB0';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {primaryCta.label}
              <svg
                className="w-4 h-4 inline-block ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          ) : null}
        </div>
      </div>

      <div className="relative w-full min-h-[520px] h-full overflow-hidden flex">
        <div className="relative flex-1">
          {imageError || !firstImage?.src ? (
            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
              <svg
                className="w-24 h-24 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          ) : (
            <img
              src={firstImage.src}
              alt={firstImage.alt || slide.title}
              className="absolute inset-0 w-full h-full object-cover"
              loading={firstImage.priority ? 'eager' : 'lazy'}
              onError={() => setImageError(true)}
            />
          )}

          <div className="absolute inset-0 pointer-events-none">
            {showArrows && (
              <div className="absolute bottom-4 right-4 flex items-center gap-2 pointer-events-auto z-30">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous slide"
                  className="bg-white/90 rounded-full p-2 shadow flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next slide"
                  className="bg-white/90 rounded-full p-2 shadow flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplitShowcaseSlideComponent;
