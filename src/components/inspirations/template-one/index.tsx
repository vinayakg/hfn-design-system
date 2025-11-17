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
        <div
          className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8"
          data-testid="banner-carousel"
        >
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
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8 pt-6 pb-6 sm:pt-8 sm:pb-8">
              <div className="flex flex-col items-start gap-6 sm:gap-8 md:flex-row md:items-center md:gap-12 lg:gap-16">
                {recentContributorsTitle && (
                  <h2 className="font-playfair text-2xl sm:text-[28px] md:text-[32px] lg:text-[40px] font-bold leading-tight tracking-tight text-[#2E4049]">
                    {recentContributorsTitle.split(' ').map((word, index) => (
                      <span key={index} className="block">
                        {word}
                      </span>
                    ))}
                  </h2>
                )}
                <div className="flex flex-wrap gap-4 sm:gap-6 md:gap-8 lg:gap-12 xl:gap-16 w-full md:w-auto">
                  {recentContributors.map((contributor) => (
                    <div
                      key={contributor.id}
                      className="flex items-center gap-2 sm:gap-3"
                    >
                      <div className="relative flex-shrink-0">
                        <div className="h-[60px] w-[60px] sm:h-[70px] sm:w-[70px] md:h-[80px] md:w-[80px] rounded-full bg-[#F5F5F5] border-2 border-dotted border-gray-300 flex items-center justify-center">
                          <div className="h-[45px] w-[45px] sm:h-[50px] sm:w-[50px] md:h-[60px] md:w-[60px] rounded-full bg-[#D4A574] flex items-center justify-center">
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="text-white sm:w-7 sm:h-7 md:w-8 md:h-8"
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
                      <div className="flex flex-col items-start gap-0.5 sm:gap-1 min-w-0">
                        <span className="font-inter text-base sm:text-lg md:text-xl font-semibold leading-none text-[#2E4049] truncate max-w-[150px] sm:max-w-none">
                          {contributor.name}
                        </span>
                        <span className="font-inter text-sm sm:text-base font-normal leading-tight text-[#2E4049] truncate max-w-[150px] sm:max-w-none">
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
              <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
                <div className="mb-8 sm:mb-10 md:mb-12 text-center">
                  {campaignSectionTitle && (
                    <h2 className="font-playfair text-xl sm:text-2xl md:text-2xl font-normal leading-normal text-black mb-3 sm:mb-4 text-center tracking-[-0.72px] px-2 sm:px-0">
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
              <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
                <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {campaignCards.map((card) => (
                    <DonationCard
                      key={card.id}
                      width="100%"
                      contentPosition="bottom"
                      imageSrc={card.image}
                      imageAlt={card.title}
                      title={
                        <SmartLink
                          href={card.readMoreUrl}
                          className="mb-2 cursor-pointer font-poppins text-base sm:text-lg font-semibold leading-[24px] sm:leading-[27px] text-black hover:text-primary md:leading-[18px]"
                        >
                          {card.title}
                        </SmartLink>
                      }
                      subtitle={
                        <p className="mb-4 text-sm font-normal text-secondary">
                          {card.subtitle}
                        </p>
                      }
                      description={
                        <p className="mt-4 text-sm font-normal text-secondary">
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
                      className="shadow-xs rounded-[8px] border-[0.5px] border-[#E6E6E6] bg-white flex flex-col overflow-hidden"
                      cardContentClassName=""
                    />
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
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8">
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
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8">
              {statistics.heading && (
                <h3 className="mb-8 sm:mb-10 md:mb-12 text-center font-inter text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#2E4049] max-w-4xl mx-auto px-2 sm:px-0">
                  {statistics.heading}
                </h3>
              )}
              <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
                {statistics.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col text-center px-2 sm:px-0"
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
