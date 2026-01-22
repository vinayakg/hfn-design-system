import React, { useState } from 'react';
import { Header } from '@/components/core/header';
import { Footer } from '@/components/core/footer';
import { IconName } from '@/components/core/icon';
import { HFNCarousel, SplitShowcaseSlide } from '@/components/core/carousel';
import { HFNButton, HFNCard } from '@/index';
import Amenities from './Amenities';
import Venue from './Venue';
import DiscoverPurpose from './DiscoverPurpose';
import { SelectOption } from '@/components/core/select';

export interface BookRating {
  platform: 'amazon' | 'goodreads';
  rating: number;
  count: number;
}

export interface BookBadge {
  text: string;
  bgColor?: string;
  textColor?: string;
}

export interface BookAction {
  label: string;
  url?: string;
  variant?: 'solid' | 'outline' | 'text';
  color?:
    | 'primary'
    | 'secondary'
    | 'default'
    | 'warning'
    | 'success'
    | 'error'
    | 'auto';
  iconName?: IconName;
  iconPosition?: 'left' | 'right';
  onClick?: () => void;
}

export interface Book {
  id: string | number;
  title: string;
  author: string;
  description: string;
  image: string;
  imageAlt?: string;
  badge?: BookBadge;
  ratings?: BookRating[];
  actions?: BookAction[];
  knowMoreUrl?: string;
  knowMoreLabel?: string;
  hasAudio?: boolean;
  audioUrl?: string;
}

export interface AuthorInfo {
  name: string;
  title?: string;
  image: string;
  imageAlt?: string;
  bio: string | React.ReactNode;
}

interface cardDataProps {
  id: number;
  title: string | React.ReactNode;
  image: string;
  imageWrapperClass: string;
  buttonGroup: Array<{
    label: string;
    variant: 'solid' | 'outline' | 'text';
    iconName?: IconName;
    iconPosition?: 'left' | 'right';
    className?: string;
  }>;
  statData?: Array<{
    title: string;
    value: string;
  }>;
  eventSchedule?: Array<{
    title: React.ReactNode;
    description?: React.ReactNode;
  }>;
  dormInfo: React.ReactNode;
  joinUsButton: {
    label: string;
    variant: 'solid' | 'outline' | 'text';
    iconName?: IconName;
    iconPosition?: 'left' | 'right';
    className?: string;
  };
}

export interface TemplateFourProps {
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
  heroSubtitle?: React.ReactNode | string;
  heroDescription?: string;
  bannerSlides?: SplitShowcaseSlide[];
  eventDataCards?: Array<cardDataProps>;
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
  footerContainerSize?: 'sm' | 'md' | 'lg' | 'xl';
  onSignIn?: () => void;
  className?: string;
}

const generateCardDescription = (cardData: cardDataProps) => {
  return (
    <div className="hfn-container-grid">
      {cardData?.buttonGroup && (
        <div className="hfn-row">
          {cardData?.buttonGroup?.map((c) => {
            return (
              <div className="hfn-grid-col-12 hfn-grid-col-md-12 hfn-grid-col-lg-6">
                <HFNButton {...c} />
              </div>
            );
          })}
        </div>
      )}
      {cardData?.statData && (
        <div className="hfn-row hfn-m-2">
          {cardData?.statData?.map((s) => {
            return (
              <div className="hfn-grid-col-12 hfn-grid-col-lg-4">
                <div className="flex flex-col justify-between justify-center text-center h-full hfn-p-5 border border-[#EAEAEA] rounded-xl bg-card text-card-foreground">
                  <span className="text-md font-publicsan font-bold text-[#090C0F]">
                    {s?.value}
                  </span>
                  <span className="color-[#454950] mt-2 items-center font-publicsan text-sm font-normal">
                    {s?.title}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <h3 className="hfn-h4 hfn-mx-3 hfn-my-5">Events Schedule</h3>
      {cardData?.eventSchedule && (
        <div className="hfn-row hfn-m-2">
          {cardData?.eventSchedule?.map((e) => {
            return (
              <div className="hfn-grid-col-12 w-full flex-1 rounded-[7px] border border-[#EAEAEA] bg-[#E6EBF580] hfn-p-4 hfn-mb-1">
                <>{e?.title}</>
                {e?.description && (
                  <div className="hfn-mt-3">{e?.description}</div>
                )}
              </div>
            );
          })}
        </div>
      )}
      {cardData?.dormInfo}
      {cardData?.joinUsButton && <HFNButton {...cardData?.joinUsButton} />}
    </div>
  );
};

export const TemplateFour: React.FC<TemplateFourProps> = ({
  headerMenuItems = [],
  logo,
  locales = [],
  selectedLocale,
  heroTitle,
  heroSubtitle,
  heroDescription,
  bannerSlides = [],
  eventDataCards = [],
  footerData,
  footerContainerSize,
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
          <div className="hfn-px-4">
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
              singInAvailable={false}
            />
          </div>
        )}

      {/* Hero Section */}
      {(heroTitle || heroSubtitle || heroDescription || bannerSlides) && (
        <div className="hfn-container-xl" data-testid="banner-carousel">
          {(heroTitle || heroSubtitle || heroDescription) && (
            <div
              className={`hfn-px-2 hfn-pt-8 text-center sm:hfn-px-4 sm:hfn-pt-10 hfn-mb-6 md:hfn-px-0 md:hfn-pt-12 ${
                !bannerSlides ||
                !Array.isArray(bannerSlides) ||
                bannerSlides.length === 0
                  ? 'hfn-pb-8 sm:hfn-pb-10 md:hfn-pb-12'
                  : ''
              }`}
            >
              <div className="content">
                <div className="prose max-w-none">
                  {(heroTitle || heroSubtitle) && (
                    <h1 className="hfn-mb-3 sm:hfn-mb-4 md:hfn-mb-6 hfn-px-2 sm:hfn-px-0 hfn-h2">
                      <b>{heroTitle}</b>{' '}
                      {heroSubtitle && (
                        <span className="font-normal italic">
                          {heroSubtitle}
                        </span>
                      )}
                    </h1>
                  )}
                  {heroDescription && (
                    <p className="hfn-display-1 max-w-5xl mx-auto hfn-px-2 sm:hfn-px-0 md:whitespace-nowrap hfn-h3">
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
              <div className="hfn-pb-8 sm:hfn-pb-10 md:hfn-pb-12">
                <HFNCarousel
                  variant="split"
                  slides={bannerSlides}
                  autoPlay={true}
                  autoPlayInterval={2000}
                  showDots={false}
                  showArrows={true}
                  arrowsPosition="inside"
                  loop={true}
                />
              </div>
            )}
        </div>
      )}

      {/* Event Cards Section */}
      {eventDataCards &&
        Array.isArray(eventDataCards) &&
        eventDataCards.length > 0 && (
          <div className="bg-white">
            <div className="bg-paleSky">
              <div className="hfn-container-grid hfn-container-xl hfn-pb-8 sm:hfn-pb-10 md:hfn-pb-12">
                <div className="hfn-row items-stretch">
                  {eventDataCards.map((card) => (
                    <div
                      key={card.id}
                      className="hfn-grid-col-12 hfn-grid-col-md-6 hfn-grid-col-lg-6 h-full"
                    >
                      <HFNCard
                        title={card?.title}
                        imageSrc={card?.image}
                        imageWrapperClass={card.imageWrapperClass}
                        imagePosition="middle"
                        description={generateCardDescription(card)}
                        className="hfn-p-5 border border-[#EAEAEA]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      <Amenities />
      <Venue />
      <div className="hfn-container-grid hfn-container-xl w-full pb-0">
        <div className="hfn-row hfn-mt-4">
          <div className="hfn-grid-col-12 hfn-grid-col-md-6">
            <h3 className="hfn-h3 hfn-pb-2">
              Experience Bhandara at Kanha Shanti Vanam
            </h3>
            <p>
              The upcoming Bhandara at Kanha Shanti Vanam is a sacred and
              uplifting celebration that brings together seekers from around the
              world to honor the 153rd Birth Anniversary of Shri Lalaji Maharaj,
              the revered first Guide of the Heartfulness tradition.
            </p>

            <p>
              Set amidst Kanha’s lush greenery and tranquil atmosphere, this
              grand gathering embodies the spirit of peace, harmony, and
              spiritual unity. Kanha Shanti Vanam, the global headquarters of
              the Heartfulness Institute, is also a model of sustainability,
              recognized with the IGBC Platinum Award and the Pride of Telangana
              Award in 2019, and the Telanganaku Haritha Haram Award for two
              consecutive years beginning in 2018.
            </p>

            <p>
              During the Bhandara, tens of thousands come together to meditate,
              reflect, and rejoice in a shared journey toward inner stillness.
              People from diverse cultures and backgrounds unite in an
              atmosphere of love and togetherness, experiencing the joy of
              collective meditation and the calmness that Kanha naturally
              inspires.
            </p>

            <p>
              More than just a celebration, the Bhandara is a living expression
              of universal brotherhood — a reminder that when hearts come
              together in sincerity and silence, the world moves a little closer
              to peace.
            </p>
          </div>
          <div className="hfn-grid-col-12 hfn-grid-col-md-6">
            <div className="hfn-p-2">
              <img
                src="https://heartfulness.org/in-en/celebrations/Bhandara2-venue.png"
                height={500}
                width={650}
                className="duration-400 group overflow-hidden transition-transform hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
        <div className="hfn-row hfn-mt-3">
          <div className="hfn-grid-col-12 hfn-grid-col-md-6">
            <div className="hfn-p-2">
              <img
                src="https://heartfulness.org/in-en/celebrations/Bhandara1-venue.png"
                height={500}
                width={650}
                className="duration-400 group overflow-hidden transition-transform hover:scale-[1.02]"
              />
            </div>
          </div>
          <div className="hfn-grid-col-12 hfn-grid-col-md-6">
            <h3 className="hfn-h3 hfn-pb-2">
              Celebrating 50 Years of the Shahjahanpur Ashram
            </h3>
            Following the Bhandara at Kanha Shanti Vanam, Heartfulness
            practitioners worldwide will commemorate the 50th anniversary of the
            Shahjahanpur Ashram, the birthplace of Shri Ram Chandra of
            Shahjahanpur
            <a
              href="https://heartfulness.org/global/babuji"
              target="_blank"
              className="text-[#003399] font-bold"
            >
              (Babuji Maharaj)
            </a>
            — the second Spiritual Master and founder of Shri Ram Chandra
            Mission (SRCM) in 1945. Building on the foundation laid by Shri Ram
            Chandra of Fatehgarh
            <a
              href="https://heartfulness.org/global/lalaji"
              target="_blank"
              className="text-[#003399] font-bold"
            >
              (Lalaji Maharaj)
            </a>
            , Babuji introduced the Sahaj Marg system to seekers globally. His
            legacy was carried forward by Shri Parthasarathi Rajagopalachari
            <a
              href="https://heartfulness.org/global/chariji"
              target="_blank"
              className="text-[#003399] font-bold"
            >
              (Chariji Maharaj)
            </a>
            and continues under Shri Kamlesh D. Patel
            <a
              href="https://heartfulness.org/global/kamlesh-d-patel"
              target="_blank"
              className="text-[#003399] font-bold"
            >
              (Daaji)
            </a>
            . This golden jubilee marks not only a milestone in the Mission’s
            history but also celebrates Babuji’s vision of unity, simplicity,
            and spiritual transformation for all.
          </div>
        </div>
      </div>
      <div className="hfn-container-xl hfn-pt-4">
        <DiscoverPurpose />
      </div>

      {/* Footer */}
      {footerData && (
        <div className="hfn-pt-10">
          <Footer data={footerData} containerSize={footerContainerSize} />
        </div>
      )}
    </div>
  );
};

TemplateFour.displayName = 'TemplateFour';

export default TemplateFour;
