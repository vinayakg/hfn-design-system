'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { HFNButton } from '@/components/core/button';
import { ChevronLeft, ChevronRight, CircleArrowRight } from 'lucide-react';

// ============= Types =============

export interface CarouselStatistic {
  label: string;
  value: string;
}

export interface CarouselButton {
  label: string;
  variant?: 'solid' | 'outline' | 'text';
  color?:
    | 'auto'
    | 'primary'
    | 'secondary'
    | 'warning'
    | 'success'
    | 'error'
    | 'default';
  iconName?: string;
  onClick?: () => void;
}

export interface HeroSlide {
  id: string | number;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  imageAlt?: string;
  backgroundColor?: string; // Optional manual background color
  buttons?: CarouselButton[];
  statistics?: CarouselStatistic[];
}

export interface CardSlide {
  id: string | number;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  rating?: number;
  buttonLabel?: string;
  onButtonClick?: () => void;
}

export interface EventSlide {
  id: string | number;
  title: string;
  eventDates?: Array<{
    label: string;
    date: string;
  }>;
  location?: {
    name: string;
    icon?: string;
  };
  image?: string;
  imageAlt?: string;
  buttons?: CarouselButton[];
}

export interface ContentSlide {
  id: string | number;
  category?: string;
  title: string;
  description?: string;
  date?: string;
  image?: string;
  imageAlt?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
}

export interface TestimonialSlide {
  id: string | number;
  title: string;
  author?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

export interface ImageGallerySlide {
  id: string | number;
  image: string;
  imageAlt?: string;
  caption?: string;
}

export interface CaptionedCardSlide {
  id: string | number;
  title: string;
  image: string;
  imageAlt?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

export interface BookSlide {
  id: string | number;
  title: string;
  coverImage: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  rating?: {
    score: number; // 0-5 decimal
    count?: number; // optional review count
  };
  description?: string;
  learnMoreUrl?: string;
  metadata?: Record<string, unknown>; // optional, e.g., author, isbn
}

export interface EventSplitHeroSlide {
  id: string | number;
  title: string;
  batches: Array<{
    id: string;
    label: string;
    dateRange: string; // e.g., "12-14 February 2026" or "28 February - 02 March 2026"
  }>;
  venue: {
    name: string;
    region?: string;
    mapUrl?: string;
  };
  images: Array<{
    src: string;
    alt: string;
    priority?: boolean;
  }>;
  cta: {
    primary: {
      label: string;
      url: string;
    };
    secondary?: {
      label: string;
      url: string;
    };
  };
}

export interface ResearchHeroSlide {
  id: string | number;
  hero: {
    backgroundImage?: string;
    backdropColor?: string;
    title: string;
    description: string;
    stats?: Array<{
      value: string;
      label: string;
    }>;
  };
  card: {
    category?: string;
    title: string;
    description?: string;
    date?: string;
    ctaLabel?: string;
    ctaUrl?: string;
  };
}

export interface SportsHeroSlideAction {
  label: string;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  fullWidth?: boolean;
}

export interface SportsHeroSlide {
  id: string | number;
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  supportingText?: React.ReactNode;
  image: {
    src: string;
    alt?: string;
    position?: string;
  };
  primaryAction?: SportsHeroSlideAction;
  secondaryAction?: SportsHeroSlideAction & {
    showIcon?: boolean;
  };
}

export type CarouselSlide =
  | HeroSlide
  | CardSlide
  | EventSlide
  | ContentSlide
  | TestimonialSlide
  | ImageGallerySlide
  | BookSlide
  | EventSplitHeroSlide
  | ResearchHeroSlide
  | CaptionedCardSlide
  | SportsHeroSlide;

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

// ============= Helper: Extract Dominant Color from Image =============

const extractDominantColor = (imageUrl: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = imageUrl;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve('rgba(255, 255, 255, 0.65)');
          return;
        }

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        let r = 0,
          g = 0,
          b = 0;
        let count = 0;

        // Sample pixels (every 10th pixel for performance)
        for (let i = 0; i < data.length; i += 40) {
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          count++;
        }

        r = Math.floor(r / count);
        g = Math.floor(g / count);
        b = Math.floor(b / count);

        // Create a gradient based on the dominant color
        const lighterR = Math.min(255, r + 80);
        const lighterG = Math.min(255, g + 80);
        const lighterB = Math.min(255, b + 80);

        const overlayColor = `rgba(${lighterR}, ${lighterG}, ${lighterB}, 0.78)`;
        resolve(overlayColor);
      } catch {
        // Fallback gradient
        resolve('rgba(255, 255, 255, 0.65)');
      }
    };

    img.onerror = () => {
      resolve('rgba(255, 255, 255, 0.65)');
    };
  });
};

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
          const bookSlide = slide as BookSlide;
          if (bookSlide.coverImage?.src) {
            const img = new Image();
            img.src = bookSlide.coverImage.src;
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
          return <HeroSlideComponent slide={slide as HeroSlide} key={index} />;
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
          return <BookSlideComponent slide={slide as BookSlide} key={index} />;
        case 'split':
          return (
            <EventSplitHeroSlideComponent
              slide={slide as EventSplitHeroSlide}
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
            <SportsHeroSlideComponent
              key={index}
              slide={slide as SportsHeroSlide}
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
      const researchSlides = slides as ResearchHeroSlide[];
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
            <ResearchHeroVariantLayout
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

// ============= Slide Components =============

const HeroSlideComponent: React.FC<{ slide: HeroSlide }> = ({ slide }) => {
  const [overlayBackground, setOverlayBackground] = React.useState<string>(
    slide.backgroundColor || 'rgba(255, 255, 255, 0.65)'
  );

  React.useEffect(() => {
    if (!slide.backgroundColor && slide.image) {
      extractDominantColor(slide.image).then((color) => {
        setOverlayBackground(color);
      });
    }
  }, [slide.image, slide.backgroundColor]);

  const statistics = slide.statistics ?? [];
  const statsCount = statistics.length;

  const statisticsGridClass = React.useMemo(() => {
    if (statsCount <= 1) {
      return 'md:grid-cols-1';
    }
    if (statsCount === 2) {
      return 'md:grid-cols-2';
    }
    if (statsCount === 4) {
      return 'md:grid-cols-2 lg:grid-cols-4';
    }
    if (statsCount >= 5) {
      return 'md:grid-cols-3 lg:grid-cols-5';
    }
    return 'md:grid-cols-3';
  }, [statsCount]);

  return (
    <div className="relative flex w-full flex-col items-center justify-center bg-palebrightSky md:bg-transparent">
      <div className="relative w-full max-w-[1214px] px-4 md:px-0">
        <div
          className="relative mx-auto aspect-[1214/619] h-[183px] w-full overflow-hidden md:h-[534px] md:rounded-[14px] lg:h-[590px]"
          role="group"
          aria-roledescription="slide"
        >
          <img
            src={slide.image}
            alt={slide.imageAlt || slide.title}
            className="absolute inset-0 h-full w-full object-cover md:rounded-[14px]"
            crossOrigin="anonymous"
          />

          <div
            className="absolute bottom-0 flex h-[20%] min-h-[80px] w-full flex-col items-start justify-center p-6 backdrop-blur-[5px] md:inset-0 md:h-full md:w-[50%] md:items-start md:justify-start md:rounded-l-[14px] md:backdrop-blur-[12px] lg:w-[40%] lg:items-start lg:justify-center"
            style={{ background: overlayBackground }}
          >
            <div className="max-w-lg text-left">
              {slide.subtitle ? (
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-charcoalBlack md:mb-4 md:text-base">
                  {slide.subtitle}
                </p>
              ) : null}

              <h2 className="mb-3 font-playfair text-2xl font-bold leading-7 text-charcoalBlack md:hidden">
                {slide.title}
              </h2>

              {slide.description ? (
                <p className="mb-6 font-poppins text-base leading-6 text-charcoalBlack md:hidden">
                  {slide.description}
                </p>
              ) : null}

              <h2 className="mb-[32px] hidden min-h-[46px] font-playfair text-[38px] font-bold leading-[46px] text-charcoalBlack md:block">
                {slide.title}
              </h2>

              {slide.description ? (
                <p className="mb-[68px] hidden min-h-[28px] font-poppins text-xl font-normal leading-[28px] text-charcoalBlack md:block lg:mb-[98px]">
                  {slide.description}
                </p>
              ) : null}

              {slide.buttons && slide.buttons.length > 0 && (
                <div className="flex h-[60px] min-h-[60px] flex-wrap items-center justify-start gap-[14px] md:flex-nowrap md:items-center md:justify-start md:gap-5">
                  {slide.buttons.map((button, idx) => {
                    const buttonVariant = button.variant || 'solid';
                    const isOutline = buttonVariant === 'outline';
                    return (
                      <HFNButton
                        key={`${button.label}-${idx}`}
                        label={button.label}
                        variant={buttonVariant}
                        color={button.color || 'auto'}
                        iconName={button.iconName}
                        iconPosition="right"
                        onClick={button.onClick}
                        className={cn(
                          'min-h-[36px] rounded-[14px] text-sm font-medium leading-[24px] md:h-[60px] md:text-base',
                          isOutline
                            ? 'h-[36px] min-w-[100px] border-2 border-white bg-transparent px-[18px] py-[14px] font-poppins text-white hover:bg-white/10 md:w-[70%] md:py-[20px]'
                            : 'h-[36px] min-w-[135px] bg-primary px-[20px] font-inter text-white shadow hover:bg-primary/90 md:w-[90%]'
                        )}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {statsCount > 0 && (
          <div className="relative z-10 mt-[1.5rem] flex w-full justify-center md:mt-[-75px]">
            <div
              className={cn(
                'grid w-[90%] grid-cols-1 divide-y divide-gray-200 rounded-[14px] border border-gray-300 bg-white px-4 py-3 text-center shadow-md md:grid-cols-3 md:px-6 md:py-5',
                statisticsGridClass,
                statsCount > 1 ? 'md:divide-x md:divide-y-0' : 'md:divide-y-0'
              )}
            >
              {statistics.map((stat, idx) => (
                <div
                  key={`${stat.label}-${idx}`}
                  className="flex flex-row items-center justify-between p-2 md:flex-col md:gap-2 md:p-4"
                >
                  <div className="text-left font-poppins text-base font-semibold leading-6 text-gray-900 md:text-center">
                    {stat.label}
                  </div>
                  <div className="text-right font-poppins text-xl font-light leading-[22px] text-secondary md:text-center md:text-[28px] md:leading-[42px]">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const SportsHeroSlideComponent: React.FC<{
  slide: SportsHeroSlide;
  isActive: boolean;
  showArrows: boolean;
  goToNext: () => void;
  goToPrev: () => void;
  disablePrev: boolean;
  disableNext: boolean;
}> = ({
  slide,
  isActive,
  showArrows,
  goToNext,
  goToPrev,
  disablePrev,
  disableNext,
}) => {
  const renderAction = (
    action: SportsHeroSlideAction | undefined,
    variant: 'primary' | 'secondary'
  ) => {
    if (!action) return null;

    const baseClasses =
      'inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold rounded-[8px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

    const variantClasses =
      variant === 'primary'
        ? 'bg-white text-black hover:bg-gray-100 border border-[#95AAD5]'
        : 'bg-[#003399] text-white hover:bg-[#00297a] border border-[#003399]';

    const widthClass =
      action.fullWidth === false ? 'px-8 py-2' : 'w-full h-10 px-8 py-2';

    const shouldShowIcon =
      variant === 'secondary' &&
      ((action as SportsHeroSlide['secondaryAction'])?.showIcon ?? true);

    const content = (
      <>
        <span>{action.label}</span>
        {shouldShowIcon && <CircleArrowRight className="h-4 w-4 shrink-0" />}
      </>
    );

    if (action.href) {
      return (
        <a
          href={action.href}
          target={action.target}
          rel={action.rel}
          onClick={action.onClick}
          className={cn(baseClasses, variantClasses, widthClass, 'text-center')}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={action.onClick}
        className={cn(baseClasses, variantClasses, widthClass)}
      >
        {content}
      </button>
    );
  };

  const renderRichText = (content?: React.ReactNode) => {
    if (!content) return null;
    if (typeof content === 'string') {
      return (
        <p className="font-semibold font-publicSans text-base md:text-lg lg:text-[20px] leading-normal text-left text-black whitespace-pre-line">
          {content}
        </p>
      );
    }
    return content;
  };

  return (
    <div className="relative w-full">
      <section className="relative h-full lg:h-[556px] md:h-[450px] min-h-[700px] md:min-h-[450px]">
        <div className="grid grid-cols-12 h-full">
          <div className="col-span-12 md:col-span-4 bg-white flex items-center justify-center">
            <div className="flex w-[88%] md:w-[70%] flex-col justify-between gap-6 py-10 md:py-0">
              <div className="space-y-4">
                {slide.eyebrow && (
                  <span className="text-sm font-semibold uppercase tracking-wide text-[#003399]">
                    {slide.eyebrow}
                  </span>
                )}
                <h1 className="font-playfair text-[24px] md:text-[36px] lg:text-[48px] leading-[1] font-bold text-black text-left">
                  {slide.title}
                </h1>
                {renderRichText(slide.description)}
                {renderRichText(slide.supportingText)}
              </div>
              {(slide.primaryAction || slide.secondaryAction) && (
                <div className="flex flex-col gap-4">
                  {renderAction(slide.primaryAction, 'primary')}
                  {renderAction(slide.secondaryAction, 'secondary')}
                </div>
              )}
            </div>
          </div>
          <div className="col-span-12 md:col-span-8 relative bg-gray-300">
            <div className="relative w-full h-[280px] md:h-[450px] lg:h-[556px] overflow-hidden">
              <img
                src={slide.image.src}
                alt={slide.image.alt || slide.title}
                className="absolute inset-0 h-full w-full object-cover"
                style={{
                  objectPosition: slide.image.position || 'center top',
                }}
              />
            </div>
            {isActive && showArrows && (
              <div className="absolute inset-x-0 bottom-3 px-4 md:px-0 z-20 flex justify-end">
                <div className="flex items-center gap-4">
                  <button
                    onClick={goToPrev}
                    className={cn(
                      'p-3 rounded-full border border-white/70 text-white transition-colors',
                      'hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70',
                      disablePrev && 'opacity-50 cursor-not-allowed'
                    )}
                    aria-label="Previous slide"
                    type="button"
                    disabled={disablePrev}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={goToNext}
                    className={cn(
                      'p-3 rounded-full border border-white/70 text-white transition-colors',
                      'hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70',
                      disableNext && 'opacity-50 cursor-not-allowed'
                    )}
                    aria-label="Next slide"
                    type="button"
                    disabled={disableNext}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

const CardSlideComponent: React.FC<{ slide: CardSlide }> = ({ slide }) => {
  return (
    <div className="p-4">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        {slide.image && (
          <div className="relative h-64 bg-gradient-to-br from-orange-100 to-pink-100">
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title}
              className="w-full h-full object-contain p-4"
            />
          </div>
        )}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {slide.title}
          </h3>
          {slide.subtitle && (
            <p className="text-sm text-gray-600 mb-3">{slide.subtitle}</p>
          )}
          {slide.rating && (
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, idx) => (
                <span
                  key={idx}
                  className={cn(
                    'text-lg',
                    idx < Math.floor(slide.rating!)
                      ? 'text-yellow-400'
                      : idx < slide.rating!
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                  )}
                >
                  ★
                </span>
              ))}
            </div>
          )}
          {slide.description && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
              {slide.description}
            </p>
          )}
          {slide.buttonLabel && (
            <button
              onClick={slide.onButtonClick}
              className="text-orange-600 hover:text-orange-700 font-medium text-sm"
            >
              {slide.buttonLabel} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const EventSlideComponent: React.FC<{ slide: EventSlide }> = ({ slide }) => {
  return (
    <div className="relative h-full min-h-[300px] rounded-2xl overflow-hidden mx-4">
      <div className="flex flex-col md:flex-row h-full">
        {/* Left Content */}
        <div className="flex-1 p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              {slide.title}
            </h3>

            {slide.eventDates && slide.eventDates.length > 0 && (
              <div className="space-y-3 mb-6">
                {slide.eventDates.map((dateInfo, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="bg-blue-600 text-white rounded p-2 text-xs font-medium">
                      📅
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {dateInfo.label}
                      </p>
                      <p className="text-gray-600 text-sm">{dateInfo.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {slide.location && (
              <div className="flex items-center gap-2 text-gray-700 mb-6">
                <span>📍</span>
                <span className="underline">{slide.location.name}</span>
              </div>
            )}
          </div>

          {slide.buttons && slide.buttons.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {slide.buttons.map((button, idx) => (
                <HFNButton
                  key={idx}
                  label={button.label}
                  variant={button.variant || 'outline'}
                  color={button.color || 'primary'}
                  iconName={button.iconName}
                  onClick={button.onClick}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Image */}
        {slide.image && (
          <div className="flex-1 relative">
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </div>
  );
};

const ContentSlideComponent: React.FC<{ slide: ContentSlide }> = ({
  slide,
}) => {
  return (
    <div className="relative h-full min-h-[400px]">
      {/* Background Image */}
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

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-center">
            {/* Left Side - Text Content */}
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

            {/* Right Side - Card */}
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

const TestimonialSlideComponent: React.FC<{ slide: TestimonialSlide }> = ({
  slide,
}) => {
  return (
    <div className="relative h-full min-h-[300px] flex items-center">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center">
          {/* Left Side - Book Image */}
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

          {/* Right Side - Content */}
          <div className="flex-1 bg-white/95 rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {slide.title}
            </h3>
            {slide.author && (
              <p className="text-orange-600 font-medium mb-4">{slide.author}</p>
            )}
            {slide.description && (
              <p className="text-gray-600 text-base leading-relaxed">
                {slide.description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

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

const CaptionedCardSlideComponent: React.FC<{
  slide: CaptionedCardSlide;
  isActive?: boolean;
}> = ({ slide, isActive = false }) => {
  const hasHref =
    typeof slide.href === 'string' && slide.href.trim().length > 0;
  const handleClick =
    typeof slide.onClick === 'function' ? slide.onClick : undefined;

  const cardContent = (
    <div
      className={cn(
        'group block h-full transition-transform duration-500 ease-in-out',
        isActive ? 'scale-[1.04]' : 'hover:scale-[1.02]'
      )}
      style={{
        width: '600px',
        maxWidth: '100%',
        height: '400px',
      }}
    >
      <div
        className={cn(
          'flex h-full flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition-shadow duration-300',
          isActive ? 'shadow-2xl' : 'group-hover:shadow-md'
        )}
      >
        <div
          className="flex-1 overflow-hidden bg-gray-100"
          style={{ minHeight: 0 }}
        >
          <img
            src={slide.image}
            alt={slide.imageAlt || slide.title}
            className={cn(
              'h-full w-full object-cover transition-transform duration-700',
              isActive ? 'scale-110' : 'group-hover:scale-105'
            )}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="bg-black px-4 py-3">
          <p
            className="truncate text-xs font-semibold uppercase tracking-[0.15em] text-white"
            title={slide.title}
          >
            {slide.title}
          </p>
        </div>
      </div>
    </div>
  );

  if (hasHref) {
    const rel =
      slide.rel || (slide.target === '_blank' ? 'noopener noreferrer' : '');
    return (
      <a
        href={slide.href!.trim()}
        target={slide.target}
        rel={rel || undefined}
        className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-black/60 focus-visible:ring-offset-2"
        aria-label={slide.title}
      >
        {cardContent}
      </a>
    );
  }

  if (handleClick) {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="block h-full w-full cursor-pointer bg-transparent p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-black/60 focus-visible:ring-offset-2"
        aria-label={slide.title}
      >
        {cardContent}
      </button>
    );
  }

  return cardContent;
};

const BookSlideComponent: React.FC<{ slide: BookSlide }> = ({ slide }) => {
  const [imageError, setImageError] = React.useState(false);

  const renderStars = (score: number) => {
    const fullStars = Math.floor(score);
    const hasHalfStar = score % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div
        className="flex items-center gap-0.5 justify-center"
        style={{ lineHeight: 1 }}
      >
        {Array.from({ length: fullStars }).map((_, i) => (
          <span key={`full-${i}`} className="text-yellow-400 text-base">
            ★
          </span>
        ))}
        {hasHalfStar && <span className="text-yellow-400 text-base">☆</span>}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <span key={`empty-${i}`} className="text-gray-300 text-base">
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div
      className="flex flex-col justify-between"
      style={{
        height: '520px',
        padding: '24px',
        borderRadius: '12px',
        background: '#FFF6F4',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
      }}
      role="group"
      aria-roledescription="book card"
    >
      {/* Book Cover Image */}
      <div
        className="flex items-center justify-center flex-shrink-0"
        style={{
          height: '160px',
          width: '100%',
          marginBottom: '16px',
        }}
      >
        {imageError ? (
          <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
            <span className="text-gray-400 text-4xl">📚</span>
          </div>
        ) : (
          <img
            src={slide.coverImage.src}
            alt={slide.coverImage.alt}
            className="block"
            style={{
              maxHeight: '160px',
              maxWidth: '80%',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
            }}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      {/* Title */}
      <h3
        className="text-gray-900 text-center"
        style={{
          fontWeight: 600,
          fontSize: '16px',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          marginBottom: '4px',
        }}
      >
        {slide.title}
      </h3>

      {/* Rating */}
      {slide.rating && (
        <div
          className="flex flex-col items-center"
          style={{
            gap: '4px',
            marginBottom: '12px',
          }}
        >
          {renderStars(slide.rating.score)}
          {slide.rating.count && (
            <p
              className="text-center"
              style={{
                fontSize: '12px',
                color: '#666',
              }}
            >
              ({slide.rating.count} reviews)
            </p>
          )}
        </div>
      )}

      {/* Description */}
      {slide.description && (
        <p
          className="text-gray-800 flex-1"
          style={{
            fontSize: '14px',
            lineHeight: 1.5,
            color: '#444',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            marginBottom: '20px',
          }}
        >
          {slide.description}
        </p>
      )}

      {/* CTA Button */}
      {slide.learnMoreUrl && (
        <a
          href={slide.learnMoreUrl}
          className="inline-block text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 self-center"
          style={{
            padding: '8px 20px',
            borderRadius: '10px',
            border: '2px solid #FF7A1A',
            background: '#fff',
            color: '#FF7A1A',
            fontSize: '14px',
            width: '100%',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 122, 26, 0.06)';
            e.currentTarget.style.boxShadow =
              '0 2px 10px rgba(255, 122, 26, 0.12)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#fff';
            e.currentTarget.style.boxShadow = 'none';
          }}
          aria-label={`Learn more about ${slide.title}`}
        >
          Learn More
        </a>
      )}
    </div>
  );
};

// ============= Event Split Hero Slide Component =============

const EventSplitHeroSlideComponent: React.FC<{
  slide: EventSplitHeroSlide;
  goToNext: () => void;
  goToPrev: () => void;
  showArrows?: boolean;
}> = ({ slide, goToNext, goToPrev, showArrows }) => {
  const [imageError, setImageError] = React.useState(false);
  const firstImage = slide.images[0];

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
      {/* Left Panel - Content Overlay */}
      <div
        className="relative p-6 md:p-8 lg:p-10 flex flex-col justify-center"
        style={{
          background: '#F0ECE3',
          backdropFilter: 'blur(10px)',
          minHeight: '520px',
        }}
      >
        {/* Event Title */}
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

        {/* Batch Date Groups */}
        <div className="space-y-3 mb-6">
          {slide.batches.map((batch) => (
            <div
              key={batch.id}
              className="rounded-lg px-4 py-3 flex items-center justify-between"
              style={{
                background: 'rgba(209, 204, 195, 0.65)',
              }}
            >
              {/* Batch Label with Icon */}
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

              {/* Date Range */}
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

        {/* Venue */}
        {slide.venue && (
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
        )}

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-auto">
          {slide.cta.secondary && (
            <a
              href={slide.cta.secondary.url}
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
              {slide.cta.secondary.label}
            </a>
          )}
          <a
            href={slide.cta.primary.url}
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
            {slide.cta.primary.label}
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
        </div>
      </div>

      {/* Right Panel - Hero Image with Carousel Controls */}
      <div className="relative w-full min-h-[520px] h-full overflow-hidden flex">
        {/* Hero Image */}
        <div className="relative flex-1">
          {imageError || !firstImage ? (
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
                  <ChevronLeft className="w-4 h-4 text-gray-800" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next slide"
                  className="bg-white/90 rounded-full p-2 shadow flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <ChevronRight className="w-4 h-4 text-gray-800" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ResearchHeroVariantLayout: React.FC<{
  hero: ResearchHeroSlide['hero'];
  slides: ResearchHeroSlide[];
  currentIndex: number;
  goToSlide: (index: number) => void;
  showDots?: boolean;
}> = ({ hero, slides, currentIndex, goToSlide, showDots }) => {
  const totalSlides = slides.length;
  const stats = hero.stats ?? [];

  return (
    <div className="relative w-full">
      <div className="relative flex items-center overflow-hidden rounded-none min-h-[440px] lg:min-h-[500px]">
        {hero.backgroundImage && (
          <img
            src={hero.backgroundImage}
            alt={hero.title}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0" />
        <div className="relative z-10 grid w-full max-w-[1100px] grid-cols-1 items-center gap-8 md:grid-cols-2 p-6 md:p-10 lg:p-14 mx-auto">
          <div className="w-full h-auto md:h-[350px]">
            <div className="rounded bg-black/45 p-6 text-white backdrop-blur-sm h-full">
              <h1 className="mb-4 font-pfDisplay text-3xl font-bold sm:text-2xl md:text-4xl">
                {hero.title}
              </h1>
              <p className="mb-8 text-lg sm:text-base">{hero.description}</p>
              {stats.length > 0 && (
                <div className="grid grid-cols-3 items-center justify-center gap-0 text-center md:gap-4">
                  {stats.map((stat, idx) => (
                    <div
                      key={`${stat.label}-${stat.value}`}
                      className={cn(
                        'h-full border-r-2 border-r-[#fff] font-publicSans px-2',
                        idx === 0 && 'text-left',
                        idx === stats.length - 1 && 'border-r-0'
                      )}
                    >
                      <div className="mb-2 text-xl font-semibold sm:text-2xl md:text-3xl">
                        {stat.value}
                      </div>
                      <div className="text-[10px] sm:text-xs md:text-[13px]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex w-full flex-col items-center gap-4 md:mt-0 mt-6 lg:items-end lg:max-w-[420px]">
            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-[#e6ebf5b3] bg-[#e6ebf5d4] px-2 py-3 sm:px-3 sm:py-4 md:h-[295px]">
              <div className="w-full overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                  aria-live="polite"
                >
                  {slides.map((slide, idx) => {
                    const card = slide.card;
                    return (
                      <div
                        key={slide.id ?? idx}
                        className="min-w-0 shrink-0 grow-0 basis-full p-3 sm:p-4"
                        role="group"
                        aria-roledescription="slide"
                        aria-label={card.title}
                        aria-current={idx === currentIndex ? 'true' : undefined}
                      >
                        <div className="flex h-full w-full flex-col justify-between gap-4 bg-transparent text-card-foreground transition-all duration-500 px-3 py-4 sm:px-4 sm:py-5">
                          <div className="flex items-center justify-between">
                            {card.category && (
                              <span className="rounded-[10px] border border-[#95AAD5] px-[15px] py-[5px] text-sm capitalize">
                                <b>{card.category}</b>
                              </span>
                            )}
                          </div>
                          <div className="space-y-3">
                            <a href={card.ctaUrl ?? '#'}>
                              <h3 className="text-[15px] font-semibold leading-[24px] md:text-[20px] md:leading-[30px] text-slate-900">
                                {card.title}
                              </h3>
                            </a>
                            {card.description && (
                              <p className="line-clamp-3 text-[14px] leading-[22px] text-[#000000] md:text-[16px] md:leading-[24px]">
                                {card.description}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center text-[14px] text-gray-500 md:text-[16px]">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
                              >
                                <path d="M8 2v4" />
                                <path d="M16 2v4" />
                                <rect
                                  width="18"
                                  height="18"
                                  x="3"
                                  y="4"
                                  rx="2"
                                />
                                <path d="M3 10h18" />
                              </svg>
                              {card.date}
                            </div>
                            {card.ctaLabel && card.ctaUrl && (
                              <a
                                className="flex items-center justify-center rounded-xl bg-[#003399] px-4 py-2 text-center text-[14px] font-medium text-white transition-colors hover:bg-[#002277] active:bg-[#001155] sm:justify-start md:text-[16px]"
                                href={card.ctaUrl}
                              >
                                {card.ctaLabel}
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="ml-2 h-5 w-5"
                                >
                                  <circle cx="12" cy="12" r="10" />
                                  <path d="M8 12h8" />
                                  <path d="m12 16 4-4-4-4" />
                                </svg>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {showDots && totalSlides > 1 && (
              <div className="flex justify-center gap-2">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={idx === currentIndex ? 'true' : undefined}
                    aria-pressed={idx === currentIndex}
                    className={cn(
                      'h-2 w-2 rounded-full transition-all',
                      idx === currentIndex && 'scale-110'
                    )}
                    style={{
                      background:
                        idx === currentIndex
                          ? '#ffffff'
                          : 'rgba(156,163,175,1)',
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { HFNCarousel };
