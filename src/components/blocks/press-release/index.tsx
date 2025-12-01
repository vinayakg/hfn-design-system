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
}

const PressRelease: React.FC<PressReleaseProps> = ({
  title = 'Press Release',
  items,
  className,
  backgroundColor = 'bg-[#E6EBF5]', // paleSky - using primary-50 blue
}) => {
  const [currentPage, setCurrentPage] = React.useState(0);
  const [windowWidth, setWindowWidth] = React.useState(() => {
    if (typeof window !== 'undefined') return window.innerWidth;
    return 1200;
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);
  const touchStartX = React.useRef<number>(0);
  const touchEndX = React.useRef<number>(0);

  const totalItems = items.length;
  const itemsPerView = React.useMemo(() => {
    if (windowWidth >= 768) return 3; // md and up: 3 items
    if (windowWidth >= 640) return 2; // sm: 2 items
    return 1; // mobile: 1 item
  }, [windowWidth]);

  const totalPages = Math.ceil(totalItems / itemsPerView);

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

  // Reset to first page when itemsPerView changes
  React.useEffect(() => {
    if (currentPage >= totalPages && totalPages > 0) {
      setCurrentPage(0);
    }
  }, [itemsPerView, currentPage, totalPages]);

  const goToNext = React.useCallback(() => {
    const nextPage = currentPage >= totalPages - 1 ? 0 : currentPage + 1;
    setCurrentPage(nextPage);
  }, [currentPage, totalPages]);

  const goToPrev = React.useCallback(() => {
    const prevPage = currentPage <= 0 ? totalPages - 1 : currentPage - 1;
    setCurrentPage(prevPage);
  }, [currentPage, totalPages]);

  const goToPage = React.useCallback((pageIndex: number) => {
    setCurrentPage(pageIndex);
  }, []);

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

  const canScrollPrev = currentPage > 0 || totalPages > 1;
  const canScrollNext = currentPage < totalPages - 1 || totalPages > 1;

  return (
    <div className={cn(backgroundColor, className)}>
      <div className="container-default flex flex-col items-center justify-center py-8 px-4 md:px-6 lg:px-8">
        {title && (
          <h2
            className="hfn-mb-5 text-center font-playfair"
            style={{ fontSize: '36px', fontWeight: 500, color: '#2E4049' }}
          >
            {title}
          </h2>
        )}
        <div className="relative flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div
            className="relative w-full"
            role="region"
            aria-roledescription="carousel"
          >
            <div className="overflow-hidden">
              <div
                className="flex transition-transform ease-in-out"
                style={{
                  transform: `translate3d(-${currentPage * 100}%, 0px, 0px)`,
                  transitionDuration: prefersReducedMotion ? '0ms' : '500ms',
                }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {Array.from({ length: totalPages }).map((_, pageIndex) => {
                  const startIndex = pageIndex * itemsPerView;
                  const endIndex = Math.min(
                    startIndex + itemsPerView,
                    totalItems
                  );
                  const pageItems = items.slice(startIndex, endIndex);

                  return (
                    <div
                      key={pageIndex}
                      role="group"
                      aria-roledescription="slide"
                      className="min-w-0 shrink-0 grow-0 w-full"
                      aria-current={
                        pageIndex === currentPage ? 'true' : undefined
                      }
                    >
                      <div className="flex -ml-4">
                        {pageItems.map((item) => (
                          <div
                            key={item.id}
                            className="min-w-0 shrink-0 grow-0 pl-4 basis-full sm:basis-1/2 md:basis-1/3"
                          >
                            <div className="text-card-foreground border my-[20px] h-full rounded-[8px] border-none bg-white shadow-none hover:cursor-grab active:cursor-grabbing">
                              <div className="h-full p-[20px]">
                                <img
                                  alt={item.logo.alt || 'Press Release Logo'}
                                  loading="lazy"
                                  width={260}
                                  height={104}
                                  decoding="async"
                                  className="press-image mb-4 w-[auto] h-auto"
                                  src={item.logo.src}
                                />
                                <p className="mb-4 text-sm font-normal text-gray-600">
                                  {item.headline}
                                </p>
                                <SmartLink
                                  href={item.readMoreUrl}
                                  newTab={item.readMoreNewTab ?? true}
                                  className="float-right font-poppins text-sm font-bold text-primary underline"
                                >
                                  Read More
                                </SmartLink>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {totalPages > 1 && (
            <div className="flex w-full items-center justify-between gap-2 md:gap-12 pt-10 px-4">
              <div className="flex-1">
                <div className="flex justify-center gap-1">
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToPage(index)}
                      className={cn(
                        'h-1 flex-1 transition-all rounded',
                        index === currentPage
                          ? 'bg-[#003399]' // Primary blue color
                          : 'bg-gray-300' // Grey for inactive
                      )}
                      style={{
                        transitionDuration: prefersReducedMotion
                          ? '0ms'
                          : '300ms',
                      }}
                      aria-label={`Go to slide ${index + 1}`}
                      type="button"
                    />
                  ))}
                </div>
              </div>
              <div className="flex space-x-2 flex-shrink-0">
                <button
                  onClick={goToPrev}
                  disabled={!canScrollPrev}
                  className={cn(
                    'flex items-center justify-center rounded-full p-2 transition-colors border',
                    !canScrollPrev
                      ? 'cursor-not-allowed border-gray-400 text-gray-400'
                      : 'border-black text-gray-800 hover:text-black'
                  )}
                  aria-label="Previous Slide"
                  type="button"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={goToNext}
                  disabled={!canScrollNext}
                  className={cn(
                    'flex items-center justify-center rounded-full bg-background p-2 transition-colors border border-black text-gray-800 hover:text-black',
                    !canScrollNext && 'cursor-not-allowed opacity-50'
                  )}
                  aria-label="Next Slide"
                  type="button"
                >
                  <ChevronRight className="h-6 w-6" />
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
