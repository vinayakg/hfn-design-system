import React, { useState } from 'react';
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
import { IconName } from '@/components/core/icon';
import { SelectOption } from '@/components/core/select';
import { HFNButton, HFNModal } from '@/index';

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
    imageSrc: string;
    url?: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  locales?: Array<{
    value: string;
    label: string;
    icon?: IconName;
    link?: string;
  }>;
  selectedLocale?: SelectOption;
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
    imageHeight?: string | undefined;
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
      iconName?: IconName;
      size?: 'sm' | 'md' | 'lg';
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
  const [defaultLocale, setDefaultLocale] = useState(selectedLocale);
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
            selectedLocale={defaultLocale}
            onLocaleChange={(data: SelectOption) => {
              setDefaultLocale(data);
            }}
            onSignIn={onSignIn}
            containerSize="xl"
          />
        )}

      {/* Hero Section */}
      {(heroTitle || heroSubtitle || heroDescription || bannerSlides) && (
        <div className="hfn-container-xl" data-testid="banner-carousel">
          {(heroTitle || heroSubtitle || heroDescription) && (
            <div
              className={`hfn-px-2 hfn-mt-10 text-center sm:hfn-px-4 sm:hfn-pt-10 hfn-mb-6 md:hfn-px-0 md:hfn-pt-10 ${!bannerSlides || !Array.isArray(bannerSlides) || bannerSlides.length === 0 ? 'hfn-pb-8 sm:hfn-pb-10 md:hfn-pb-12' : ''}`}
            >
              <div className="content">
                <div className="prose max-w-none">
                  {(heroTitle || heroSubtitle) && (
                    <h1 className="hfn-mb-3 sm:hfn-mb-4 md:hfn-mb-6 hfn-px-2 sm:hfn-px-0 text-[1.75rem] sm:text-[2.5rem]">
                      <b>{heroTitle}</b>{' '}
                      {heroSubtitle && (
                        <span className="font-normal italic">
                          {heroSubtitle}
                        </span>
                      )}
                    </h1>
                  )}
                  {heroDescription && (
                    <p className="max-w-5xl mx-auto hfn-px-2 sm:hfn-px-0 text-[1rem] sm:text-[1.25rem]">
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
              <div className="hfn-pb-6 hfn-mt-2 sm:hfn-pb-8 md:hfn-pb-10">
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
              </div>
            )}
          <HFNModal
            defaultHeader
            icon="check-circle"
            onClose={() => {}}
            onOpenChange={() => {}}
            title="Modal Title"
            trigger={<HFNButton>Open Modal</HFNButton>}
          >
            <p className="hfn-p-6">
              This is the modal content. You can put any ReactNode here.
            </p>
          </HFNModal>
        </div>
      )}

      {/* Recent Contributors Section */}
      {recentContributors &&
        Array.isArray(recentContributors) &&
        recentContributors.length > 0 && (
          <div className="w-full bg-white">
            <div className="hfn-container-xl hfn-py-8 sm:hfn-py-10 md:hfn-py-12">
              <div className="hfn-container-grid">
                <div className="hfn-row">
                  {recentContributorsTitle && (
                    <div className="hfn-grid-col-12 hfn-grid-col-md-3 hfn-mb-4">
                      <h2 className="text-start font-playfair text-2xl sm:text-2xl md:text-[24px] lg:text-[28px] font-medium leading-none tracking-tight text-[#2E4049] md:max-w-[10rem] md:text-start">
                        {recentContributorsTitle}
                      </h2>
                    </div>
                  )}
                  {recentContributors.map((contributor) => (
                    <div
                      key={contributor.id}
                      className="hfn-grid-col-12 hfn-grid-col-md-3"
                    >
                      <div className="flex justify-start items-center hfn-gap-2">
                        <div className="relative flex-shrink-0">
                          <div className="h-10 w-10 h-11 w-11 h-11 w-11 rounded-full bg-[#F5F5F5] border-2 border-dotted border-gray-300 flex items-center justify-center">
                            <div className="h-8 w-8 h-8 w-8 h-9 w-9 rounded-full bg-[#D4A574] flex items-center justify-center">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="text-white w-4 h-4 w-[18px] h-[18px]"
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
                        <div className="flex flex-col justify-center h-full hfn-ml-4 leading-8">
                          <span className="text-lg">{contributor.name}</span>
                          <span className="hfn-mt-2 text-sm whitespace-nowrap">
                            {contributor.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      <div className="bg-[#f9fcfe]">
        {/* Campaign Cards Section */}
        {campaignCards &&
          Array.isArray(campaignCards) &&
          campaignCards.length > 0 && (
            <div>
              {(campaignSectionTitle || campaignSectionDescription) && (
                <div className="hfn-container-xl hfn-pt-8 sm:hfn-pt-10 md:hfn-pt-12">
                  <div className="hfn-mb-4 sm:hfn-mb-5 md:hfn-mb-6 text-center">
                    {campaignSectionTitle && (
                      <h2 className="hfn-mb-4 text-center hfn-h3 leading-normal text-black hfn-px-2 sm:hfn-px-0 md:text-[2.25rem]">
                        {campaignSectionTitle}
                      </h2>
                    )}
                    {campaignSectionDescription && (
                      <p
                        className="hfn-display-3 max-w-4xl hfn-pb-3 mx-auto text-center font-poppins font-normal text-secondary hfn-px-2 sm:hfn-px-0"
                        style={{ fontSize: '1.1875rem', lineHeight: '28px' }}
                      >
                        {campaignSectionDescription}
                      </p>
                    )}
                  </div>
                </div>
              )}
              <div className="bg-paleSky">
                <div className="hfn-container-grid hfn-container-xl hfn-pb-8 sm:hfn-pb-10 md:hfn-pb-12">
                  <div className="hfn-row items-stretch">
                    {campaignCards.map((card) => (
                      <div
                        key={card.id}
                        className="hfn-grid-col-12 hfn-grid-col-md-6 hfn-grid-col-lg-4 h-full"
                      >
                        <DonationCard
                          width="100%"
                          contentPosition="bottom"
                          imageSrc={card.image}
                          imageHeight={card.imageHeight}
                          imageAlt={card.title}
                          title={
                            <SmartLink
                              href={card.readMoreUrl}
                              className="hfn-mb-2 cursor-pointer font-bold text-lg text-black hover:text-primary line-clamp-2"
                            >
                              {card.title}
                            </SmartLink>
                          }
                          subtitle={
                            <p className="hfn-mb-4 hfn-text-normal line-clamp-2">
                              {card.subtitle}
                            </p>
                          }
                          description={
                            <p className="hfn-mt-4 hfn-text-normal line-clamp-3">
                              {card.description}
                            </p>
                          }
                          readMoreUrl={card.readMoreUrl}
                          readMoreLabel={card.readMoreLabel}
                          statData={card.statData}
                          buttonProps={card.buttonProps}
                          overlayIcons={[
                            {
                              name: 'share-2',
                              position: 'bottom-right',
                              size: 20,
                              bgClassName: 'hfn-bg-blue-P400',
                              colorClassName: '#ffffff',
                              shapeClassName: 'rounded-[5px]',
                              className:
                                'h-9 w-9 flex items-center justify-center hover:hfn-bg-blue-P500',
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
      </div>

      {/* Join a Community of Changemakers Section */}
      {communityTestimonial &&
        communityTestimonial.slides &&
        Array.isArray(communityTestimonial.slides) &&
        communityTestimonial.slides.length > 0 && (
          <div className="w-full bg-white hfn-py-8 sm:hfn-py-10 md:hfn-py-12">
            <div className="hfn-container-xl">
              {communityTestimonial.title && (
                <h2 className="hfn-mb-8 sm:hfn-mb-10 text-center hfn-h3 hfn-px-2 sm:hfn-px-0 font-medium">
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
          <div className="w-full bg-white hfn-py-8 sm:hfn-py-10 md:hfn-py-12">
            <div className="hfn-container-xl">
              {statistics.heading && (
                <h3
                  className="hfn-pb-16 sm:hfn-mb-10 md:hfn-mb-12 text-center max-w-5xl mx-auto hfn-px-2 sm:hfn-px-0"
                  style={{ fontSize: '1.5rem' }}
                >
                  {statistics.heading}
                </h3>
              )}
              <div className="hfn-container-grid">
                <div className="hfn-row hfn-pb-6">
                  {statistics.items.map((item) => (
                    <div
                      key={item.id}
                      className="hfn-grid-col-12 hfn-grid-col-md-6 hfn-grid-col-lg-3 flex flex-col text-center hfn-px-2 sm:hfn-px-0"
                    >
                      <div className="hfn-mb-2 sm:hfn-mb-4 font-inter text-[32px] md:text-[40px] font-bold text-[#039]">
                        {item.count}
                      </div>
                      <div className="text-base font-bold text-black lg:text-lg hfn-mb-2 sm:hfn-mb-3">
                        {item.title}
                      </div>
                      <p className="hfn-pt-2 hfn-display-3 hfn-grey-600 font-normal">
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
          <div className="hfn-pb-8">
            <PressRelease
              title={pressReleaseTitle || 'Press Release'}
              items={pressReleaseItems}
              backgroundColor="bg-[#f9fcfe]"
              borderClass=""
            />
          </div>
        )}

      {/* Footer */}
      {footerData && <Footer data={footerData} containerSize="xl" />}
    </div>
  );
};

TemplateOne.displayName = 'TemplateOne';

export default TemplateOne;
