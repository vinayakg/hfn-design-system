import * as React from 'react';

import { cn } from '@/lib/utils';

import type { OverlayInfoSlide } from '../types';

interface OverlayInfoLayoutProps {
  hero: OverlayInfoSlide['hero'];
  slides: OverlayInfoSlide[];
  currentIndex: number;
  goToSlide: (index: number) => void;
  showDots?: boolean;
}

const OverlayInfoLayout: React.FC<OverlayInfoLayoutProps> = ({
  hero,
  slides,
  currentIndex,
  goToSlide,
  showDots,
}) => {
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
        <div className="relative z-10 mx-auto grid w-full max-w-[1100px] grid-cols-1 items-center gap-8 p-6 md:grid-cols-2 md:p-10 lg:p-14">
          <div className="h-full w-full">
            <div className="flex h-full flex-col justify-between rounded bg-black/45 p-6 text-white backdrop-blur-sm">
              <div>
                <h1 className="mb-4 font-pfDisplay text-3xl font-bold sm:text-2xl md:text-4xl">
                  {hero.title}
                </h1>
                <p className="mb-8 text-lg sm:text-base">{hero.description}</p>
              </div>
              {stats.length > 0 && (
                <div className="grid grid-cols-3 items-center justify-center gap-0 text-center md:gap-4">
                  {stats.map((stat, idx) => (
                    <div
                      key={`${stat.label}-${stat.value}`}
                      className={cn(
                        'h-full border-r-2 border-r-white font-publicSans px-2',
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

          <div className="flex w-full flex-col items-center gap-4 md:mt-0 mt-6 lg:max-w-[420px] lg:items-end">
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
                              <h3 className="text-[15px] font-semibold leading-[24px] text-slate-900 md:text-[20px] md:leading-[30px]">
                                {card.title}
                              </h3>
                            </a>
                            {card.description && (
                              <p className="line-clamp-3 text-[14px] leading-[22px] text-black md:text-[16px] md:leading-[24px]">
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

export { OverlayInfoLayout };
