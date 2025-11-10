'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { HFNButton } from '@/components/core/button';
import { cn } from '@/lib/utils';

import {
  BannerHeroSlide,
  CaptionedCardSlide,
  CardSlide,
  CarouselSlide,
  ContentSlide,
  EventSlide,
  OverlayInfoSlide,
  ProductGridSlide,
  SplitHeroSlide,
  SplitShowcaseSlide,
  ImageGallerySlide,
  TestimonialSlide,
} from './types';
import BannerHeroSlideComponent from './components/BannerHeroSlide';
import CaptionedCardSlideComponent from './components/CaptionedCardSlide';
import CardSlideComponent from './components/CardSlide';
import ContentSlideComponent from './components/ContentSlide';
import EventSlideComponent from './components/EventSlide';
import SplitShowcaseSlideComponent from './components/SplitShowcaseSlide';
import ImageGallerySlideComponent from './components/ImageGallerySlide';
import ProductGridSlideComponent from './components/ProductGridSlide';
import SplitHeroSlideComponent from './components/SplitHeroSlide';
import TestimonialSlideComponent from './components/TestimonialSlide';
import { OverlayInfoLayout } from './components/OverlayInfoLayout';

// ============= Carousel Variants =============

const carouselVariants = cva('relative w-full overflow-visible', {
  variants: {
    variant: {
      bannerHero: 'pb-8',
      card: '',
      event: 'bg-gradient-to-r from-purple-50 to-pink-50',
      content: 'bg-black/50',
      testimonial: 'bg-gradient-to-br from-orange-100 to-orange-200',
      imageGallery: '',
      productGrid: 'bg-white',
      split: 'bg-transparent',
      overlayInfo: 'bg-transparent',
      splitHero: 'bg-transparent',
      captionedCard:
        'bg-transparent relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4',
    },
    autoPlay: {
      true: '',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'card',
    autoPlay: false,
  },
});

// ============= Component Props =============

export interface HFNCarouselProps
  extends VariantProps<typeof carouselVariants> {
  variant?:
    | 'bannerHero'
    | 'card'
    | 'event'
    | 'content'
    | 'testimonial'
    | 'imageGallery'
    | 'productGrid'
    | 'split'
    | 'overlayInfo'
    | 'splitHero'
    | 'captionedCard';
  slides: CarouselSlide[];
  className?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  arrowsPosition?: 'inside' | 'outside';
  slidesPerView?: number;
  spaceBetween?: number;
  loop?: boolean;
  onSlideChange?: (index: number) => void;
  // Books carousel specific
  cardsPerView?: {
    desktop?: number;
    tablet?: number;
    mobile?: number;
  };
}

// ============= Main Carousel Component =============

const HFNCarousel = React.forwardRef<HTMLDivElement, HFNCarouselProps>(
  (
    {
      slides,
      variant = 'card',
      className,
      autoPlay = false,
      autoPlayInterval = 5000,
      showDots = true,
      showArrows = true,
      arrowsPosition = 'inside',
      slidesPerView: _slidesPerView = 1,
      spaceBetween: _spaceBetween = 16,
      loop = true,
      onSlideChange,
      cardsPerView,
    },
    ref
  ) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [isHovered, setIsHovered] = React.useState(false);
    const [windowWidth, setWindowWidth] = React.useState(() => {
      if (typeof window !== 'undefined') return window.innerWidth;
      return 1200;
    });
    const [prefersReducedMotion, setPrefersReducedMotion] =
      React.useState(false);
    const touchStartX = React.useRef<number>(0);
    const touchEndX = React.useRef<number>(0);

    const resolvedVariant = (variant ?? 'card') as NonNullable<
      HFNCarouselProps['variant']
    >;
    const totalSlides = slides.length;

    const isProductGridVariant = resolvedVariant === 'productGrid';
    const isBannerHeroVariant = resolvedVariant === 'bannerHero';
    const isSplitVariant = resolvedVariant === 'split';
    const isOverlayInfoVariant = resolvedVariant === 'overlayInfo';
    const isCaptionedCardVariant = resolvedVariant === 'captionedCard';
    const isSplitHeroVariant = resolvedVariant === 'splitHero';
    const isPagedVariant = isProductGridVariant || isCaptionedCardVariant;

    // Responsive cards per view for paged variants (books, captioned cards)
    const getCardsPerView = React.useCallback(() => {
      if (!isPagedVariant) return 1;

      const defaultCards =
        resolvedVariant === 'productGrid'
          ? {
              desktop: 4,
              tablet: 2,
              mobile: 1,
            }
          : {
              desktop: 3,
              tablet: 2,
              mobile: 1,
            };

      const config = cardsPerView
        ? {
            ...defaultCards,
            ...cardsPerView,
          }
        : defaultCards;

      if (windowWidth >= 1024) return config.desktop || defaultCards.desktop;
      if (windowWidth >= 768) return config.tablet || defaultCards.tablet;
      return config.mobile || defaultCards.mobile;
    }, [isPagedVariant, resolvedVariant, cardsPerView, windowWidth]);

    const cardsPerViewCount = getCardsPerView();

    // For paged variants, calculate total pages
    const totalPages = isPagedVariant
      ? Math.ceil(totalSlides / cardsPerViewCount)
      : totalSlides;

    const currentPage = isPagedVariant
      ? Math.floor(currentIndex / cardsPerViewCount)
      : currentIndex;

    // Handle window resize and initial setup
    React.useEffect(() => {
      if (typeof window === 'undefined') return;

      const handleResize = () => {
        setWindowWidth(window.innerWidth);
      };

      // Initialize on mount
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Reset to first page when cardsPerView changes (responsive breakpoint change)
    React.useEffect(() => {
      if (isPagedVariant && currentPage >= totalPages && totalPages > 0) {
        setCurrentIndex(0);
      }
    }, [cardsPerViewCount, isPagedVariant, currentPage, totalPages]);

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

    // Preload images for next page (paged variants)
    React.useEffect(() => {
      if (!isPagedVariant) return;

      const nextPage = currentPage < totalPages - 1 ? currentPage + 1 : 0;
      const startIndex = nextPage * cardsPerViewCount;
      const endIndex = Math.min(startIndex + cardsPerViewCount, totalSlides);

      slides.slice(startIndex, endIndex).forEach((slide) => {
        if (isProductGridVariant) {
          const productSlide = slide as ProductGridSlide;
          if (productSlide.coverImage?.src) {
            const img = new Image();
            img.src = productSlide.coverImage.src;
          }
        } else if (isCaptionedCardVariant) {
          const cardSlide = slide as CaptionedCardSlide;
          if (cardSlide.image) {
            const img = new Image();
            img.src = cardSlide.image;
          }
        }
      });
    }, [
      currentPage,
      isPagedVariant,
      isProductGridVariant,
      isCaptionedCardVariant,
      totalPages,
      cardsPerViewCount,
      totalSlides,
      slides,
    ]);

    const goToNext = React.useCallback(() => {
      if (isProductGridVariant) {
        // Paged navigation (books)
        const nextPage =
          currentPage >= totalPages - 1
            ? loop
              ? 0
              : currentPage
            : currentPage + 1;
        const nextIndex = nextPage * cardsPerViewCount;
        const maxIndex = Math.max(totalSlides - cardsPerViewCount, 0);
        setCurrentIndex(Math.min(nextIndex, maxIndex));
        onSlideChange?.(nextIndex);
      } else if (isCaptionedCardVariant) {
        const nextIndex =
          currentIndex >= totalSlides - 1
            ? loop
              ? 0
              : currentIndex
            : currentIndex + 1;
        setCurrentIndex(nextIndex);
        onSlideChange?.(nextIndex);
      } else {
        const nextIndex =
          currentIndex >= totalSlides - 1
            ? loop
              ? 0
              : currentIndex
            : currentIndex + 1;
        setCurrentIndex(nextIndex);
        onSlideChange?.(nextIndex);
      }
    }, [
      currentIndex,
      currentPage,
      totalSlides,
      totalPages,
      loop,
      onSlideChange,
      isProductGridVariant,
      isCaptionedCardVariant,
      cardsPerViewCount,
    ]);

    const goToPrev = React.useCallback(() => {
      if (isProductGridVariant) {
        // Paged navigation (books)
        const prevPage =
          currentPage <= 0 ? (loop ? totalPages - 1 : 0) : currentPage - 1;
        const prevIndex = prevPage * cardsPerViewCount;
        setCurrentIndex(Math.max(prevIndex, 0));
        onSlideChange?.(prevIndex);
      } else if (isCaptionedCardVariant) {
        const prevIndex =
          currentIndex <= 0 ? (loop ? totalSlides - 1 : 0) : currentIndex - 1;
        setCurrentIndex(prevIndex);
        onSlideChange?.(prevIndex);
      } else {
        const prevIndex =
          currentIndex <= 0 ? (loop ? totalSlides - 1 : 0) : currentIndex - 1;
        setCurrentIndex(prevIndex);
        onSlideChange?.(prevIndex);
      }
    }, [
      currentIndex,
      currentPage,
      totalSlides,
      totalPages,
      loop,
      onSlideChange,
      isProductGridVariant,
      isCaptionedCardVariant,
      cardsPerViewCount,
    ]);

    const autoPlayTimer = React.useRef<ReturnType<typeof setInterval> | null>(
      null
    );

    const clearAutoPlay = React.useCallback(() => {
      if (autoPlayTimer.current) {
        clearInterval(autoPlayTimer.current);
        autoPlayTimer.current = null;
      }
    }, []);

    const restartAutoPlay = React.useCallback(() => {
      clearAutoPlay();
      if (!autoPlay || prefersReducedMotion || isHovered) {
        return;
      }
      autoPlayTimer.current = setInterval(() => {
        goToNext();
      }, autoPlayInterval);
    }, [
      autoPlay,
      autoPlayInterval,
      prefersReducedMotion,
      isHovered,
      clearAutoPlay,
      goToNext,
    ]);

    const goToSlide = React.useCallback(
      (index: number) => {
        if (isProductGridVariant) {
          // For books, index represents page number
          const slideIndex = index * cardsPerViewCount;
          setCurrentIndex(
            Math.min(slideIndex, totalSlides - cardsPerViewCount)
          );
          onSlideChange?.(slideIndex);
        } else {
          const slideIndex = Math.max(0, Math.min(index, totalSlides - 1));
          setCurrentIndex(slideIndex);
          onSlideChange?.(slideIndex);
        }
        if (autoPlay) {
          restartAutoPlay();
        }
      },
      [
        onSlideChange,
        isProductGridVariant,
        cardsPerViewCount,
        totalSlides,
        autoPlay,
        restartAutoPlay,
      ]
    );

    React.useEffect(() => {
      if (autoPlay && !isHovered && !prefersReducedMotion) {
        restartAutoPlay();
      } else {
        clearAutoPlay();
      }
      return () => clearAutoPlay();
    }, [
      autoPlay,
      isHovered,
      prefersReducedMotion,
      restartAutoPlay,
      clearAutoPlay,
    ]);

    React.useEffect(() => {
      return () => clearAutoPlay();
    }, [clearAutoPlay]);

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

    const canScrollPrev = React.useMemo(() => {
      if (isPagedVariant) {
        return loop || currentPage > 0;
      }
      return loop || currentIndex > 0;
    }, [isPagedVariant, loop, currentPage, currentIndex]);

    const canScrollNext = React.useMemo(() => {
      if (isPagedVariant) {
        return loop || currentPage < totalPages - 1;
      }
      return loop || currentIndex < totalSlides - 1;
    }, [
      isPagedVariant,
      loop,
      currentPage,
      currentIndex,
      totalPages,
      totalSlides,
    ]);

    const renderSlide = (slide: CarouselSlide, index: number) => {
      switch (resolvedVariant) {
        case 'bannerHero':
          return (
            <BannerHeroSlideComponent
              slide={slide as BannerHeroSlide}
              key={index}
            />
          );
        case 'card':
          return <CardSlideComponent slide={slide as CardSlide} key={index} />;
        case 'event':
          return (
            <EventSlideComponent slide={slide as EventSlide} key={index} />
          );
        case 'content':
          return (
            <ContentSlideComponent slide={slide as ContentSlide} key={index} />
          );
        case 'testimonial':
          return (
            <TestimonialSlideComponent
              slide={slide as TestimonialSlide}
              key={index}
            />
          );
        case 'imageGallery':
          return (
            <ImageGallerySlideComponent
              slide={slide as ImageGallerySlide}
              key={index}
            />
          );
        case 'productGrid':
          return (
            <ProductGridSlideComponent
              slide={slide as ProductGridSlide}
              key={index}
            />
          );
        case 'split':
          return (
            <SplitShowcaseSlideComponent
              slide={slide as SplitShowcaseSlide}
              key={index}
              goToNext={goToNext}
              goToPrev={goToPrev}
              showArrows={showArrows}
            />
          );
        case 'captionedCard':
          return (
            <CaptionedCardSlideComponent
              slide={slide as CaptionedCardSlide}
              key={index}
              isActive={index === currentIndex}
            />
          );
        case 'splitHero':
          return (
            <SplitHeroSlideComponent
              key={index}
              slide={slide as SplitHeroSlide}
              isActive={index === currentIndex}
              showArrows={showArrows}
              goToNext={goToNext}
              goToPrev={goToPrev}
              disablePrev={!loop && !canScrollPrev}
              disableNext={!loop && !canScrollNext}
            />
          );
        default:
          return <CardSlideComponent slide={slide as CardSlide} key={index} />;
      }
    };

    // Keyboard navigation
    const handleKeyDown = React.useCallback(
      (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToPrev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToNext();
        }
      },
      [goToPrev, goToNext]
    );

    if (isOverlayInfoVariant) {
      const researchSlides = slides as OverlayInfoSlide[];
      const heroData = researchSlides[0]?.hero;

      return (
        <div
          ref={ref}
          className={cn(
            carouselVariants({ variant: resolvedVariant }),
            className
          )}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onKeyDown={handleKeyDown}
          role="region"
          aria-label="Research insights carousel"
          tabIndex={0}
        >
          {heroData ? (
            <OverlayInfoLayout
              hero={heroData}
              slides={researchSlides}
              currentIndex={currentIndex}
              goToSlide={goToSlide}
              showDots={showDots}
            />
          ) : null}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          carouselVariants({ variant: resolvedVariant }),
          className
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        role="region"
        aria-label={
          isProductGridVariant
            ? 'Featured books carousel'
            : isSplitVariant
              ? 'Event spotlight carousel'
              : isOverlayInfoVariant
                ? 'Research insights carousel'
                : isCaptionedCardVariant
                  ? 'Featured stories carousel'
                  : isSplitHeroVariant
                    ? 'Sports hero carousel'
                    : 'Carousel'
        }
        tabIndex={0}
      >
        {/* Slides Container */}
        <div
          className={cn(
            'relative overflow-hidden',
            isCaptionedCardVariant && 'pb-3'
          )}
          style={
            isProductGridVariant
              ? { padding: '32px 24px' }
              : isCaptionedCardVariant
                ? { padding: '0 0 8px' }
                : undefined
          }
        >
          <div
            className="flex transition-transform ease-in-out"
            style={{
              transform: isPagedVariant
                ? `translateX(-${currentPage * 100}%)`
                : `translateX(-${currentIndex * 100}%)`,
              transitionDuration: prefersReducedMotion ? '0ms' : '500ms',
            }}
          >
            {isPagedVariant
              ? Array.from({ length: totalPages }).map((_, pageIndex) => {
                  const pageSlides = slides.slice(
                    pageIndex * cardsPerViewCount,
                    (pageIndex + 1) * cardsPerViewCount
                  );
                  const itemsInPage = pageSlides.length || 1;
                  const effectiveColumns = Math.min(
                    cardsPerViewCount,
                    itemsInPage
                  );
                  const gap = isCaptionedCardVariant ? 20 : 24;
                  const flexBasis = `calc((100% - (${effectiveColumns - 1} * ${gap}px)) / ${effectiveColumns})`;

                  return (
                    <div
                      key={pageIndex}
                      className={cn(
                        'flex-shrink-0 w-full flex items-stretch',
                        isCaptionedCardVariant && 'justify-center'
                      )}
                      style={{ gap: `${gap}px` }}
                      role="group"
                      aria-roledescription="slide"
                      aria-current={
                        pageIndex === currentPage ? 'true' : undefined
                      }
                    >
                      {pageSlides.map((slide, slideIndex) => (
                        <div
                          key={slideIndex}
                          style={{
                            flex: `0 0 ${flexBasis}`,
                            maxWidth: flexBasis,
                            display: 'flex',
                            alignItems: 'stretch',
                          }}
                        >
                          {renderSlide(
                            slide,
                            pageIndex * cardsPerViewCount + slideIndex
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })
              : // Other variants: single slide per view
                slides.map((slide, index) => (
                  <div key={index} className="flex-shrink-0 w-full">
                    {renderSlide(slide, index)}
                  </div>
                ))}
          </div>
        </div>

        {/* Navigation Arrows - For Hero Variant - Bottom Right of Image Section */}
        {showArrows && isBannerHeroVariant && (
          <div className="absolute bottom-[209px] md:bottom-[225px] right-8 md:right-12 z-30 flex gap-2">
            <HFNButton
              type="button"
              onClick={goToPrev}
              variant="outline"
              color="auto"
              className={cn(
                'h-9 w-9 md:h-10 md:w-10 rounded-full border-2 border-white bg-transparent p-0',
                'flex items-center justify-center transition-all duration-300 hover:bg-white/10',
                'disabled:cursor-not-allowed disabled:opacity-40'
              )}
              disabled={!loop && !canScrollPrev}
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4 text-white md:h-5 md:w-5" />
            </HFNButton>
            <HFNButton
              type="button"
              onClick={goToNext}
              variant="outline"
              color="auto"
              className={cn(
                'h-9 w-9 md:h-10 md:w-10 rounded-full border-2 border-white bg-transparent p-0',
                'flex items-center justify-center transition-all duration-300 hover:bg-white/10',
                'disabled:cursor-not-allowed disabled:opacity-40'
              )}
              disabled={!loop && !canScrollNext}
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4 text-white md:h-5 md:w-5" />
            </HFNButton>
          </div>
        )}

        {/* Books Variant - Progress Bar & Navigation */}
        {isProductGridVariant && totalPages > 1 && (
          <div
            className="flex items-center"
            style={{
              margin: '20px auto',
              gap: '12px',
              maxWidth: '90%',
            }}
            role="tablist"
            aria-label="carousel pages"
          >
            {/* Progress Bar Segments */}
            <div className="flex items-center flex-1" style={{ gap: '4px' }}>
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className="transition-all"
                  style={{
                    flex: 1,
                    height: '4px',
                    borderRadius: '2px',
                    background: index === currentPage ? '#FF7A1A' : '#E0E0E0',
                    border: 'none',
                    cursor: 'pointer',
                    transitionDuration: prefersReducedMotion ? '0ms' : '300ms',
                  }}
                  aria-label={`Go to page ${index + 1}`}
                  aria-pressed={index === currentPage}
                  aria-current={index === currentPage ? 'page' : undefined}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            {showArrows && (
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={goToPrev}
                  className="rounded-full flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                  style={{
                    width: '36px',
                    height: '36px',
                    minWidth: '36px',
                    minHeight: '36px',
                    border: '1px solid #E0E0E0',
                    background: '#fff',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                    opacity: !loop && !canScrollPrev ? 0.4 : 1,
                    cursor: !loop && !canScrollPrev ? 'not-allowed' : 'pointer',
                    transitionDuration: prefersReducedMotion ? '0ms' : '300ms',
                  }}
                  disabled={!loop && !canScrollPrev}
                  aria-label="Previous slide"
                  tabIndex={!loop && !canScrollPrev ? -1 : 0}
                >
                  <ChevronLeft className="w-4 h-4 text-gray-700" />
                </button>
                <button
                  onClick={goToNext}
                  className="rounded-full flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                  style={{
                    width: '36px',
                    height: '36px',
                    minWidth: '36px',
                    minHeight: '36px',
                    border: '1px solid #E0E0E0',
                    background: '#fff',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                    opacity: !loop && !canScrollNext ? 0.4 : 1,
                    cursor: !loop && !canScrollNext ? 'not-allowed' : 'pointer',
                    transitionDuration: prefersReducedMotion ? '0ms' : '300ms',
                  }}
                  disabled={!loop && !canScrollNext}
                  aria-label="Next slide"
                  tabIndex={!loop && !canScrollNext ? -1 : 0}
                >
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Navigation Arrows - For Other Variants */}
        {showArrows &&
          !isBannerHeroVariant &&
          !isSplitVariant &&
          !isProductGridVariant &&
          !isCaptionedCardVariant &&
          !isSplitHeroVariant && (
            <div
              className={cn(
                'absolute z-10 flex gap-2',
                arrowsPosition === 'inside'
                  ? 'bottom-6 right-6'
                  : 'bottom-0 -right-16 flex-col'
              )}
            >
              <button
                onClick={goToPrev}
                className={cn(
                  'bg-white/90 hover:bg-white shadow-lg',
                  'rounded-full p-1.5 transition-all duration-300',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  'border border-gray-200'
                )}
                disabled={!loop && !canScrollPrev}
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4 text-gray-800" />
              </button>
              <button
                onClick={goToNext}
                className={cn(
                  'bg-white/90 hover:bg-white shadow-lg',
                  'rounded-full p-1.5 transition-all duration-300',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  'border border-gray-200'
                )}
                disabled={!loop && !canScrollNext}
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4 text-gray-800" />
              </button>
            </div>
          )}

        {showArrows && isCaptionedCardVariant && totalPages > 1 && (
          <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 sm:px-4">
            <button
              onClick={goToPrev}
              className={cn(
                'pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/90 text-gray-900 shadow transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-black/40 focus:ring-offset-2',
                !loop && !canScrollPrev && 'opacity-40 cursor-not-allowed'
              )}
              disabled={!loop && !canScrollPrev}
              aria-label="Previous slide"
              type="button"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={goToNext}
              className={cn(
                'pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/90 text-gray-900 shadow transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-black/40 focus:ring-offset-2',
                !loop && !canScrollNext && 'opacity-40 cursor-not-allowed'
              )}
              disabled={!loop && !canScrollNext}
              aria-label="Next slide"
              type="button"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Dots Navigation - Hidden for Hero and Books Variants */}
        {showDots &&
          !isBannerHeroVariant &&
          !isSplitVariant &&
          !isProductGridVariant &&
          !isCaptionedCardVariant &&
          !isSplitHeroVariant && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={cn(
                    'w-2 h-2 rounded-full transition-all duration-300',
                    currentIndex === index
                      ? 'bg-white w-8'
                      : 'bg-white/50 hover:bg-white/75'
                  )}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

        {showDots && isCaptionedCardVariant && totalSlides > 1 && (
          <div className="flex justify-center gap-3 pt-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={cn(
                  'h-2.5 w-2.5 rounded-full border border-gray-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-black/40 focus:ring-offset-2',
                  currentIndex === index
                    ? 'bg-gray-900 border-gray-900 scale-110'
                    : 'bg-white/80 hover:bg-gray-300'
                )}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentIndex === index ? 'true' : undefined}
                type="button"
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

HFNCarousel.displayName = 'HFNCarousel';

export { HFNCarousel };
export type {
  BannerHeroSlide,
  CaptionedCardSlide,
  CardSlide,
  CarouselSlide,
  ContentSlide,
  EventSlide,
  OverlayInfoSlide,
  ProductGridSlide,
  SplitHeroSlide,
  SplitShowcaseSlide,
  ImageGallerySlide,
  TestimonialSlide,
} from './types';
