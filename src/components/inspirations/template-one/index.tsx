import React from 'react';
import { Header } from '@/components/core/header';
import {
  HFNCarousel,
  BannerHeroSlide,
  CommunityTestimonialSlide,
} from '@/components/core/carousel';
import { DonationCard } from '@/components/blocks/card/DonationCard';
import {
  PressRelease,
  PressReleaseItem,
} from '@/components/blocks/press-release';
import { Footer } from '@/components/core/footer';
import { SmartLink } from '@/components/shared/SmartLink';

export interface TemplateOneProps {
  headerMenuItems?: Array<{
    id: number;
    text: string;
    url: string;
    newTab?: boolean;
    subItems?: Array<{
      id: number;
      text: string;
      url: string;
      newTab?: boolean;
    }>;
  }>;
  logo?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  locales?: Array<{
    code: string;
    label: string;
    icon?: string;
    link?: string;
  }>;
  selectedLocale?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroDescription?: string;
  bannerSlides?: BannerHeroSlide[];
  recentContributors?: Array<{
    id: number;
    name: string;
    location: string;
    avatar: string;
  }>;
  recentContributorsTitle?: string;
  campaignCards?: Array<{
    id: number;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    readMoreUrl: string;
    readMoreLabel: string;
    statData: {
      icon: {
        url: string;
        width?: number;
        height?: number;
      };
      title: string;
      value: string;
    };
    buttonProps: {
      label: string;
      variant: 'solid' | 'outline' | 'text';
      color:
        | 'primary'
        | 'secondary'
        | 'default'
        | 'warning'
        | 'success'
        | 'error'
        | 'auto';
      iconName?: string;
      iconPosition?: 'left' | 'right';
      className?: string;
    };
  }>;
  campaignSectionTitle?: string;
  campaignSectionDescription?: string;
  communityTestimonial?: {
    title?: string;
    slides?: CommunityTestimonialSlide[];
  };
  statistics?: {
    heading?: string;
    items?: Array<{
      id: string | number;
      count: string;
      title: string;
      description: string;
    }>;
  };
  pressReleaseItems?: PressReleaseItem[];
  pressReleaseTitle?: string;
  footerData?: {
    playStoreUrl: string;
    appStoreUrl: string;
    copyRightText: string;
    termsLink: string | null;
    privacyLink: string | null;
    footerLogo?: {
      url: string;
      width: number;
      height: number;
      alternativeText?: string;
    };
    playStoreLogo?: {
      url: string;
      width: number;
      height: number;
      alternativeText?: string;
    };
    appStoreLogo?: {
      url: string;
      width: number;
      height: number;
      alternativeText?: string;
    };
    footerMenus: Array<{
      title: string;
      menuItem: Array<{
        icon?: {
          url: string;
          alternativeText?: string;
        };
        text: string;
        url: string;
        newTab: boolean | null;
      }>;
    }>;
    socialMenu?: {
      title: string;
      menuItem: Array<{
        icon?: {
          url: string;
          alternativeText?: string;
        };
        text: string;
        url: string;
        newTab: boolean | null;
      }>;
    };
  };
  onSignIn?: () => void;
  className?: string;
}

export const TemplateOne: React.FC<TemplateOneProps> = ({
  headerMenuItems = [],
  logo,
  locales = [],
  selectedLocale,
  heroTitle,
  heroSubtitle,
  heroDescription,
  bannerSlides = [],
  recentContributors = [],
  recentContributorsTitle,
  campaignCards = [],
  campaignSectionTitle,
  campaignSectionDescription,
  communityTestimonial,
  statistics,
  pressReleaseItems = [],
  pressReleaseTitle,
  footerData,
  onSignIn,
  className,
}) => {
  return (
    <div className={`min-h-screen bg-white ${className || ''}`}>
      {/* Header */}
      {logo &&
        headerMenuItems &&
        Array.isArray(headerMenuItems) &&
        headerMenuItems.length > 0 && (
          <Header
            logo={logo}
            menuItems={headerMenuItems}
            locales={locales}
            selectedLocale={selectedLocale}
            onSignIn={onSignIn}
          />
        )}

      {/* Hero Section */}
      {(heroTitle || heroSubtitle || heroDescription || bannerSlides) && (
        <div className="hfn-container-xl" data-testid="banner-carousel">
          {(heroTitle || heroSubtitle || heroDescription) && (
            <div className="mb-6 px-2 pt-6 text-center sm:mb-8 sm:px-4 sm:pt-8 md:px-0 md:pt-12 md:mb-12">
              <div className="content">
                <div className="prose max-w-none">
                  {(heroTitle || heroSubtitle) && (
                    <h1 className="font-playfair text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#2E4049] mb-3 sm:mb-4 md:mb-6 px-2 sm:px-0">
                      {heroTitle}{' '}
                      {heroSubtitle && (
                        <span className="font-normal italic">
                          {heroSubtitle}
                        </span>
                      )}
                    </h1>
                  )}
                  {heroDescription && (
                    <p className="font-poppins text-sm sm:text-base md:text-lg text-[#2E4049] max-w-2xl mx-auto px-2 sm:px-0">
                      {heroDescription}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {bannerSlides &&
            Array.isArray(bannerSlides) &&
            bannerSlides.length > 0 && (
              <HFNCarousel
                variant="bannerHero"
                slides={bannerSlides}
                autoPlay={true}
                autoPlayInterval={5000}
                showDots={false}
                showArrows={true}
                arrowsPosition="inside"
                loop={true}
              />
            )}
        </div>
      )}

      {/* Recent Contributors Section */}
      {recentContributors &&
        Array.isArray(recentContributors) &&
        recentContributors.length > 0 && (
          <div className="w-full bg-white">
            <div className="hfn-container-xl pt-6 pb-6 sm:pt-8 sm:pb-8">
              <div className="flex flex-col items-start gap-6 sm:gap-8 md:flex-row md:items-center md:gap-12 lg:gap-16">
                {recentContributorsTitle && (
                  <h2 className="font-playfair text-xl sm:text-2xl md:text-2xl font-normal leading-normal text-black tracking-[-0.72px]">
                    {recentContributorsTitle}
                  </h2>
                )}
                <div className="flex flex-nowrap gap-3 sm:gap-4 md:gap-6 lg:gap-8 w-full md:flex-1">
                  {recentContributors.map((contributor) => (
                    <div
                      key={contributor.id}
                      className="flex items-center gap-2"
                    >
                      <div className="relative flex-shrink-0">
                        <div className="h-[40px] w-[40px] sm:h-[42px] sm:w-[42px] md:h-[44px] md:w-[44px] rounded-full bg-[#F5F5F5] border-2 border-dotted border-gray-300 flex items-center justify-center">
                          <div className="h-[30px] w-[30px] sm:h-[32px] sm:w-[32px] md:h-[34px] md:w-[34px] rounded-full bg-[#D4A574] flex items-center justify-center">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="text-white sm:w-4 sm:h-4 md:w-[18px] md:h-[18px]"
                            >
                              <path
                                d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
                                fill="currentColor"
                              />
                              <path
                                d="M12.0002 14.5C6.99016 14.5 2.91016 17.86 2.91016 22C2.91016 22.28 3.13016 22.5 3.41016 22.5H20.5902C20.8702 22.5 21.0902 22.28 21.0902 22C21.0902 17.86 17.0102 14.5 12.0002 14.5Z"
                                fill="currentColor"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-start gap-0.5 min-w-0">
                        <span className="font-inter text-sm sm:text-base md:text-base font-medium leading-none text-[#2E4049] truncate max-w-[120px] sm:max-w-none">
                          {contributor.name}
                        </span>
                        <span className="font-inter text-xs sm:text-sm md:text-sm font-normal leading-tight text-[#2E4049] truncate max-w-[120px] sm:max-w-none">
                          {contributor.location}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      {/* Campaign Cards Section */}
      {campaignCards &&
        Array.isArray(campaignCards) &&
        campaignCards.length > 0 && (
          <div className="bg-white">
            {(campaignSectionTitle || campaignSectionDescription) && (
              <div className="hfn-container-xl py-4 sm:py-5 md:py-6">
                <div className="mb-4 sm:mb-5 md:mb-6 text-center">
                  {campaignSectionTitle && (
                    <h2 className="font-playfair text-xl sm:text-2xl md:text-2xl font-normal leading-normal text-black mb-2 sm:mb-3 text-center tracking-[-0.72px] px-2 sm:px-0">
                      {campaignSectionTitle}
                    </h2>
                  )}
                  {campaignSectionDescription && (
                    <p className="font-poppins text-xs sm:text-sm font-normal leading-[20px] sm:leading-[22px] text-secondary max-w-4xl mx-auto text-center px-2 sm:px-0">
                      {campaignSectionDescription}
                    </p>
                  )}
                </div>
              </div>
            )}
            <div className="bg-paleSky">
              <div className="hfn-container-grid hfn-container-xl py-4 sm:py-5 md:py-6">
                <div className="hfn-row items-stretch">
                  {campaignCards.map((card) => (
                    <div
                      key={card.id}
                      className="grid-col-12 grid-col-md-6 grid-col-lg-4 h-full"
                    >
                      <DonationCard
                        width="100%"
                        contentPosition="bottom"
                        imageSrc={card.image}
                        imageAlt={card.title}
                        title={
                          <SmartLink
                            href={card.readMoreUrl}
                            className="mb-2 cursor-pointer font-poppins text-base sm:text-lg font-semibold leading-[24px] sm:leading-[27px] text-black hover:text-primary md:leading-[18px] line-clamp-2"
                          >
                            {card.title}
                          </SmartLink>
                        }
                        subtitle={
                          <p className="mb-4 text-sm font-normal text-secondary line-clamp-2">
                            {card.subtitle}
                          </p>
                        }
                        description={
                          <p className="mt-4 text-sm font-normal text-secondary line-clamp-3">
                            {card.description}
                          </p>
                        }
                        readMoreUrl={card.readMoreUrl}
                        readMoreLabel={card.readMoreLabel}
                        statData={card.statData}
                        buttonProps={card.buttonProps}
                        overlayIcons={[
                          {
                            name: 'share2',
                            position: 'bottom-right',
                            size: 24,
                            bgClassName: 'bg-primary',
                            colorClassName: 'text-white',
                            shapeClassName: 'rounded-[5px]',
                            className:
                              'h-9 w-9 absolute bottom-2 right-2 p-1 hover:bg-blue-700',
                          },
                        ]}
                        className="shadow-xs rounded-[8px] border-[0.5px] border-[#E6E6E6] bg-white flex flex-col overflow-hidden h-full"
                        cardContentClassName="flex flex-col flex-1"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      {/* Join a Community of Changemakers Section */}
      {communityTestimonial &&
        communityTestimonial.slides &&
        Array.isArray(communityTestimonial.slides) &&
        communityTestimonial.slides.length > 0 && (
          <div className="w-full bg-white py-8 sm:py-10 md:py-12">
            <div className="hfn-container-xl">
              {communityTestimonial.title && (
                <h2 className="mb-6 sm:mb-8 text-center font-playfair text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-[#2E4049] px-2 sm:px-0">
                  {communityTestimonial.title}
                </h2>
              )}
              {communityTestimonial.slides &&
                Array.isArray(communityTestimonial.slides) &&
                communityTestimonial.slides.length > 0 && (
                  <HFNCarousel
                    variant="communityTestimonial"
                    slides={communityTestimonial.slides}
                    sectionTitle=""
                    autoPlay={true}
                    autoPlayInterval={5000}
                    showDots={true}
                    showArrows={false}
                    loop={true}
                  />
                )}
            </div>
          </div>
        )}

      {/* Statistics Section */}
      {statistics &&
        statistics.items &&
        Array.isArray(statistics.items) &&
        statistics.items.length > 0 && (
          <div className="w-full bg-white py-8 sm:py-10 md:py-12">
            <div className="hfn-container-xl">
              {statistics.heading && (
                <h3 className="mb-8 sm:mb-10 md:mb-12 text-center font-inter text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#2E4049] max-w-4xl mx-auto px-2 sm:px-0">
                  {statistics.heading}
                </h3>
              )}
              <div className="hfn-container-grid">
                <div className="hfn-row">
                  {statistics.items.map((item) => (
                    <div
                      key={item.id}
                      className="grid-col-12 grid-col-md-6 grid-col-lg-3 flex flex-col text-center px-2 sm:px-0"
                    >
                      <div className="font-poppins text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-2">
                        {item.count}
                      </div>
                      <div className="font-poppins text-base sm:text-lg md:text-xl font-bold text-black mb-2 sm:mb-3">
                        {item.title}
                      </div>
                      <p className="font-poppins text-xs sm:text-sm md:text-base font-normal text-gray-700 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      {/* Press Release Section */}
      {pressReleaseItems &&
        Array.isArray(pressReleaseItems) &&
        pressReleaseItems.length > 0 && (
          <PressRelease
            title={pressReleaseTitle || 'Press Release'}
            items={pressReleaseItems}
            backgroundColor="bg-[#E6EBF5]"
          />
        )}

      {/* Footer */}
      {footerData && <Footer data={footerData} />}
    </div>
  );
};

TemplateOne.displayName = 'TemplateOne';

export default TemplateOne;
