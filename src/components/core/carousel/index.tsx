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
  CommunityTestimonialSlide,
  ContentSlide,
  EventSlide,
  EventHeroSlide,
  GenericCardSlide,
  ImpactCardSlide,
  OverlayInfoSlide,
  ProductGridSlide,
  SplitHeroSlide,
  SplitShowcaseSlide,
  ImageGallerySlide,
  TestimonialSlide,
  PlayerTestimonialSlide,
} from './types';
import BannerHeroSlideComponent from './components/BannerHeroSlide';
import CaptionedCardSlideComponent from './components/CaptionedCardSlide';
import CardSlideComponent from './components/CardSlide';
import CommunityTestimonialSlideComponent from './components/CommunityTestimonialSlide';
import ContentSlideComponent from './components/ContentSlide';
import EventSlideComponent from './components/EventSlide';
import EventHeroSlideComponent from './components/EventHeroSlide';
import GenericCardSlideComponent from './components/GenericCardSlide';
import ImpactCardSlideComponent from './components/ImpactCardSlide';
import SplitShowcaseSlideComponent from './components/SplitShowcaseSlide';
import ImageGallerySlideComponent from './components/ImageGallerySlide';
import ProductGridSlideComponent from './components/ProductGridSlide';
import SplitHeroSlideComponent from './components/SplitHeroSlide';
import TestimonialSlideComponent from './components/TestimonialSlide';
import PlayerTestimonialSlideComponent from './components/PlayerTestimonialSlide';
import { OverlayInfoLayout } from './components/OverlayInfoLayout';

// ============= Carousel Variants =============

const carouselVariants = cva('relative w-full overflow-visible', {
  variants: {
    variant: {
      bannerHero: 'pb-8',
      card: '',
      event: 'bg-gradient-to-r from-purple-50 to-pink-50',
      eventHero: 'bg-transparent',
      generic: 'bg-transparent',
      content: 'bg-black/50',
      testimonial: 'bg-gradient-to-br from-orange-100 to-orange-200',
      imageGallery: '',
      productGrid: 'bg-white',
      split: 'bg-transparent',
      overlayInfo: 'bg-transparent',
      splitHero: 'bg-transparent',
      captionedCard:
        'bg-transparent relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4',
      impactCard: 'bg-background',
      communityTestimonial: 'bg-background',
      playerTestimonial: 'bg-transparent',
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
    | 'eventHero'
    | 'generic'
    | 'content'
    | 'testimonial'
    | 'imageGallery'
    | 'productGrid'
    | 'split'
    | 'overlayInfo'
    | 'splitHero'
    | 'captionedCard'
    | 'impactCard'
    | 'communityTestimonial'
    | 'playerTestimonial';
  slides: CarouselSlide[];
  wrapperClass?: string;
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
    desktop: number;
    tablet: number;
    mobile: number;
  };
  // Impact card variant specific
  sectionTitle?: string;
  // Player testimonial variant specific
  backgroundImage?: string;
  sectionTitleText?: string;
  /** Background color class for generic variant (e.g. "hfn-bg-blue-P50", "hfn-bg-background-light"). Defaults to transparent when not provided. */
  backgroundColorClassName?: string;
  /** Generic variant only: number of cards to show (4, 3, or 2). Default 4. Overrides cardsPerView when set. */
  cardsToShow?: 4 | 3 | 2;
  displayAvatar?: boolean;
}

// ============= Main Carousel Component =============

const HFNCarousel = React.forwardRef<HTMLDivElement, HFNCarouselProps>(
  (
    {
      slides,
      wrapperClass,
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
      cardsPerView = { desktop: 4, tablet: 3, mobile: 1 },
      sectionTitle,
      backgroundImage,
      sectionTitleText,
      backgroundColorClassName,
      cardsToShow = 4,
      displayAvatar = false,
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
    const impactCardContainerRef = React.useRef<HTMLDivElement>(null);
    const [cardWidth, setCardWidth] = React.useState<number>(0);
    const [genericContainerWidth, setGenericContainerWidth] =
      React.useState<number>(0);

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
    const isImpactCardVariant = resolvedVariant === 'impactCard';
    const isCommunityTestimonialVariant =
      resolvedVariant === 'communityTestimonial';
    const isImageGalleryVariant = resolvedVariant === 'imageGallery';
    const isPlayerTestimonialVariant = resolvedVariant === 'playerTestimonial';
    const isEventHeroVariant = resolvedVariant === 'eventHero';
    const isGenericVariant = resolvedVariant === 'generic';
    const isPagedVariant =
      isProductGridVariant ||
      isCaptionedCardVariant ||
      isCommunityTestimonialVariant;

    // Generic variant: cardsToShow (4|3|2) maps to responsive counts
    const genericCardsConfig = React.useMemo(() => {
      if (cardsToShow === 2) return { desktop: 2, tablet: 2, mobile: 1 };
      if (cardsToShow === 3) return { desktop: 3, tablet: 3, mobile: 1 };
      return { desktop: 4, tablet: 3, mobile: 1 };
    }, [cardsToShow]);

    // Responsive cards per view for paged variants (books, captioned cards), impact cards, and generic
    const getCardsPerView = React.useCallback(() => {
      if (!isPagedVariant && !isImpactCardVariant && !isGenericVariant)
        return 1;

      const defaultCards = isGenericVariant
        ? genericCardsConfig
        : (cardsPerView ?? { desktop: 4, tablet: 3, mobile: 1 });

      if (windowWidth >= 1024) return defaultCards.desktop;
      if (windowWidth >= 768) return defaultCards.tablet;
      return defaultCards.mobile;
    }, [
      isPagedVariant,
      isImpactCardVariant,
      isGenericVariant,
      cardsPerView,
      genericCardsConfig,
      windowWidth,
    ]);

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

    // Measure card width for impact card and event carousel variants (single card navigation)
    React.useEffect(() => {
      if (
        (!isImpactCardVariant && !isGenericVariant) ||
        !impactCardContainerRef.current
      )
        return;

      const updateCardWidth = () => {
        const container = impactCardContainerRef.current;
        if (!container) return;

        const gapPx = windowWidth >= 1024 ? 24 : windowWidth >= 768 ? 24 : 16;

        if (isGenericVariant) {
          // Generic: size cards from container so exactly cardsPerViewCount fit
          const containerWidth = container.offsetWidth;
          const horizontalPadding =
            windowWidth >= 768 ? 0 : windowWidth >= 640 ? 24 : 16;
          const availableWidth = containerWidth - horizontalPadding;
          setGenericContainerWidth(availableWidth);
          const cardWidthPx =
            (availableWidth - (cardsPerViewCount - 1) * gapPx) /
            cardsPerViewCount;
          setCardWidth(Math.max(0, cardWidthPx) + gapPx);
        } else {
          // Impact: measure first card
          const flexContainer = container.querySelector(
            '.flex.items-stretch'
          ) as HTMLElement;
          if (!flexContainer) return;

          const firstCard = flexContainer.querySelector(
            '[role="group"]'
          ) as HTMLElement;
          if (!firstCard) return;

          const computedGap = window.getComputedStyle(flexContainer).gap;
          const gap = parseFloat(computedGap) || gapPx;

          const cardWidthVal = firstCard.offsetWidth;
          setCardWidth(cardWidthVal + gap);
        }
      };

      const timer = setTimeout(updateCardWidth, 100);
      window.addEventListener('resize', updateCardWidth);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', updateCardWidth);
      };
    }, [
      isImpactCardVariant,
      isGenericVariant,
      cardsPerViewCount,
      windowWidth,
      slides.length,
    ]);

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
        } else if (isImpactCardVariant || isGenericVariant) {
          const impactSlide = slide as ImpactCardSlide;
          if (impactSlide.image) {
            const img = new Image();
            img.src = impactSlide.image;
          }
        }
      });
    }, [
      currentPage,
      isPagedVariant,
      isProductGridVariant,
      isCaptionedCardVariant,
      isImpactCardVariant,
      isGenericVariant,
      isCommunityTestimonialVariant,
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
      } else if (isImpactCardVariant || isGenericVariant) {
        // Single card navigation for impact cards (one card at a time)
        const maxIndex = totalSlides - cardsPerViewCount;
        if (currentIndex < maxIndex || loop) {
          const nextIndex =
            currentIndex >= maxIndex
              ? loop
                ? 0
                : currentIndex
              : currentIndex + 1;
          setCurrentIndex(nextIndex);
          onSlideChange?.(nextIndex);
        }
      } else if (isCaptionedCardVariant || isCommunityTestimonialVariant) {
        if (isCommunityTestimonialVariant) {
          // Single slide navigation for community testimonials
          const nextIndex =
            currentIndex >= totalSlides - 1
              ? loop
                ? 0
                : currentIndex
              : currentIndex + 1;
          setCurrentIndex(nextIndex);
          onSlideChange?.(nextIndex);
        } else {
          // Paged navigation for captioned cards and impact cards
          const nextPage =
            currentPage >= totalPages - 1
              ? loop
                ? 0
                : currentPage
              : currentPage + 1;
          const nextIndex = nextPage * cardsPerViewCount;
          const maxIndex = Math.max(totalSlides - cardsPerViewCount, 0);
          setCurrentIndex(Math.min(nextIndex, maxIndex));
          onSlideChange?.(Math.min(nextIndex, maxIndex));
        }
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
      isImpactCardVariant,
      isGenericVariant,
      isCommunityTestimonialVariant,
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
      } else if (isImpactCardVariant || isGenericVariant) {
        // Single card navigation for impact cards (one card at a time)
        if (currentIndex > 0 || loop) {
          const prevIndex =
            currentIndex <= 0 ? (loop ? totalSlides - 1 : 0) : currentIndex - 1;
          setCurrentIndex(prevIndex);
          onSlideChange?.(prevIndex);
        }
      } else if (isCaptionedCardVariant || isCommunityTestimonialVariant) {
        if (isCommunityTestimonialVariant) {
          // Single slide navigation for community testimonials
          const prevIndex =
            currentIndex <= 0 ? (loop ? totalSlides - 1 : 0) : currentIndex - 1;
          setCurrentIndex(prevIndex);
          onSlideChange?.(prevIndex);
        } else {
          // Paged navigation for captioned cards and impact cards
          const prevPage =
            currentPage <= 0 ? (loop ? totalPages - 1 : 0) : currentPage - 1;
          const prevIndex = prevPage * cardsPerViewCount;
          setCurrentIndex(Math.max(prevIndex, 0));
          onSlideChange?.(Math.max(prevIndex, 0));
        }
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
      isImpactCardVariant,
      isGenericVariant,
      isCommunityTestimonialVariant,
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
          // For paged variants, index represents page number
          const slideIndex = index * cardsPerViewCount;
          setCurrentIndex(
            Math.min(slideIndex, totalSlides - cardsPerViewCount)
          );
          onSlideChange?.(slideIndex);
        } else if (isImpactCardVariant || isGenericVariant) {
          // For impact cards, index represents card index (one card at a time)
          const slideIndex = Math.max(0, Math.min(index, totalSlides - 1));
          setCurrentIndex(slideIndex);
          onSlideChange?.(slideIndex);
        } else {
          // For single slide variants (including community testimonials)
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
        isImpactCardVariant,
        isGenericVariant,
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
      if (isImpactCardVariant) {
        return loop || currentIndex > 0;
      }
      if (isPagedVariant) {
        return loop || currentPage > 0;
      }
      return loop || currentIndex > 0;
    }, [isPagedVariant, isImpactCardVariant, loop, currentPage, currentIndex]);

    const canScrollNext = React.useMemo(() => {
      if (isImpactCardVariant) {
        // For impact cards, disable next when last card is in view
        return loop || currentIndex < totalSlides - cardsPerViewCount;
      }
      if (isPagedVariant) {
        return loop || currentPage < totalPages - 1;
      }
      return loop || currentIndex < totalSlides - 1;
    }, [
      isPagedVariant,
      isImpactCardVariant,
      isGenericVariant,
      loop,
      currentPage,
      currentIndex,
      totalPages,
      totalSlides,
      cardsPerViewCount,
    ]);

    const renderSlide = (
      slide: CarouselSlide,
      wrapperClass = '',
      index: number
    ) => {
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
        case 'eventHero':
          return (
            <EventHeroSlideComponent
              slide={slide as EventHeroSlide}
              key={index}
            />
          );
        case 'generic':
          return (
            <GenericCardSlideComponent
              slide={slide as GenericCardSlide}
              key={index}
            />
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
        case 'impactCard':
          return (
            <ImpactCardSlideComponent
              slide={slide as ImpactCardSlide}
              sliderWrapperClass={wrapperClass}
              key={index}
            />
          );
        case 'communityTestimonial':
          return (
            <CommunityTestimonialSlideComponent
              slide={slide as CommunityTestimonialSlide}
              key={index}
              displayAvatar={displayAvatar}
            />
          );
        case 'playerTestimonial':
          return (
            <PlayerTestimonialSlideComponent
              slide={slide as PlayerTestimonialSlide}
              key={index}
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

    // Get visible slide indices for player testimonial (showing 5 at once)
    const getPlayerTestimonialSlideIndices = (centerIndex: number) => {
      const indices: number[] = [];
      const total = slides.length;

      // Always show 5 slides: 2 before, center, 2 after
      for (let i = -2; i <= 2; i++) {
        let idx = centerIndex + i;
        if (loop) {
          // Wrap around
          while (idx < 0) idx += total;
          while (idx >= total) idx -= total;
        } else {
          // Clamp to bounds
          if (idx < 0) idx = -1; // Use -1 to indicate hidden
          if (idx >= total) idx = -1;
        }
        indices.push(idx);
      }
      return indices;
    };

    if (isPlayerTestimonialVariant) {
      const playerSlides = slides as PlayerTestimonialSlide[];
      const visibleIndices = getPlayerTestimonialSlideIndices(currentIndex);

      // Get transforms for each position (-2, -1, 0, 1, 2)
      // Calculate pixel-based spacing for better control
      const getTransform = (offset: number) => {
        // Use pixel-based spacing: active image at center, others spaced evenly
        // Active (offset 0): center (0px)
        // Adjacent (±1): ±150px from center (accounting for active image size + ring + padding)
        // Far (±2): ±300px from center
        const baseSpacing = 150; // pixels between adjacent images (increased to prevent overlap)
        const translateXPx = offset * baseSpacing;
        const scale = offset === 0 ? 1 : 0.8;
        // Inactive images should be 60-70% opacity
        const opacity = offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.65 : 0.6;
        const zIndex = offset === 0 ? 20 : 10;
        return { translateXPx, scale, opacity, zIndex };
      };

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
          aria-label="Player testimonials carousel"
          tabIndex={0}
        >
          <section className="relative mt-5 md:mt-0 pt-8 md:pt-16 overflow-hidden bg-white">
            <div className="relative w-full min-h-[600px]">
              {/* Left Side - Background Image (Full Height, Faded) - Absolute positioned */}
              {backgroundImage && (
                <div
                  className="hidden lg:block absolute left-0 top-0 bottom-0 w-5/12 xl:w-4/12 bg-no-repeat bg-bottom-left"
                  style={{
                    backgroundImage: `url('${backgroundImage}')`,
                    opacity: 0.45,
                    filter: 'grayscale(100%)',
                    zIndex: 1,
                    backgroundPosition: 'bottom left',
                    backgroundSize: 'auto 100%',
                    pointerEvents: 'none',
                    willChange: 'opacity',
                  }}
                />
              )}

              {/* Content - Centered on Page */}

              {/* Title */}
              <div className="hfn-container-xl">
                {sectionTitleText && (
                  <h2 className="text-[24px] sm:text-[32px] font-[700] font-pfDisplay text-center mb-8">
                    {sectionTitleText}
                  </h2>
                )}
              </div>
              <div className="relative z-10 w-full flex flex-col items-center justify-center py-8 lg:py-12">
                <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="relative flex flex-col items-center justify-center">
                    {/* Testimonial Text Row - Only show active testimonial */}
                    <div
                      className="relative w-full flex items-center justify-center mb-8"
                      style={{ minHeight: '100px' }}
                    >
                      {visibleIndices.map((slideIdx) => {
                        if (slideIdx === -1 || slideIdx !== currentIndex) {
                          return null;
                        }
                        const slide = playerSlides[slideIdx];

                        return (
                          <div
                            key={`text-${slideIdx}`}
                            className="absolute transition-all duration-[5000ms] flex justify-center items-center"
                            style={{
                              width: '100%',
                              opacity: 1,
                              zIndex: 20,
                            }}
                          >
                            <div className="max-w-[600px] w-full px-4">
                              <p className="text-center text-base leading-relaxed text-gray-700">
                                {slide.testimonial}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Player Images Row - Circular Thumbnails (5 images visible in a row) */}
                    <div
                      className="relative w-full flex justify-center items-center mb-6 overflow-visible px-4"
                      style={{
                        minHeight: '140px',
                        width: '100%',
                        paddingLeft: '2rem',
                        paddingRight: '2rem',
                      }}
                    >
                      {visibleIndices.map((slideIdx, idx) => {
                        if (slideIdx === -1) {
                          const offset = idx - 2;
                          const { translateXPx, opacity, zIndex } =
                            getTransform(offset);
                          return (
                            <div
                              key={`image-placeholder-${idx}`}
                              className="absolute transition-all duration-[5000ms] pointer-events-none"
                              style={{
                                transform: `translateX(calc(-50% + ${translateXPx}px))`,
                                opacity,
                                zIndex,
                                left: '50%',
                              }}
                            >
                              <div className="relative w-[70px] h-[70px] md:w-[80px] md:h-[80px]"></div>
                            </div>
                          );
                        }
                        const offset = idx - 2;
                        const { translateXPx, opacity, zIndex } =
                          getTransform(offset);
                        const slide = playerSlides[slideIdx];
                        const isActive = slideIdx === currentIndex;
                        // Active: 100-110px, Inactive: 70-80px
                        const imageSize = isActive
                          ? 'w-[100px] h-[100px] md:w-[110px] md:h-[110px]'
                          : 'w-[70px] h-[70px] md:w-[80px] md:h-[80px]';

                        return (
                          <div
                            key={`image-${slideIdx}`}
                            className="absolute transition-all duration-[5000ms] cursor-pointer flex items-center justify-center"
                            style={{
                              transform: `translateX(calc(-50% + ${translateXPx}px))`,
                              opacity,
                              zIndex,
                              left: '50%',
                            }}
                            onClick={() =>
                              slideIdx !== currentIndex && goToSlide(slideIdx)
                            }
                          >
                            <div
                              className={cn(
                                'relative rounded-full overflow-hidden',
                                imageSize,
                                isActive &&
                                  'ring-1 ring-blue-500 ring-offset-2 shadow-lg'
                              )}
                            >
                              <img
                                src={slide.playerImage}
                                alt={slide.playerImageAlt || slide.playerName}
                                className="w-full h-full object-cover rounded-full"
                                loading="lazy"
                                decoding="async"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Player Name and Role Row - Only show active player info */}
                    <div
                      className="relative w-full flex justify-center items-center mb-4"
                      style={{ minHeight: '50px' }}
                    >
                      {visibleIndices.map((slideIdx) => {
                        if (slideIdx === -1 || slideIdx !== currentIndex) {
                          return null;
                        }
                        const slide = playerSlides[slideIdx];

                        return (
                          <div
                            key={`name-${slideIdx}`}
                            className="absolute transition-all duration-[5000ms] flex justify-center items-center"
                            style={{
                              width: '100%',
                              opacity: 1,
                              zIndex: 20,
                            }}
                          >
                            <div className="text-center">
                              <h3
                                className="text-[16px] font-bold mb-1"
                                style={{ color: '#0044AA' }}
                              >
                                {slide.playerName}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {slide.playerRole}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Pagination Dots - Directly under player info */}
                    {showDots && totalSlides > 1 && (
                      <div className="flex justify-center gap-2 mt-4">
                        {slides.map((_, dotIndex) => (
                          <button
                            key={dotIndex}
                            onClick={() => goToSlide(dotIndex)}
                            className={cn(
                              'w-2 h-2 rounded-full transition-all duration-300 cursor-pointer',
                              dotIndex === currentIndex
                                ? 'bg-blue-600 w-4'
                                : 'bg-gray-400'
                            )}
                            style={{
                              transitionDuration: prefersReducedMotion
                                ? '0ms'
                                : '300ms',
                            }}
                            aria-label={`Go to slide ${dotIndex + 1}`}
                            aria-current={
                              dotIndex === currentIndex ? 'true' : undefined
                            }
                            type="button"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      );
    }

    const getSlidesPerView = (width: number) => {
      if (width >= 1280) return 4; // xl
      if (width >= 1024) return 3; // lg
      if (width >= 768) return 3; // md
      return 1.2; // mobile peek
    };

    return (
      <div
        ref={ref}
        className={cn(
          carouselVariants({ variant: resolvedVariant }),
          backgroundColorClassName,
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
          isGenericVariant
            ? 'Generic cards carousel'
            : isEventHeroVariant
              ? 'Event hero carousel'
              : isProductGridVariant
                ? 'Featured books carousel'
                : isSplitVariant
                  ? 'Event spotlight carousel'
                  : isOverlayInfoVariant
                    ? 'Research insights carousel'
                    : isCaptionedCardVariant
                      ? 'Featured stories carousel'
                      : isSplitHeroVariant
                        ? 'Sports hero carousel'
                        : isImpactCardVariant
                          ? 'Impact cards carousel'
                          : isCommunityTestimonialVariant
                            ? 'Community testimonials carousel'
                            : 'Carousel'
        }
        tabIndex={0}
      >
        {/* Section Title for Impact Card and Community Testimonial Variants */}
        {(isImpactCardVariant || isCommunityTestimonialVariant) &&
          sectionTitle && (
            <div className="container-default-less-padding -mt-[14px] flex flex-col items-center justify-center px-4 sm:px-6">
              <div>
                <div>
                  <h4 className="mb-3 pb-3 mt-4 sm:mb-4 sm:pb-4 sm:mt-6 text-center impact-title text-lg sm:text-xl md:text-2xl">
                    {sectionTitle}
                  </h4>
                </div>
              </div>
            </div>
          )}

        {/* Slides Container */}
        {isCommunityTestimonialVariant ? (
          <div className="container-default-less-padding -mt-[14px] flex flex-col items-center justify-center gap-[24px]">
            <div className="relative flex flex-col items-center justify-center w-[100%] md:w-[750px]">
              <div
                className="relative w-full"
                role="region"
                aria-roledescription="carousel"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {/* Navigation Arrows */}
                {showArrows && totalSlides > 1 && (
                  <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 z-10 pointer-events-none">
                    <button
                      onClick={goToPrev}
                      className={cn(
                        'bg-white/90 hover:bg-white shadow-lg rounded-full p-2 cursor-pointer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200 pointer-events-auto',
                        !loop &&
                          !canScrollPrev &&
                          'opacity-50 cursor-not-allowed'
                      )}
                      disabled={!loop && !canScrollPrev}
                      aria-label="Previous slide"
                      type="button"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-800" />
                    </button>
                    <button
                      onClick={goToNext}
                      className={cn(
                        'bg-white/90 hover:bg-white shadow-lg rounded-full p-2 transition-all duration-300 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed border border-gray-200 pointer-events-auto',
                        !loop &&
                          !canScrollNext &&
                          'opacity-50 cursor-not-allowed'
                      )}
                      disabled={!loop && !canScrollNext}
                      aria-label="Next slide"
                      type="button"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-800" />
                    </button>
                  </div>
                )}
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform ease-in-out"
                    style={{
                      transform: `translateX(-${currentIndex * 100}%)`,
                      transitionDuration: prefersReducedMotion
                        ? '0ms'
                        : '500ms',
                    }}
                  >
                    {slides.map((slide, index) => (
                      <div
                        key={index}
                        role="group"
                        aria-roledescription="slide"
                        className="min-w-0 shrink-0 grow-0 basis-full"
                        aria-current={
                          index === currentIndex ? 'true' : undefined
                        }
                      >
                        <div className="relative">
                          {renderSlide(slide, wrapperClass, index)}
                          {/* Pagination Dots at bottom of testimonial box */}
                          {showDots && totalSlides > 1 && (
                            <div className="absolute bottom-6 left-0 right-0 flex justify-center">
                              <div className="flex justify-center space-x-2">
                                {slides.map((_, dotIndex) => (
                                  <button
                                    key={dotIndex}
                                    onClick={() => goToSlide(dotIndex)}
                                    className={cn(
                                      'h-2 w-2 rounded-full transition-all cursor-pointer',
                                      dotIndex === currentIndex
                                        ? 'bg-[#2E4049]'
                                        : 'bg-gray-300'
                                    )}
                                    style={{
                                      transitionDuration: prefersReducedMotion
                                        ? '0ms'
                                        : '300ms',
                                    }}
                                    aria-label={`Go to slide ${dotIndex + 1}`}
                                    aria-current={
                                      dotIndex === currentIndex
                                        ? 'true'
                                        : undefined
                                    }
                                    type="button"
                                  />
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : isProductGridVariant ? (
          <div
            className="relative overflow-hidden"
            style={{ padding: '32px 24px' }}
          >
            <div
              className="flex transition-transform ease-in-out"
              style={{
                transform: `translateX(-${currentPage * 100}%)`,
                transitionDuration: prefersReducedMotion ? '0ms' : '500ms',
                width: '100%',
              }}
            >
              {Array.from({ length: totalPages }).map((_, pageIndex) => {
                const pageSlides = slides.slice(
                  pageIndex * cardsPerViewCount,
                  (pageIndex + 1) * cardsPerViewCount
                );
                const itemsInPage = pageSlides.length || 1;
                const effectiveColumns = Math.min(
                  cardsPerViewCount,
                  itemsInPage
                );
                const gap = 24;
                const flexBasis = `calc((100% - (${effectiveColumns - 1} * ${gap}px)) / ${effectiveColumns})`;

                return (
                  <div
                    key={pageIndex}
                    className="flex-shrink-0 w-full flex items-stretch"
                    style={{
                      gap: `${gap}px`,
                      minWidth: 0,
                    }}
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
                          minWidth: 0,
                          width: 0, // Force flex to respect maxWidth
                          display: 'flex',
                          alignItems: 'stretch',
                        }}
                      >
                        {renderSlide(
                          slide,
                          wrapperClass,
                          pageIndex * cardsPerViewCount + slideIndex
                        )}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            className={cn(
              'relative overflow-hidden',
              isCaptionedCardVariant && 'pb-3'
            )}
            style={isCaptionedCardVariant ? { padding: '0 0 8px' } : undefined}
            ref={
              isImpactCardVariant || isGenericVariant
                ? impactCardContainerRef
                : undefined
            }
          >
            <div
              className="flex transition-transform ease-in-out"
              style={{
                transform:
                  isImpactCardVariant || isGenericVariant
                    ? cardWidth > 0
                      ? `translateX(-${currentIndex * cardWidth}px)`
                      : 'translateX(0)'
                    : isPagedVariant
                      ? `translateX(-${currentPage * 100}%)`
                      : `translateX(-${currentIndex * 100}%)`,
                transitionDuration: prefersReducedMotion ? '0ms' : '500ms',
              }}
            >
              {isImpactCardVariant || isGenericVariant ? (
                // Impact cards / Generic: render all cards in a continuous row, move one card at a time
                <div
                  className={cn(
                    'flex items-stretch gap-3 sm:gap-4 md:gap-6',
                    'px-4 sm:px-6 md:px-0'
                  )}
                >
                  {slides.map((slide, index) => {
                    const slidesPerView = isGenericVariant
                      ? cardsPerViewCount
                      : getSlidesPerView(windowWidth);

                    const gap =
                      windowWidth >= 1024 ? 24 : windowWidth >= 768 ? 24 : 16;

                    const genericCardWidthPx =
                      isGenericVariant &&
                      genericContainerWidth > 0 &&
                      slidesPerView >= 1
                        ? (genericContainerWidth - (slidesPerView - 1) * gap) /
                          slidesPerView
                        : 0;

                    const flexBasis =
                      genericCardWidthPx > 0
                        ? `${genericCardWidthPx}px`
                        : slidesPerView >= 2
                          ? `calc((100% - (${Math.floor(slidesPerView) - 1} * ${gap}px)) / ${slidesPerView})`
                          : '300px';

                    return (
                      <div
                        key={index}
                        className={cn(
                          'flex items-stretch',
                          !isGenericVariant &&
                            'min-w-[300px] sm:min-w-[350px] md:min-w-0',
                          isGenericVariant && 'flex-shrink-0'
                        )}
                        style={{
                          flex: `0 0 ${flexBasis}`,
                          ...(genericCardWidthPx > 0 && {
                            minWidth: genericCardWidthPx,
                            maxWidth: genericCardWidthPx,
                          }),
                        }}
                        role="group"
                        aria-roledescription="slide"
                        aria-current={
                          index === currentIndex ? 'true' : undefined
                        }
                      >
                        {renderSlide(slide, wrapperClass, index)}
                      </div>
                    );
                  })}
                </div>
              ) : isPagedVariant ? (
                Array.from({ length: totalPages }).map((_, pageIndex) => {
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
                            wrapperClass,
                            pageIndex * cardsPerViewCount + slideIndex
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })
              ) : (
                // Other variants: single slide per view
                slides.map((slide, index) => (
                  <div key={index} className="flex-shrink-0 w-full">
                    {renderSlide(slide, wrapperClass, index)}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Event Hero Variant - Pagination Dots (filled blue circle active, outline circle inactive) */}
        {showDots && isEventHeroVariant && totalSlides > 1 && (
          <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex hfn-gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={cn(
                  'h-2 w-2 rounded-full transition-all duration-300 cursor-pointer',
                  idx === currentIndex
                    ? 'hfn-bg-blue-P300 w-2'
                    : 'bg-transparent border-2 border-white/80 w-2 hover:border-white'
                )}
                style={{
                  transitionDuration: prefersReducedMotion ? '0ms' : '300ms',
                }}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === currentIndex ? 'true' : undefined}
                type="button"
              />
            ))}
          </div>
        )}

        {/* Navigation Arrows - For Hero Variant - Bottom Right of Image Section */}
        {showArrows && isBannerHeroVariant && (
          <div className="absolute bottom-[209px] md:bottom-[225px] right-8 md:right-12 z-10 hidden gap-2 md:flex">
            <HFNButton
              type="button"
              onClick={goToPrev}
              variant="outline"
              color="auto"
              className={cn(
                'h-11 w-11 md:h-10 md:w-10 rounded-full border-1 border-white bg-transparent p-0',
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
                'h-11 w-11 md:h-10 md:w-10 rounded-full border-1 border-white bg-transparent p-0',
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
                  className="rounded-full flex items-center cursor-pointer justify-center transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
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
                  className="rounded-full flex items-center cursor-pointer justify-center transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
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

        {/* Image Gallery Variant - Dots and Arrows in Same Row */}
        {isImageGalleryVariant && showDots && totalSlides > 1 && (
          <div className="absolute bottom-0 left-0 right-0 z-10">
            {(() => {
              const currentSlide = slides[currentIndex] as ImageGallerySlide;
              const hasCaption = currentSlide?.caption;
              return (
                <>
                  {/* Controls Bar - Positioned above caption if caption exists */}
                  <div
                    className={cn(
                      'bg-black/70 px-4 py-3 flex items-center justify-between gap-4',
                      hasCaption && 'mb-16'
                    )}
                  >
                    {/* Dots Navigation */}
                    <div className="flex gap-2 flex-1 justify-center">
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
                          type="button"
                        />
                      ))}
                    </div>
                    {/* Navigation Arrows */}
                    {showArrows && (
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={goToPrev}
                          className={cn(
                            'bg-white/90 hover:bg-white shadow-lg cursor-pointer',
                            'rounded-full p-1.5 transition-all duration-300',
                            'disabled:opacity-50 disabled:cursor-not-allowed',
                            'border border-gray-200'
                          )}
                          disabled={!loop && !canScrollPrev}
                          aria-label="Previous slide"
                          type="button"
                        >
                          <ChevronLeft className="w-4 h-4 text-gray-800" />
                        </button>
                        <button
                          onClick={goToNext}
                          className={cn(
                            'bg-white/90 hover:bg-white shadow-lg cursor-pointer',
                            'rounded-full p-1.5 transition-all duration-300',
                            'disabled:opacity-50 disabled:cursor-not-allowed',
                            'border border-gray-200'
                          )}
                          disabled={!loop && !canScrollNext}
                          aria-label="Next slide"
                          type="button"
                        >
                          <ChevronRight className="w-4 h-4 text-gray-800" />
                        </button>
                      </div>
                    )}
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* Navigation Arrows - For Event Hero Variant */}
        {showArrows && isEventHeroVariant && totalSlides > 1 && (
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between hfn-px-4 z-10 pointer-events-none">
            <button
              onClick={goToPrev}
              className={cn(
                'pointer-events-auto h-10 w-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300',
                'hfn-bg-background-light border border-white/60 hover:bg-white',
                !loop && !canScrollPrev && 'opacity-40 cursor-not-allowed'
              )}
              disabled={!loop && !canScrollPrev}
              aria-label="Previous slide"
              type="button"
            >
              <ChevronLeft className="h-5 w-5 hfn-grey-900" />
            </button>
            <button
              onClick={goToNext}
              className={cn(
                'pointer-events-auto h-10 w-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300',
                'hfn-bg-background-light border border-white/60 hover:bg-white',
                !loop && !canScrollNext && 'opacity-40 cursor-not-allowed'
              )}
              disabled={!loop && !canScrollNext}
              aria-label="Next slide"
              type="button"
            >
              <ChevronRight className="h-5 w-5 hfn-grey-900" />
            </button>
          </div>
        )}

        {/* Navigation Arrows - For Other Variants */}
        {showArrows &&
          !isBannerHeroVariant &&
          !isSplitVariant &&
          !isProductGridVariant &&
          !isCaptionedCardVariant &&
          !isSplitHeroVariant &&
          !isImpactCardVariant &&
          !isGenericVariant &&
          !isCommunityTestimonialVariant &&
          !isImageGalleryVariant &&
          !isPlayerTestimonialVariant &&
          !isEventHeroVariant && (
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
                  'bg-white/90 hover:bg-white shadow-lg cursor-pointer',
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
                  'bg-white/90 hover:bg-white shadow-lg cursor-pointer',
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
                'pointer-events-auto cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/90 text-gray-900 shadow transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-black/40 focus:ring-offset-2',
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
                'pointer-events-auto cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/90 text-gray-900 shadow transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-black/40 focus:ring-offset-2',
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

        {/* Impact Card & Event Carousel Variant - Progress Bar & Navigation */}
        {(isImpactCardVariant || isGenericVariant) && totalSlides > 1 && (
          <div
            className="flex items-center gap-2 sm:gap-3 mx-auto my-4 sm:my-5 px-4 sm:px-6 md:px-0 max-w-[90%]"
            role="tablist"
            aria-label="carousel progress"
          >
            <div className="flex-1">
              <div className="relative h-1 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#003399] transition-all"
                  style={{
                    width: `${((currentIndex + 1) / Math.max(1, totalSlides - cardsPerViewCount + 1)) * 100}%`,
                    transitionDuration: prefersReducedMotion ? '0ms' : '300ms',
                  }}
                  role="progressbar"
                  aria-valuenow={currentIndex + 1}
                  aria-valuemin={1}
                  aria-valuemax={Math.max(
                    1,
                    totalSlides - cardsPerViewCount + 1
                  )}
                />
              </div>
            </div>
            {showArrows && (
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={goToPrev}
                  className={cn(
                    'rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer',
                    'h-11 w-11 md:h-12 md:w-12 border bg-white',
                    !loop && !canScrollPrev
                      ? 'border-gray-400 text-gray-400 cursor-not-allowed opacity-40'
                      : 'border-black text-black'
                  )}
                  disabled={!loop && !canScrollPrev}
                  aria-label="Previous Slide"
                  type="button"
                >
                  <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                </button>
                <button
                  onClick={goToNext}
                  className={cn(
                    'rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer',
                    'h-11 w-11 md:h-12 md:w-12 border bg-white',
                    !loop && !canScrollNext
                      ? 'border-gray-400 text-gray-400 cursor-not-allowed opacity-40'
                      : 'border-black text-black'
                  )}
                  disabled={!loop && !canScrollNext}
                  aria-label="Next Slide"
                  type="button"
                >
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Dots Navigation - Hidden for Hero and Books Variants */}
        {showDots &&
          !isBannerHeroVariant &&
          !isSplitVariant &&
          !isProductGridVariant &&
          !isCaptionedCardVariant &&
          !isSplitHeroVariant &&
          !isImpactCardVariant &&
          !isGenericVariant &&
          !isCommunityTestimonialVariant &&
          !isImageGalleryVariant &&
          !isPlayerTestimonialVariant &&
          !isEventHeroVariant && (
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
  ButtonLayoutConfig,
  CaptionedCardSlide,
  CardSlide,
  CarouselSlide,
  CommunityTestimonialSlide,
  ContentSlide,
  EventSlide,
  EventHeroSlide,
  GenericCardSlide,
  ImpactCardSlide,
  OverlayInfoSlide,
  ProductGridSlide,
  SplitHeroSlide,
  SplitShowcaseSlide,
  ImageGallerySlide,
  TestimonialSlide,
  PlayerTestimonialSlide,
} from './types';
