'use client';

import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SmartLink } from '@/components/shared/SmartLink';

export interface PressReleaseItem {
  id: string | number;
  logo: {
    src: string;
    alt: string;
  };
  headline: string;
  readMoreUrl: string;
  readMoreNewTab?: boolean;
}

export interface PressReleaseProps {
  title?: string;
  items: PressReleaseItem[];
  className?: string;
  backgroundColor?: string;
  borderClass?: string;
}

const PressRelease: React.FC<PressReleaseProps> = ({
  title = 'Press Release',
  items,
  className,
  backgroundColor = 'bg-[#E6EBF5]', // paleSky - using primary-50 blue
  borderClass = 'border border-[var(--color-border)]',
}) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [windowWidth, setWindowWidth] = React.useState(() => {
    if (typeof window !== 'undefined') return window.innerWidth;
    return 1200;
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);
  const touchStartX = React.useRef<number>(0);
  const touchEndX = React.useRef<number>(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = React.useState<number>(0);

  const totalItems = items.length;
  const itemsPerView = React.useMemo(() => {
    if (windowWidth >= 768) return 3; // md and up: 3 items
    if (windowWidth >= 640) return 2; // sm: 2 items
    return 1; // mobile: 1 item
  }, [windowWidth]);

  const totalNavigablePositions = Math.max(1, totalItems - itemsPerView + 1);

  // Handle window resize
  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Measure card width
  React.useEffect(() => {
    if (!containerRef.current) return;

    const updateCardWidth = () => {
      const container = containerRef.current;
      if (!container) return;

      const containerWidth = container.offsetWidth;
      // Responsive gap: 12px (mobile), 16px (sm), 24px (md+)
      const gap = windowWidth >= 768 ? 24 : windowWidth >= 640 ? 16 : 12;
      const cardWidthWithGap =
        (containerWidth - (itemsPerView - 1) * gap) / itemsPerView + gap;
      setCardWidth(cardWidthWithGap);
    };

    updateCardWidth();
    window.addEventListener('resize', updateCardWidth);
    return () => window.removeEventListener('resize', updateCardWidth);
  }, [itemsPerView, windowWidth]);

  // Check prefers-reduced-motion
  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Reset to first index when itemsPerView changes
  React.useEffect(() => {
    if (
      currentIndex >= totalNavigablePositions &&
      totalNavigablePositions > 0
    ) {
      setCurrentIndex(0);
    }
  }, [itemsPerView, currentIndex, totalNavigablePositions]);

  const goToNext = React.useCallback(() => {
    if (currentIndex < totalItems - itemsPerView) {
      setCurrentIndex(currentIndex + 1);
    }
  }, [currentIndex, totalItems, itemsPerView]);

  const goToPrev = React.useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      goToNext();
    }
    if (touchStartX.current - touchEndX.current < -50) {
      goToPrev();
    }
  };

  const canScrollPrev = currentIndex > 0;
  const canScrollNext = currentIndex < totalItems - itemsPerView;

  return (
    <div className={cn(backgroundColor, className)}>
      <div className="container-default flex flex-col items-center justify-center py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8">
        {title && (
          <h2
            className="mb-3 sm:mb-4 md:mb-5 text-center font-playfair text-2xl sm:text-3xl md:text-4xl"
            style={{ fontWeight: 500, color: '#2E4049' }}
          >
            {title}
          </h2>
        )}
        <div className="relative flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
          <div
            className="relative w-full"
            role="region"
            aria-roledescription="carousel"
            ref={containerRef}
          >
            <div className="overflow-hidden">
              <div
                className="flex transition-transform ease-in-out gap-3 sm:gap-4 md:gap-6"
                style={{
                  transform:
                    cardWidth > 0
                      ? `translateX(-${currentIndex * cardWidth}px)`
                      : 'translateX(0)',
                  transitionDuration: prefersReducedMotion ? '0ms' : '500ms',
                }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {items.map((item, index) => {
                  const gap =
                    windowWidth >= 768 ? 24 : windowWidth >= 640 ? 16 : 12;
                  const flexBasis = `calc((100% - (${itemsPerView - 1} * ${gap}px)) / ${itemsPerView})`;

                  return (
                    <div
                      key={item.id}
                      style={{
                        flex: `0 0 ${flexBasis}`,
                        maxWidth: flexBasis,
                        display: 'flex',
                        alignItems: 'stretch',
                      }}
                      role="group"
                      aria-roledescription="slide"
                      aria-current={index === currentIndex ? 'true' : undefined}
                    >
                      <div
                        className={`text-card-foreground my-[20px] rounded-[8px]  bg-white shadow-none hover:cursor-grab active:cursor-grabbing ${borderClass}`}
                      >
                        <div className="p-[20px]">
                          <div className="flex justify-center">
                            <img
                              alt={item.logo.alt || 'Press Release Logo'}
                              loading="lazy"
                              width={260}
                              height={104}
                              decoding="async"
                              className="press-image"
                              src={item.logo.src}
                            />
                          </div>
                          <p className="mb-4 text-sm font-normal hfn-text-normal">
                            {item.headline}
                          </p>
                          <SmartLink
                            href={item.readMoreUrl}
                            newTab={item.readMoreNewTab ?? true}
                            className="float-right font-poppins text-sm font-bold text-primary underline mb-4"
                          >
                            Read More
                          </SmartLink>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {totalItems > itemsPerView && (
            <div className="flex w-full items-center justify-between gap-2 sm:gap-3 md:gap-12 pt-6 sm:pt-8 md:pt-10 px-2 sm:px-4">
              <div className="flex-1">
                <div className="relative h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#003399] transition-all"
                    style={{
                      width: `${((currentIndex + 1) / totalNavigablePositions) * 100}%`,
                      transitionDuration: prefersReducedMotion
                        ? '0ms'
                        : '300ms',
                    }}
                    role="progressbar"
                    aria-valuenow={currentIndex + 1}
                    aria-valuemin={1}
                    aria-valuemax={totalNavigablePositions}
                  />
                </div>
              </div>
              <div className="flex gap-1.5 sm:gap-2 flex-shrink-0">
                <button
                  onClick={goToPrev}
                  disabled={!canScrollPrev}
                  className={cn(
                    'flex items-center justify-center rounded-full p-1.5 sm:p-2 transition-colors border',
                    !canScrollPrev
                      ? 'cursor-not-allowed border-gray-400 text-gray-400'
                      : 'border-black text-gray-800 hover:text-black cursor-pointer'
                  )}
                  aria-label="Previous Slide"
                  type="button"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                </button>
                <button
                  onClick={goToNext}
                  disabled={!canScrollNext}
                  className={cn(
                    'flex items-center justify-center rounded-full bg-background p-1.5 sm:p-2 transition-colors border',
                    !canScrollNext
                      ? 'cursor-not-allowed border-gray-400 text-gray-400 opacity-50'
                      : 'border-black text-gray-800 hover:text-black cursor-pointer'
                  )}
                  aria-label="Next Slide"
                  type="button"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

PressRelease.displayName = 'PressRelease';

export { PressRelease };
