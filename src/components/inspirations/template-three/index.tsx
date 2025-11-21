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
  logo?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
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
  enquireButtonLabel = 'Enquire Now',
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
        className="border-b-2 border-secondary-light"
      >
        <div className="hidden lg:block">
          <HFNButton
            variant="solid"
            color="primary"
            size="sm"
            label={enquireButtonLabel}
            className="h-10 hfn-py-2 hfn-px-6 rounded-[8px] font-bold"
          />
        </div>
      </Header>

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
          <section className="z-10 relative hfn-container-xl mx-auto hfn-mt-0 lg:hfn-mt-10 hfn-px-[5%]">
            <div
              className="border text-card-foreground bg-white rounded-none lg:rounded-[8px] hfn-shadow-lg"
              style={{ border: '1px solid #e5e7eb' }}
            >
              <div className="hfn-p-4">
                <div className="flex flex-nowrap justify-between items-start relative">
                  {statistics.map((stat, index) => (
                    <div
                      key={stat.id}
                      className={`relative flex flex-col items-center justify-center text-center hfn-px-4 hfn-pt-4 flex-1 min-w-0 ${index > 0 ? 'border-l' : ''}`}
                      style={
                        index > 0
                          ? { borderLeft: '1px solid #e5e7eb' }
                          : undefined
                      }
                    >
                      <div className="flex justify-center hfn-mb-4">
                        <img
                          alt={stat.label}
                          loading="lazy"
                          width="40"
                          height="40"
                          src={stat.icon}
                        />
                      </div>
                      <div className="text-3xl hfn-m-3 text-black font-bold">
                        {stat.value}
                      </div>
                      <div className="hfn-caption font-semibold text-black uppercase">
                        {stat.label}
                      </div>
                      <div className="hfn-display-3 font-publicSans text-gray-600 hfn-mt-3">
                        <p>{stat.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="hfn-mt-4 hfn-pt-4"
                  style={{ borderTop: '1px solid #e5e7eb' }}
                >
                  <p className="text-sm text-gray-500 text-center">
                    Note: The stats are taken from the PGBA website.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Facilities Section */}
        {facilities.length > 0 && (
          <section className="hfn-py-4 hfn-px-4">
            <div className="hfn-container-xl mx-auto">
              <p className="sm:text-[32px] text-[#333333] text-[24px] font-[700] hfn-mb-4 sm:hfn-mt-8 font-pfDisplay text-center">
                Explore Our Sports Facilities
              </p>
              <p className="text-center text-gray-600 hfn-mb-8 font-publicSans">
                Choose from world-class facilities designed to inspire fitness,
                competition, and fun.
              </p>
              <div className="hfn-container-grid">
                <div className="hfn-row hfn-gap-6">
                  {/* Large facility card */}
                  {facilities[0] && (
                    <div className="grid-col-12 grid-col-lg-5">
                      <SmartLink href={facilities[0].url}>
                        <HFNCard
                          imageSrc={facilities[0].image}
                          imageAlt={facilities[0].title}
                          title={facilities[0].title}
                          width="100%"
                          className="h-full rounded-xl hover:shadow-md transition-transform duration-300"
                          style={{ border: '1px solid #e5e7eb' }}
                          cardContentClassName="hfn-p-4"
                          description={
                            <HFNButton
                              variant="text"
                              color="primary"
                              label="Enquire Now"
                              iconName="arrow-right"
                              iconPosition="right"
                              className="hfn-title-md font-bold"
                            />
                          }
                        />
                      </SmartLink>
                    </div>
                  )}
                  {/* Smaller facility cards */}
                  <div className="grid-col-12 grid-col-lg-7">
                    <div className="hfn-container-grid">
                      <div className="hfn-row hfn-gap-6">
                        {facilities.slice(1).map((facility) => (
                          <div
                            key={facility.id}
                            className="grid-col-12 grid-col-sm-6"
                          >
                            <SmartLink href={facility.url}>
                              <HFNCard
                                imageSrc={facility.image}
                                imageAlt={facility.title}
                                title={facility.title}
                                width="100%"
                                className="h-full rounded-xl hover:shadow-md transition-transform duration-300"
                                style={{ border: '1px solid #e5e7eb' }}
                                cardContentClassName="hfn-p-4"
                                description={
                                  <HFNButton
                                    variant="text"
                                    color="primary"
                                    label="Enquire Now"
                                    iconName="arrow-right"
                                    iconPosition="right"
                                    className="hfn-title-md font-bold"
                                  />
                                }
                              />
                            </SmartLink>
                          </div>
                        ))}
                      </div>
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
            <div
              className="mx-auto"
              style={{ maxWidth: '1280px', paddingLeft: 0, paddingRight: 0 }}
            >
              <p className="sm:text-[32px] text-[#333333] text-[24px] font-[700] hfn-mb-4 sm:hfn-mt-8 font-pfDisplay text-center">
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
                <div
                  className="hfn-container-grid mx-auto"
                  style={{ paddingLeft: 0, paddingRight: 0 }}
                >
                  <div
                    className="hfn-row hfn-gap-5 justify-center hfn-mb-16 lg:hfn-mb-10 hfn-shadow-sm rounded md:hfn-p-6 hfn-p-1 bg-[#F9FCFE]"
                    style={{
                      border: '1px solid #e5e7eb',
                    }}
                  >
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
                        <div className="border-t divide-x divide-y hfn-py-5">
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
                              <div className="font-bold text-[10px] text-sm text-gray-700 leading-tight uppercase">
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
            <div className="hfn-container-lg mx-auto">
              <p className="sm:text-[32px] text-[#333333] text-[24px] font-[700] hfn-mb-4 sm:hfn-mt-5 font-pfDisplay text-center">
                Top Upcoming Events
              </p>
              <p className="hfn-caption sm:text-[16px] text-gray-600 hfn-mb-8 text-center font-publicSans">
                Discover Events and Programs - Join Our Upcoming Events!
              </p>
              <HFNTab
                defaultValue="domestic"
                variant="solid-rounded"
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
                              className="flex hfn-gap-4 sm:hfn-gap-6 hfn-p-4 sm:hfn-p-6 rounded-xl bg-white"
                              style={{
                                border: '1px solid #e5e7eb',
                              }}
                            >
                              <div className="text-center min-w-[70px] sm:min-w-[90px] flex flex-col justify-center items-center hfn-pr-2 sm:hfn-pr-4">
                                <div className="text-xs sm:text-sm text-gray-600 font-medium uppercase mb-1">
                                  {event.day}
                                </div>
                                <div
                                  className="text-3xl sm:text-4xl font-bold leading-none"
                                  style={{ color: '#0044AA' }}
                                >
                                  {event.date}
                                </div>
                              </div>
                              <div className="flex-1 flex flex-col justify-center min-w-0">
                                <h3 className="font-medium text-[#333333] text-sm sm:text-base hfn-mb-3 leading-relaxed">
                                  {event.title}
                                </h3>
                                <div
                                  className="flex flex-wrap hfn-gap-2 sm:hfn-gap-4 text-xs sm:text-sm text-gray-600 hfn-p-2 sm:hfn-p-3 rounded"
                                  style={{
                                    backgroundColor: '#f5f5f5',
                                    border: '1px solid #e5e7eb',
                                  }}
                                >
                                  <div className="flex items-center gap-2">
                                    <House className="w-4 h-4 text-[#595959] flex-shrink-0" />
                                    <span>BAI</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-[#595959] flex-shrink-0" />
                                    <span>{event.dateFull}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-[#595959] flex-shrink-0" />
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
                                className="flex hfn-gap-4 sm:hfn-gap-6 hfn-p-4 sm:hfn-p-6 rounded-xl bg-white"
                                style={{
                                  border: '1px solid #e5e7eb',
                                }}
                              >
                                <div className="text-center min-w-[70px] sm:min-w-[90px] flex flex-col justify-center items-center hfn-pr-2 sm:hfn-pr-4">
                                  <div className="text-xs sm:text-sm text-gray-600 font-medium uppercase mb-1">
                                    {event.day}
                                  </div>
                                  <div
                                    className="text-3xl sm:text-4xl font-bold leading-none"
                                    style={{ color: '#0044AA' }}
                                  >
                                    {event.date}
                                  </div>
                                </div>
                                <div className="flex-1 flex flex-col justify-center min-w-0">
                                  <h3 className="font-medium text-[#333333] text-sm sm:text-base hfn-mb-3 leading-relaxed">
                                    {event.title}
                                  </h3>
                                  <div
                                    className="flex flex-wrap hfn-gap-2 sm:hfn-gap-4 text-xs sm:text-sm text-gray-600 hfn-p-2 sm:hfn-p-3 rounded"
                                    style={{
                                      backgroundColor: '#f5f5f5',
                                      border: '1px solid #e5e7eb',
                                    }}
                                  >
                                    <div className="flex items-center gap-2">
                                      <House className="w-4 h-4 text-[#595959] flex-shrink-0" />
                                      <span>BAI</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Calendar className="w-4 h-4 text-[#595959] flex-shrink-0" />
                                      <span>{event.dateFull}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <MapPin className="w-4 h-4 text-[#595959] flex-shrink-0" />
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
                  className: 'justify-center hfn-mb-4',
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
                      className="grid-col-6 grid-col-md-4 grid-col-lg-2 flex flex-col items-center justify-between text-center relative hfn-my-5 lg:hfn-my-0"
                      style={{
                        borderRight:
                          index < accreditations.length - 1
                            ? '1px solid #e5e7eb'
                            : 'none',
                      }}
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
        {principles.length > 0 && (
          <section className="hfn-py-0 md:hfn-py-12 hfn-px-5 rounded bg-[#F9FCFE]">
            <div className="hfn-container-xl mx-auto">
              <p className="sm:text-[32px] text-[24px] font-[700] hfn-mb-4 sm:hfn-mt-4 font-pfDisplay text-center">
                Our Principles
              </p>
              <p className="text-center text-[#595959] hfn-mb-6 font-publicSans">
                Guided by the values of Heartfulness, We Help Aspiring Champions
                to Achieve Their Dreams
              </p>
              <div className="hfn-container-grid">
                <div
                  className="hfn-row md:rounded-xl overflow-hidden"
                  style={{
                    gap: 0,
                    boxSizing: 'border-box',
                    border: '1px solid #e5e7eb',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
                    margin: 0,
                  }}
                >
                  {principles.map((principle, index) => {
                    const isLastInRow = (index + 1) % 4 === 0;
                    const isFirstInRow = index % 4 === 0;
                    const totalRows = Math.ceil(principles.length / 4);
                    const currentRow = Math.floor(index / 4);
                    const isInLastRow = currentRow === totalRows - 1;

                    return (
                      <div
                        key={principle.id}
                        className="grid-col-12 grid-col-sm-6 grid-col-md-3 bg-white flex flex-col items-center"
                        style={{
                          boxSizing: 'border-box',
                          borderTop:
                            currentRow === 0 ? 'none' : '1px solid #e5e7eb',
                          borderRight: isLastInRow
                            ? 'none'
                            : '1px solid #e5e7eb',
                          borderBottom: isInLastRow
                            ? 'none'
                            : '1px solid #e5e7eb',
                          borderLeft: isFirstInRow
                            ? 'none'
                            : '1px solid #e5e7eb',
                          margin: 0,
                          padding: '1.5rem 1rem',
                        }}
                      >
                        <div className="flex items-center justify-center hfn-mb-4">
                          <img
                            alt={principle.title}
                            loading="lazy"
                            width="48"
                            height="48"
                            className="opacity-70 hover:opacity-100 transition-opacity"
                            src={principle.icon}
                          />
                        </div>
                        <h3 className="font-publicSans text-[#595959] font-bold text-sm uppercase hfn-mb-3 text-center">
                          {principle.title}
                        </h3>
                        <p className="text-sm text-[#595959] leading-[22px] text-center">
                          {principle.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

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
          <section className="sm:hfn-pb-8 md:hfn-pb-12 hfn-px-4 bg-gray-50 hfn-py-5">
            <div className="hfn-container-xl mx-auto">
              <p className="sm:text-[32px] text-[24px] font-[700] font-pfDisplay text-center hfn-pt-12 hfn-mb-2">
                Latest News & Updates
              </p>
              <p className="text-center text-gray-600 hfn-mb-8 font-publicSans">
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
                  menuItem: footerData.socialMenu.menuItem.map((item) => ({
                    icon: item.icon,
                    text: item.text,
                    url: item.url,
                    newTab: item.newTab ?? null,
                  })),
                }
              : undefined,
          }}
        />
      )}
    </div>
  );
}
