import * as React from 'react';

import { CircleArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils';

import type {
  SplitHeroSlide,
  SplitHeroSlideAction,
  ButtonLayoutConfig,
} from '../types';

const getButtonLayoutClasses = (
  layout?: ButtonLayoutConfig,
  defaultDirection: 'horizontal' | 'vertical' = 'vertical'
) => {
  if (!layout) {
    return {
      container: 'flex flex-col gap-4',
    };
  }

  const direction = layout.direction || defaultDirection;
  const responsive = layout.responsive || {};
  const gap = layout.gap ?? 16;
  const wrap = layout.wrap ?? false;

  // Build responsive classes
  const mobileDir = responsive.mobile || direction;
  const tabletDir = responsive.tablet || direction;
  const desktopDir = responsive.desktop || direction;

  const baseClasses = 'flex items-center justify-start';
  const wrapClass = wrap ? 'flex-wrap' : 'flex-nowrap';

  // Mobile (default)
  const mobileClasses = mobileDir === 'vertical' ? 'flex-col' : 'flex-row';

  // Tablet (md:)
  const tabletClasses =
    tabletDir === 'vertical' ? 'md:flex-col' : 'md:flex-row';

  // Desktop (lg:)
  const desktopClasses =
    desktopDir === 'vertical' ? 'lg:flex-col' : 'lg:flex-row';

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

interface SplitHeroSlideComponentProps {
  slide: SplitHeroSlide;
  isActive: boolean;
  showArrows: boolean;
  goToNext: () => void;
  goToPrev: () => void;
  disablePrev: boolean;
  disableNext: boolean;
}

const SplitHeroSlideComponent: React.FC<SplitHeroSlideComponentProps> = ({
  slide,
  isActive,
  showArrows,
  goToNext,
  goToPrev,
  disablePrev,
  disableNext,
}) => {
  const customLeftContent =
    typeof slide.leftContentHtml === 'string'
      ? slide.leftContentHtml.trim()
      : '';
  const hasCustomLeftContent = customLeftContent.length > 0;

  const renderAction = (
    action: SplitHeroSlideAction | undefined,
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
      ((action as SplitHeroSlide['secondaryAction'])?.showIcon ?? true);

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
        <p className="font-semibold font-publicSans text-base md:text-[16px] lg:text-[20px] leading-normal text-left text-black whitespace-pre-line">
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
              {hasCustomLeftContent ? (
                <div
                  className="split-hero-custom-content space-y-4"
                  dangerouslySetInnerHTML={{ __html: customLeftContent }}
                />
              ) : (
                <>
                  <div className="space-y-4">
                    {slide.eyebrow && (
                      <span className="text-sm font-semibold uppercase tracking-wide text-[#003399]">
                        {slide.eyebrow}
                      </span>
                    )}
                    <h1 className="font-playfair text-[24px] md:text-[30px] lg:text-[48px] leading-[1] font-bold text-black text-left">
                      {slide.title}
                    </h1>
                    {renderRichText(slide.description)}
                    {renderRichText(slide.supportingText)}
                  </div>
                  {(slide.primaryAction || slide.secondaryAction) && (
                    <div
                      className={
                        getButtonLayoutClasses(slide.buttonLayout).container
                      }
                      style={{
                        gap: `${getButtonLayoutClasses(slide.buttonLayout).gap}px`,
                      }}
                    >
                      {renderAction(slide.primaryAction, 'primary')}
                      {renderAction(slide.secondaryAction, 'secondary')}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
          <div className="col-span-12 md:col-span-8 relative bg-gray-300">
            <div className="relative w-full h-[280px] md:h-[450px] lg:h-[556px] overflow-hidden">
              {slide.image?.src ? (
                <img
                  src={slide.image.src}
                  alt={slide.image.alt || slide.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    objectPosition: slide.image.position || 'center top',
                  }}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-500">
                  <span className="text-base font-medium uppercase tracking-wide">
                    Image coming soon
                  </span>
                </div>
              )}
            </div>
            {isActive && showArrows && (
              <div className="absolute inset-x-0 bottom-3 px-4 hfn-mx-4 md:px-0 z-10 flex justify-end">
                <div className="flex items-center hfn-mx-6 gap-4">
                  <button
                    onClick={goToPrev}
                    className={cn(
                      'p-3 rounded-full border border-white/70 text-white transition-colors cursor-pointer',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70',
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
                      'p-3 rounded-full border border-white/70 text-white transition-colors cursor-pointer',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70',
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

export default SplitHeroSlideComponent;
