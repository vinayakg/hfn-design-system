'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { HFNButton } from '@/components/core/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

export type CarouselSlide =
  | HeroSlide
  | CardSlide
  | EventSlide
  | ContentSlide
  | TestimonialSlide
  | ImageGallerySlide;

// ============= Carousel Variants =============

const carouselVariants = cva('relative w-full overflow-visible', {
  variants: {
    variant: {
      hero: 'pb-8',
      card: '',
      event: 'bg-gradient-to-r from-purple-50 to-pink-50',
      content: 'bg-black/50',
      testimonial: 'bg-gradient-to-br from-orange-100 to-orange-200',
      imageGallery: '',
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
          resolve(
            'linear-gradient(to bottom right, #ecfeff, #a5f3fc, #99f6e4)'
          );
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

        const gradient = `linear-gradient(to bottom right, rgb(${lighterR}, ${lighterG}, ${lighterB}), rgb(${r}, ${g}, ${b}), rgb(${Math.max(0, r - 20)}, ${Math.max(0, g - 20)}, ${Math.max(0, b - 20)}))`;
        resolve(gradient);
      } catch {
        // Fallback gradient
        resolve('linear-gradient(to bottom right, #ecfeff, #a5f3fc, #99f6e4)');
      }
    };

    img.onerror = () => {
      resolve('linear-gradient(to bottom right, #ecfeff, #a5f3fc, #99f6e4)');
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
    },
    ref
  ) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [isHovered, setIsHovered] = React.useState(false);
    const touchStartX = React.useRef<number>(0);
    const touchEndX = React.useRef<number>(0);

    const totalSlides = slides.length;

    const goToNext = React.useCallback(() => {
      const nextIndex =
        currentIndex >= totalSlides - 1
          ? loop
            ? 0
            : currentIndex
          : currentIndex + 1;
      setCurrentIndex(nextIndex);
      onSlideChange?.(nextIndex);
    }, [currentIndex, totalSlides, loop, onSlideChange]);

    const goToPrev = React.useCallback(() => {
      const prevIndex =
        currentIndex <= 0 ? (loop ? totalSlides - 1 : 0) : currentIndex - 1;
      setCurrentIndex(prevIndex);
      onSlideChange?.(prevIndex);
    }, [currentIndex, totalSlides, loop, onSlideChange]);

    const goToSlide = React.useCallback(
      (index: number) => {
        setCurrentIndex(index);
        onSlideChange?.(index);
      },
      [onSlideChange]
    );

    // Auto-play functionality
    React.useEffect(() => {
      if (!autoPlay || isHovered) return;

      const interval = setInterval(() => {
        goToNext();
      }, autoPlayInterval);

      return () => clearInterval(interval);
    }, [autoPlay, autoPlayInterval, isHovered, goToNext]);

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

    const canScrollPrev = loop || currentIndex > 0;
    const canScrollNext = loop || currentIndex < totalSlides - 1;

    const renderSlide = (slide: CarouselSlide, index: number) => {
      switch (variant) {
        case 'hero':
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
        default:
          return <CardSlideComponent slide={slide as CardSlide} key={index} />;
      }
    };

    return (
      <div
        ref={ref}
        className={cn(carouselVariants({ variant }), className)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slides Container */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {slides.map((slide, index) => (
              <div key={index} className="flex-shrink-0 w-full">
                {renderSlide(slide, index)}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows - For Hero Variant - Bottom Right of Image Section */}
        {showArrows && variant === 'hero' && (
          <div className="absolute bottom-[144px] md:bottom-[160px] right-8 md:right-12 z-30 flex gap-2">
            <button
              onClick={goToPrev}
              className={cn(
                'bg-white/90 hover:bg-white backdrop-blur-sm',
                'rounded-full w-9 h-9 md:w-10 md:h-10 flex items-center justify-center transition-all duration-300',
                'shadow-lg border border-gray-200',
                'disabled:opacity-40 disabled:cursor-not-allowed'
              )}
              disabled={!loop && !canScrollPrev}
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
            </button>
            <button
              onClick={goToNext}
              className={cn(
                'bg-white/90 hover:bg-white backdrop-blur-sm',
                'rounded-full w-9 h-9 md:w-10 md:h-10 flex items-center justify-center transition-all duration-300',
                'shadow-lg border border-gray-200',
                'disabled:opacity-40 disabled:cursor-not-allowed'
              )}
              disabled={!loop && !canScrollNext}
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
            </button>
          </div>
        )}

        {/* Navigation Arrows - For Other Variants */}
        {showArrows && variant !== 'hero' && (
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

        {/* Dots Navigation - Hidden for Hero Variant */}
        {showDots && variant !== 'hero' && (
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
      </div>
    );
  }
);

HFNCarousel.displayName = 'HFNCarousel';

// ============= Slide Components =============

const HeroSlideComponent: React.FC<{ slide: HeroSlide }> = ({ slide }) => {
  const [dynamicBg, setDynamicBg] = React.useState<string>(
    slide.backgroundColor ||
      'linear-gradient(to bottom right, #ecfeff, #a5f3fc, #99f6e4)'
  );

  // Extract dominant color from image if no backgroundColor provided
  React.useEffect(() => {
    if (!slide.backgroundColor && slide.image) {
      extractDominantColor(slide.image).then((color) => {
        setDynamicBg(color);
      });
    }
  }, [slide.image, slide.backgroundColor]);

  return (
    <div className="relative w-full">
      {/* Main Carousel Container with rounded corners */}
      <div className="relative overflow-hidden rounded-2xl shadow-xl mx-4 md:mx-8">
        <div className="flex flex-col md:flex-row min-h-[350px] md:min-h-[400px]">
          {/* Left Section - Text Content with Dynamic Background */}
          <div
            className="w-full md:w-[40%] p-8 md:p-12 flex flex-col justify-center"
            style={{
              background: dynamicBg,
            }}
          >
            <div className="space-y-4">
              {/* Title */}
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                {slide.title}
              </h2>

              {/* Subtitle (if provided) */}
              {slide.subtitle && (
                <p className="text-base md:text-lg text-gray-800 italic">
                  {slide.subtitle}
                </p>
              )}

              {/* Description */}
              {slide.description && (
                <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                  {slide.description}
                </p>
              )}

              {/* CTA Buttons */}
              {slide.buttons && slide.buttons.length > 0 && (
                <div className="flex flex-row items-center gap-3 pt-4">
                  {slide.buttons.map((button, idx) => (
                    <HFNButton
                      key={idx}
                      label={button.label}
                      variant={button.variant || 'solid'}
                      color={button.color || 'primary'}
                      iconName={button.iconName}
                      iconPosition="right"
                      onClick={button.onClick}
                      className={
                        idx === 0
                          ? 'border-2 border-gray-600 text-gray-700 bg-transparent hover:bg-gray-50'
                          : ''
                      }
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Section - Image */}
          <div className="w-full md:w-[60%] relative overflow-hidden">
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title}
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
            />
          </div>
        </div>
      </div>

      {/* Statistics Bar with Navigation Arrows - Below Carousel, Overlapping */}
      {slide.statistics && slide.statistics.length > 0 && (
        <div className="relative -mt-10 mx-8 md:mx-16 z-10">
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 relative">
            <div className="grid grid-cols-3 gap-4 md:gap-8">
              {slide.statistics.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <p className="text-xs md:text-sm text-gray-600 mb-1 font-medium">
                    {stat.label}
                  </p>
                  <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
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

export { HFNCarousel };
