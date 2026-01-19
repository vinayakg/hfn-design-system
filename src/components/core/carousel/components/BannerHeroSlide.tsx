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
        'flex flex-wrap items-center justify-start gap-[14px] md:flex-nowrap md:gap-5 md:h-[60px]',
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
      'min-h-[60px] md:h-[60px]'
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

  const [isMobile, setIsMobile] = React.useState<boolean>(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 767);
    };

    // Set initial width
    handleResize();

    // Add listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
        {/* Mobile: Top section with title and subtitle */}
        <div className="flex w-full flex-col items-center justify-center bg-palebrightSky py-4 text-center md:hidden">
          {hasCustomLeftContent ? (
            <div
              className="banner-hero-custom-content"
              dangerouslySetInnerHTML={{ __html: customLeftContent }}
            />
          ) : (
            <>
              {slide.subtitle ? (
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-charcoalBlack">
                  {slide.subtitle}
                </p>
              ) : null}
              <h2 className="mb-2 font-playfair text-2xl font-bold leading-7 text-charcoalBlack">
                {slide.title}
              </h2>
              {slide.description ? (
                <p className="font-poppins text-sm leading-5 text-charcoalBlack">
                  {slide.description}
                </p>
              ) : null}
            </>
          )}
        </div>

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

          {/* Desktop: Left overlay with content */}
          <div
            className="absolute inset-0 hidden h-full w-[50%] flex-col items-start justify-start rounded-l-[14px] backdrop-blur-[12px] p-6 lg:w-[40%] lg:items-start lg:justify-center md:flex z-10"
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
                    <p className="mb-4 text-base font-semibold uppercase tracking-wide text-charcoalBlack">
                      {slide.subtitle}
                    </p>
                  ) : null}

                  <h2 className="mb-[32px] min-h-[46px] font-playfair text-[38px] font-bold leading-[46px] text-charcoalBlack">
                    {slide.title}
                  </h2>

                  {slide.description ? (
                    <p className="mb-[68px] min-h-[28px] font-poppins text-xl font-normal leading-[28px] text-charcoalBlack lg:mb-[98px]">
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
                        return (
                          <HFNButton
                            key={`${button.label}-${idx}`}
                            label={button.label}
                            variant={buttonVariant}
                            color={button.color || 'auto'}
                            iconName={button.iconName}
                            size={isMobile ? 'sm' : button.size || 'md'}
                            iconPosition="right"
                            onClick={button.onClick}
                          />
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Mobile: Bottom overlay with buttons only */}
          {slide.buttons && slide.buttons.length > 0 && (
            <div
              className="absolute bottom-0 left-0 right-0 flex w-full flex-col items-center justify-end p-4 backdrop-blur-[5px] md:hidden z-10"
              style={{ background: overlayBackground }}
            >
              <div
                className={getButtonLayoutClasses(slide.buttonLayout).container}
                style={{
                  gap: `${getButtonLayoutClasses(slide.buttonLayout).gap}px`,
                }}
              >
                {slide.buttons.map((button, idx) => {
                  const buttonVariant = button.variant || 'solid';
                  return (
                    <HFNButton
                      key={`${button.label}-${idx}`}
                      label={button.label}
                      variant={buttonVariant}
                      color={button.color || 'auto'}
                      iconName={button.iconName}
                      size={isMobile ? 'sm' : button.size || 'md'}
                      iconPosition="right"
                      onClick={button.onClick}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {statsCount > 0 && (
          <div className="relative z-10 mt-[1rem] flex w-full justify-center md:mt-[-75px]">
            <div
              className={cn(
                'grid w-[90%] grid-cols-1 divide-y divide-gray-50 rounded-[14px] border border-gray-50 shadow-md bg-white px-4 py-3 text-center  md:grid-cols-3 md:px-6 md:py-5',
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
                  <div className="text-right font-poppins text-xl font-light leading-[22px] text-secondary md:text-center md:text-[28px] md:leading-[42px] hfn-text-normal">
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
