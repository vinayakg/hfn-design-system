import * as React from 'react';

import { HFNButton } from '@/components/core/button';
import { cn } from '@/lib/utils';

import type { BannerHeroSlide, ButtonLayoutConfig } from '../types';
import { extractDominantColor } from '../utils';

const getButtonLayoutClasses = (
  layout?: ButtonLayoutConfig,
  defaultDirection: 'horizontal' | 'vertical' = 'horizontal'
) => {
  if (!layout) {
    return {
      container:
        'flex flex-wrap items-center justify-start gap-[14px] md:flex-nowrap md:gap-5',
    };
  }

  const direction = layout.direction || defaultDirection;
  const responsive = layout.responsive || {};
  const gap = layout.gap ?? 14;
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
      desktopClasses,
      'h-[60px] min-h-[60px]'
    ),
    gap: gap,
  };
};

const BannerHeroSlideComponent: React.FC<{ slide: BannerHeroSlide }> = ({
  slide,
}) => {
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
  const customLeftContent =
    typeof slide.leftContentHtml === 'string'
      ? slide.leftContentHtml.trim()
      : '';
  const hasCustomLeftContent = customLeftContent.length > 0;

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
          className="relative mx-auto aspect-[1214/619] h-[183px] w-full overflow-hidden bg-gray-100 md:h-[534px] md:rounded-[14px] lg:h-[590px]"
          role="group"
          aria-roledescription="slide"
        >
          {slide.image && (
            <img
              src={slide.image}
              alt={slide.imageAlt || slide.title}
              className="absolute inset-0 h-full w-full object-cover md:rounded-[14px] z-0"
              loading="eager"
              onError={(e) => {
                console.error('Failed to load carousel image:', slide.image);
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          )}

          <div
            className="absolute bottom-0 flex h-[20%] min-h-[80px] w-full flex-col items-start justify-center p-6 backdrop-blur-[5px] md:inset-0 md:h-full md:w-[50%] md:items-start md:justify-start md:rounded-l-[14px] md:backdrop-blur-[12px] lg:w-[40%] lg:items-start lg:justify-center z-10"
            style={{ background: overlayBackground }}
          >
            <div className="max-w-lg text-left">
              {hasCustomLeftContent ? (
                <div
                  className="banner-hero-custom-content"
                  dangerouslySetInnerHTML={{ __html: customLeftContent }}
                />
              ) : (
                <>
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
                    <div
                      className={
                        getButtonLayoutClasses(slide.buttonLayout).container
                      }
                      style={{
                        gap: `${getButtonLayoutClasses(slide.buttonLayout).gap}px`,
                      }}
                    >
                      {slide.buttons.map((button, idx) => {
                        const buttonVariant = button.variant || 'solid';
                        // For outline buttons on colored backgrounds, use white border and text
                        const isOutlineOnColoredBg =
                          buttonVariant === 'outline' &&
                          overlayBackground !== 'rgba(255, 255, 255, 0.65)';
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
                              'rounded-[14px] text-sm font-medium leading-[24px] md:h-[40px] md:text-base',
                              isOutlineOnColoredBg &&
                                'border-white text-white hover:bg-white/10'
                            )}
                          />
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {statsCount > 0 && (
          <div className="relative z-10 mt-[1 rem] flex w-full justify-center md:mt-[-75px]">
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

export default BannerHeroSlideComponent;
