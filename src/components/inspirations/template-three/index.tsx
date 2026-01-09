import React from 'react';
import { Header } from '@/components/core/header';
import { Footer } from '@/components/core/footer';
import { SmartLink } from '@/components/shared/SmartLink';
import { HFNButton } from '@/components/core/button';
import {
  HFNCarousel,
  type SplitHeroSlide,
  type PlayerTestimonialSlide,
} from '@/components/core/carousel';
import { HFNCard } from '@/index';
import { HFNTab } from '@/index';
import { HFNNewsCard } from '@/index';
import { PrinciplesGrid } from '@/components/blocks/principles-grid';
import { Calendar, MapPin, House } from 'lucide-react';

export interface TemplateThreeProps {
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
  logo?:
    | {
        imageSrc: string;
        url?: string;
        alt?: string;
        width?: number;
        height?: number;
      }
    | Array<{
        imageSrc: string;
        url?: string;
        alt?: string;
        width?: number;
        height?: number;
      }>;
  enquireButtonLabel?: string;
  heroSlides?: SplitHeroSlide[];
  statistics?: Array<{
    id: number;
    icon: string;
    value: string;
    label: string;
    description: string;
  }>;
  facilities?: Array<{
    id: number;
    title: string;
    image: string;
    url: string;
  }>;
  hisaInfo?: {
    title: string;
    subtitle: string;
    image: string;
    description: string;
    knowMoreUrl?: string;
    facilities?: Array<{
      icon: string;
      title: string;
    }>;
  };
  events?: Array<{
    id: number;
    date: string;
    day: string;
    title: string;
    location: string;
    dateFull: string;
  }>;
  internationalEvents?: Array<{
    id: number;
    date: string;
    day: string;
    title: string;
    location: string;
    dateFull: string;
  }>;
  accreditations?: Array<{
    id: number;
    logo: string;
    name: string;
    description: string;
  }>;
  principles?: Array<{
    id: number;
    icon: string;
    title: string;
    description: string;
  }>;
  testimonials?: PlayerTestimonialSlide[];
  news?: Array<{
    id: number;
    title: string;
    date: string;
    description: string;
    image: string;
    readMoreUrl?: string;
  }>;
  footerData?: {
    playStoreUrl?: string;
    appStoreUrl?: string;
    copyRightText?: string;
    termsLink?: string;
    privacyLink?: string;
    footerLogo?: {
      url: string;
      width?: number;
      height?: number;
      alternativeText?: string;
    };
    playStoreLogo?: {
      url: string;
      width?: number;
      height?: number;
      alternativeText?: string;
    };
    appStoreLogo?: {
      url: string;
      width?: number;
      height?: number;
      alternativeText?: string;
    };
    footerMenus?: Array<{
      title: string;
      menuItem: Array<{
        text: string;
        url: string;
        newTab?: boolean;
      }>;
    }>;
    socialMenu?: {
      title: string;
      menuPosition?: 'right' | 'left';
      menuItem: Array<{
        icon: {
          url: string;
          alternativeText?: string;
        };
        text: string;
        url: string;
        newTab?: boolean;
      }>;
    };
  };
}

export function TemplateThree({
  headerMenuItems = [],
  logo,
  heroSlides = [],
  statistics = [],
  facilities = [],
  hisaInfo,
  events = [],
  internationalEvents = [],
  accreditations = [],
  principles = [],
  testimonials = [],
  news = [],
  footerData,
}: TemplateThreeProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header
        logo={logo}
        menuItems={headerMenuItems}
        singInAvailable={false}
        containerSize="xl"
        headerButton={{
          label: 'Enquire Now',
          variant: 'solid',
          color: 'auto',
          onClick: () => {},
        }}
      ></Header>

      <main className="min-h-screen">
        {/* Hero Carousel Section */}
        {heroSlides.length > 0 && (
          <section className="hfn-mb-5 md:hfn-mb-0">
            <HFNCarousel
              variant="splitHero"
              slides={heroSlides}
              showDots={true}
              showArrows={true}
              loop={true}
              autoPlay={false}
            />
          </section>
        )}

        {/* Statistics Section */}
        {statistics.length > 0 && (
          <PrinciplesGrid
            variant="statistics"
            items={statistics}
            bottomNote="Note: The stats are taken from the PGBA website."
          />
        )}

        {/* Facilities Section */}
        {facilities.length > 0 && (
          <section className="hfn-py-4">
            <div className="hfn-container-xl mx-auto">
              <p className="sm:text-[32px] hfn-grey-400 text-[24px] font-[700] hfn-mb-4 hfn-mt-8 font-pfDisplay text-center">
                Explore Our Sports Facilities
              </p>
              <p className="text-center text-gray-600 hfn-mb-8 font-publicSans">
                Choose from world-class facilities designed to inspire fitness,
                competition, and fun.
              </p>
              <div className="hfn-container-grid">
                <div className="hfn-row hfn-gap-6 items-stretch">
                  {/* Large facility card */}
                  {facilities[0] && (
                    <div className="grid-col-12 grid-col-lg-5 flex">
                      <SmartLink
                        href={facilities[0].url}
                        className="flex-1 flex flex-col"
                      >
                        <HFNCard
                          imageSrc={facilities[0].image}
                          imageAlt={facilities[0].title}
                          imageWrapperClass="h-[300px] lg:h-[auto]"
                          title={
                            <div className="flex items-center justify-between w-full">
                              <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex-1">
                                {facilities[0].title}
                              </h3>
                              <HFNButton
                                variant="text"
                                color="primary"
                                label="Enquire Now"
                                iconName="arrow-right"
                                iconPosition="right"
                                className="hfn-title-md font-bold flex-shrink-0"
                              />
                            </div>
                          }
                          width="100%"
                          className="h-full flex-1 flex flex-col rounded-xl hover:shadow-md transition-transform duration-300 border hfn-border-stroke-subtle [&_.card-image]:flex-1 [&_.card-image_img]:h-full [&_.card-image_img]:object-cover"
                          cardContentClassName="hfn-p-4 flex-shrink-0"
                        />
                      </SmartLink>
                    </div>
                  )}
                  {/* Smaller facility cards */}
                  <div className="grid-col-12 grid-col-lg-7">
                    <div className="grid grid-cols-12 gap-6">
                      {/* First card - full width */}
                      {facilities[1] && (
                        <div key={facilities[1].id} className="col-span-12">
                          <SmartLink href={facilities[1].url}>
                            <HFNCard
                              imageSrc={facilities[1].image}
                              imageAlt={facilities[1].title}
                              title={
                                <div className="flex items-center justify-between w-full">
                                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex-1">
                                    {facilities[1].title}
                                  </h3>
                                  <HFNButton
                                    variant="text"
                                    color="primary"
                                    label="Enquire Now"
                                    iconName="arrow-right"
                                    iconPosition="right"
                                    className="hfn-title-md font-bold flex-shrink-0"
                                  />
                                </div>
                              }
                              width="100%"
                              className="h-full rounded-xl hover:shadow-md transition-transform duration-300 border hfn-border-stroke-subtle"
                              cardContentClassName="hfn-p-4"
                            />
                          </SmartLink>
                        </div>
                      )}
                      {/* Remaining cards - two columns */}
                      {facilities.slice(2).map((facility) => (
                        <div
                          key={facility.id}
                          className="col-span-12 sm:col-span-6"
                        >
                          <SmartLink href={facility.url}>
                            <HFNCard
                              imageSrc={facility.image}
                              imageAlt={facility.title}
                              title={
                                <div className="flex items-center justify-between w-full">
                                  <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 flex-1">
                                    {facility.title}
                                  </h3>
                                  <HFNButton
                                    variant="text"
                                    color="primary"
                                    label="Enquire Now"
                                    iconName="arrow-right"
                                    iconPosition="right"
                                    className="hfn-title-md font-bold flex-shrink-0"
                                  />
                                </div>
                              }
                              width="100%"
                              className="h-full rounded-xl hover:shadow-md transition-transform duration-300 border hfn-border-stroke-subtle"
                              cardContentClassName="hfn-py-4 hfn-px-2"
                            />
                          </SmartLink>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* HISA Info Section */}
        {hisaInfo && (
          <section className="hfn-py-4">
            <div className="mx-auto max-w-[1280px] hfn-py-4">
              <p className="sm:text-[32px] hfn-grey-400 text-[24px] font-[700] hfn-mb-4 sm:hfn-mt-8 font-pfDisplay text-center">
                {hisaInfo.title}
              </p>
              <p className="text-center text-gray-600 hfn-mb-8 font-publicSans">
                {hisaInfo.subtitle}
              </p>
              {hisaInfo.knowMoreUrl && (
                <div className="text-right hfn-mb-4">
                  <SmartLink href={hisaInfo.knowMoreUrl}>
                    <HFNButton
                      variant="text"
                      color="primary"
                      label="Know more"
                      className="font-bold"
                    />
                  </SmartLink>
                </div>
              )}
              <div>
                <div className="hfn-container-grid mx-auto hfn-px-0">
                  <div className="hfn-row hfn-gap-5 justify-center hfn-mb-8 lg:hfn-mb-10 hfn-shadow-sm rounded md:hfn-p-6 hfn-p-1 bg-[#F9FCFE] border hfn-border-stroke-subtle">
                    <div className="flex justify-center grid-col-12 grid-col-md-5 hfn-p-2 self-start md:order-1">
                      <img
                        alt={hisaInfo.title}
                        loading="lazy"
                        width="450"
                        height="350"
                        className="rounded-[8px]"
                        src={hisaInfo.image}
                      />
                    </div>
                    <div className="hfn-p-3 grid-col-12 grid-col-md-7 md:order-2 hfn-px-4 md:hfn-px-0">
                      <h2 className="sm:text-[32px] text-[24px] font-bold hfn-mb-4 font-pfDisplay">
                        {hisaInfo.title}
                      </h2>
                      <div
                        className="text-gray-700 hfn-gap-4 flex flex-col"
                        dangerouslySetInnerHTML={{
                          __html: hisaInfo.description,
                        }}
                      />
                    </div>
                    {hisaInfo.facilities && hisaInfo.facilities.length > 0 && (
                      <div className="grid-col-12 text-center order-last">
                        <div className="border-t border-[#e5e7eb] hfn-m-4 divide-x divide-y hfn-py-5">
                          <b className="text-bold">
                            World-Class Facilities Spanning 54,680 sq. ft., the
                            HISA offers top-tier infrastructure
                          </b>
                        </div>
                        <div className="flex flex-wrap justify-center">
                          {hisaInfo.facilities.map((facility, index) => (
                            <div
                              key={index}
                              className="w-1/2 md:w-1/5 text-center hfn-px-2 relative hfn-my-2 border-none"
                            >
                              <div className="w-12 h-12 mx-auto hfn-mb-3 flex items-center justify-center">
                                <img
                                  alt={facility.title}
                                  loading="lazy"
                                  width="32"
                                  height="32"
                                  src={facility.icon}
                                />
                              </div>
                              <div className="font-bold hfn-p-2 text-sm text-gray-700 leading-tight uppercase border-l border-[#e5e7eb]">
                                <p>{facility.title}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Events Section */}
        {events.length > 0 && (
          <section className="hfn-py-5 hfn-px-4 bg-white">
            <div className="hfn-container-xl">
              <p className="sm:text-[32px] hfn-grey-400 text-[24px] font-[700] hfn-mb-4 sm:hfn-mt-5 font-pfDisplay text-center">
                Top Upcoming Events
              </p>
              <p className="text-gray-600 hfn-mb-6 text-center">
                Discover Events and Programs - Join Our Upcoming Events!
              </p>
              <HFNTab
                defaultValue="domestic"
                variant="solid-rounded"
                listAlignment="center"
                onViewAll={undefined}
                items={[
                  {
                    id: 'domestic',
                    label: 'Domestic',
                    content: (
                      <div className="relative">
                        <div className="hfn-gap-4 flex flex-col max-h-[545px] overflow-y-auto hfn-pr-4">
                          {events.map((event) => (
                            <div
                              key={event.id}
                              className="flex hfn-gap-4 sm:hfn-gap-6 hfn-p-4 sm:hfn-p-6 rounded-xl bg-white border hfn-border-stroke-subtle"
                            >
                              <div className="text-center min-w-[70px] sm:min-w-[90px] flex flex-col justify-center items-center hfn-pr-2 sm:hfn-pr-4">
                                <div className="text-xs sm:text-sm text-gray-600 font-medium uppercase mb-1">
                                  {event.day}
                                </div>
                                <div className="text-3xl sm:text-4xl font-bold leading-none hfn-blue-P200">
                                  {event.date}
                                </div>
                              </div>
                              <div className="flex-1 flex flex-col justify-center min-w-0">
                                <h3 className="text-sm hfn-grey-400 hfn-mb-3 leading-relaxed">
                                  {event.title}
                                </h3>
                                <div className="flex flex-wrap hfn-gap-2 sm:hfn-gap-4 text-sm text-gray-600 hfn-p-2 sm:hfn-p-3 rounded hfn-bg-background-elevated border hfn-border-stroke-subtle">
                                  <div className="flex items-center gap-2 hfn-mr-4">
                                    <House className="w-4 h-4 hfn-grey-300 flex-shrink-0" />
                                    <span>BAI</span>
                                  </div>
                                  <div className="flex items-center gap-2 hfn-mr-4">
                                    <Calendar className="w-4 h-4 hfn-grey-300 flex-shrink-0" />
                                    <span>{event.dateFull}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 hfn-grey-300 flex-shrink-0" />
                                    <span>{event.location}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ),
                  },
                  {
                    id: 'international',
                    label: 'International',
                    content: (
                      <div className="relative">
                        <div className="hfn-gap-4 flex flex-col max-h-[545px] overflow-y-auto hfn-pr-4">
                          {internationalEvents.length > 0 ? (
                            internationalEvents.map((event) => (
                              <div
                                key={event.id}
                                className="flex hfn-gap-4 sm:hfn-gap-6 hfn-p-4 sm:hfn-p-6 rounded-xl bg-white border hfn-border-stroke-subtle"
                              >
                                <div className="text-center min-w-[70px] sm:min-w-[90px] flex flex-col justify-center items-center hfn-pr-2 sm:hfn-pr-4">
                                  <div className="text-xs sm:text-sm text-gray-600 font-medium uppercase mb-1">
                                    {event.day}
                                  </div>
                                  <div className="text-3xl sm:text-4xl font-bold leading-none hfn-blue-P200">
                                    {event.date}
                                  </div>
                                </div>
                                <div className="flex-1 flex flex-col justify-center min-w-0">
                                  <h3 className="font-medium hfn-grey-400 text-sm sm:text-base hfn-mb-3 leading-relaxed">
                                    {event.title}
                                  </h3>
                                  <div className="flex flex-wrap hfn-gap-2 sm:hfn-gap-4 text-xs sm:text-sm text-gray-600 hfn-p-2 sm:hfn-p-3 rounded hfn-bg-background-elevated border hfn-border-stroke-subtle">
                                    <div className="flex items-center gap-2">
                                      <House className="w-4 h-4 hfn-grey-300 flex-shrink-0" />
                                      <span>BAI</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Calendar className="w-4 h-4 hfn-grey-300 flex-shrink-0" />
                                      <span>{event.dateFull}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <MapPin className="w-4 h-4 hfn-grey-300 flex-shrink-0" />
                                      <span>{event.location}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                            <p className="text-center text-gray-600 hfn-py-8">
                              No international events at this time.
                            </p>
                          )}
                        </div>
                      </div>
                    ),
                  },
                ]}
                listProps={{
                  'aria-label': 'Demo Tabs',
                  className:
                    'flex overflow-x-auto whitespace-nowrap gap-2 border border-[#e5e7eafc] hfn-p-1 hfn-my-4 rounded-xl sm:flex-nowrap sm:justify-end',
                }}
              />
            </div>
          </section>
        )}

        {/* Accreditations Section */}
        {accreditations.length > 0 && (
          <section className="hfn-py-8">
            <div className="hfn-container-xl mx-auto hfn-px-4">
              <p className="sm:text-[32px] text-[24px] font-[700] hfn-mb-4 sm:hfn-mt-2 font-pfDisplay text-center">
                Accreditations
              </p>
              <p className="text-gray-600 text-center hfn-mb-12 font-publicSans">
                Building Bridges, Strengthening Bonds, and Transforming Lives
                Together
              </p>
              <div className="hfn-container-grid">
                <div className="hfn-row">
                  {accreditations.map((accreditation, index) => (
                    <div
                      key={accreditation.id}
                      className={`grid-col-6 grid-col-md-4 grid-col-lg-2 flex flex-col items-center justify-between 
                        text-center relative hfn-my-5 lg:hfn-my-0 
                        ${index < accreditations.length - 1 ? 'sm:border-r hfn-border-stroke-subtle' : ''}
                        ${index % 2 === 0 ? 'border-r sm:border-r-1' : ''}
                        `}
                    >
                      <img
                        alt={accreditation.name}
                        loading="lazy"
                        width="60"
                        height="60"
                        className="hfn-mb-4 h-[60px]"
                        src={accreditation.logo}
                      />
                      <p className="font-semibold hfn-mb-1 h-[20px]">
                        ({accreditation.name})
                      </p>
                      <p className="text-sm text-gray-500 w-3/4 h-[60px]">
                        {accreditation.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Principles Section */}
        {principles.length > 0 && <PrinciplesGrid items={principles} />}

        {/* Testimonials Section */}
        {testimonials.length > 0 && (
          <HFNCarousel
            variant="playerTestimonial"
            slides={testimonials}
            backgroundImage="https://sports.heartfulness.org/gopichand1.png"
            sectionTitleText="Player Testimonials"
            showDots={true}
            showArrows={false}
            loop={true}
            autoPlay={true}
            autoPlayInterval={5000}
          />
        )}

        {/* News Section */}
        {news.length > 0 && (
          <section className="sm:hfn-pb-8 md:hfn-pb-12 bg-[#f9fafb] hfn-py-5">
            <div className="hfn-container-xl mx-auto hfn-mb-12">
              <p className="sm:text-[32px] text-[24px] font-[700] font-pfDisplay text-center hfn-pt-12 hfn-mb-2">
                Latest News & Updates
              </p>
              <p className="text-center text-gray-600 hfn-mb-12">
                Stay Updated on Inspiring News, Information, and Transformative
              </p>
              <div className="hfn-container-grid">
                <div className="hfn-row hfn-gap-6">
                  {news.map((item) => (
                    <div
                      key={item.id}
                      className="grid-col-12 grid-col-md-6 grid-col-lg-4 flex"
                    >
                      <HFNNewsCard
                        imageSrc={item.image}
                        imageAlt={item.title}
                        title={
                          <p className="font-bold text-base leading-snug break-words">
                            {item.title}
                          </p>
                        }
                        date={item.date}
                        description={
                          <p className="text-sm leading-relaxed break-words line-clamp-3">
                            {item.description}
                          </p>
                        }
                        readMoreUrl={item.readMoreUrl}
                        readMoreNewTab={false}
                        readMoreLabel="Read More"
                        width="100%"
                        className="bg-white rounded-xl overflow-hidden hfn-shadow-sm h-full flex flex-col"
                        cardContentClassName="hfn-p-4 hfn-pb-6 flex flex-col flex-grow"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      {footerData && (
        <Footer
          data={{
            playStoreUrl: footerData.playStoreUrl || '',
            appStoreUrl: footerData.appStoreUrl || '',
            copyRightText: footerData.copyRightText || '',
            termsLink: footerData.termsLink || null,
            privacyLink: footerData.privacyLink || null,
            footerLogo: footerData.footerLogo
              ? {
                  url: footerData.footerLogo.url,
                  width: footerData.footerLogo.width || 180,
                  height: footerData.footerLogo.height || 56,
                  alternativeText: footerData.footerLogo.alternativeText,
                }
              : undefined,
            playStoreLogo: footerData.playStoreLogo
              ? {
                  url: footerData.playStoreLogo.url,
                  width: footerData.playStoreLogo.width || 120,
                  height: footerData.playStoreLogo.height || 40,
                  alternativeText: footerData.playStoreLogo.alternativeText,
                }
              : undefined,
            appStoreLogo: footerData.appStoreLogo
              ? {
                  url: footerData.appStoreLogo.url,
                  width: footerData.appStoreLogo.width || 120,
                  height: footerData.appStoreLogo.height || 40,
                  alternativeText: footerData.appStoreLogo.alternativeText,
                }
              : undefined,
            footerMenus:
              footerData.footerMenus?.map((menu) => ({
                title: menu.title,
                menuItem: menu.menuItem.map((item) => ({
                  text: item.text,
                  url: item.url,
                  newTab: item.newTab ?? null,
                })),
              })) || [],
            socialMenu: footerData.socialMenu
              ? {
                  title: footerData.socialMenu.title,
                  menuPosition: 'left',
                  menuItem: footerData.socialMenu.menuItem.map((item) => ({
                    icon: item.icon,
                    text: item.text,
                    url: item.url,
                    newTab: item.newTab ?? null,
                  })),
                }
              : undefined,
            footerGridClass: {
              leftSideGrid: 'col-span-full md:col-span-3 mb-8 md:mb-0',
              rightSideGrid:
                'col-span-full md:col-span-9 flex sm:gap-6 gap-3 flex-wrap sm:justify-center',
            },
          }}
          containerSize="xl"
        />
      )}
    </div>
  );
}
