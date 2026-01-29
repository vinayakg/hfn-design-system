import React, { useState } from 'react';
import { Header } from '@/components/core/header';
import {
  BannerHeroSlide,
  CardSlide,
  HFNCarousel,
} from '@/components/core/carousel';
import BannerImage from '../../../../src/assets/images/banner-inspiration-5.jpg';
import DonationIcon from '../../../../src/assets/images/donation-icon.svg';
import { Footer } from '@/components/core/footer';
import { HFNIcon, IconName } from '@/components/core/icon';
import { HFNButton } from '@/components/core/button';
import { SelectOption } from '@/components/core/select';

export interface TemplateFiveProps {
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
  developmentItems?: CardSlide[];
  galleryItems?: CardSlide[];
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

interface featuresProps {
  icon: IconName;
  title: string;
  description: string;
}

const features: Array<featuresProps> = [
  {
    icon: 'heart',
    title: 'Spiritual Heritage',
    description:
      'Preserving the sacred birthplace of Sahaj Marg and its spiritual legacy.',
  },
  {
    icon: 'users',
    title: 'Meditation Hall',
    description:
      'Creating spaces for practitioners worldwide to gather, meditate, and grow together.',
  },
  {
    icon: 'compass',
    title: 'Future Vision',
    description:
      'Developing state-of-the-art facilities rooted in the principles of our Masters',
  },
];

const facilities = [
  {
    title: 'Babuji Vanam',
    desc: 'Spiritual grove and meditation landscape',
  },
  {
    title: 'Meditation Hall',
    desc: 'Sanctuary of Serenity and Stillness',
  },
  {
    title: 'Babuji Cottage',
    desc: "Master's residence for Heritage repair & reclamation",
  },
  {
    title: 'Old Dormitory Block',
    desc: 'Heritage building',
  },
  {
    title: 'Old Dining Block',
    desc: 'Dormitory, Kitchen, Dining',
  },
  {
    title: 'Toilet Block',
    desc: 'Sanitation upgrades',
  },
];

const donationCard = [
  {
    title: 'Babuji Vanam',
    amount: '10,000',
    description: 'Support the development of Babuji Vanam',
    gridCol: 'hfn-col-12 hfn-col-md-6 hfn-col-lg-4 hfn-p-3',
  },
  {
    title: 'Babuji Vanam',
    amount: '10,000',
    description: 'Support the development of Babuji Vanam',
    gridCol: 'hfn-col-12 hfn-col-md-6 hfn-col-lg-4 hfn-p-3',
  },
  {
    title: 'Babuji Vanam',
    amount: '10,000',
    description: 'Support the development of Babuji Vanam',
    gridCol: 'hfn-col-12 hfn-col-md-6 hfn-col-lg-4 hfn-p-3',
  },
  {
    title: 'Babuji Vanam',
    amount: '10,000',
    description: 'Support the development of Babuji Vanam',
    gridCol: 'hfn-col-12 hfn-col-md-6 hfn-col-lg-4 hfn-p-3',
  },
  {
    title: 'Babuji Vanam',
    amount: '10,000',
    description: 'Support the development of Babuji Vanam',
    gridCol: 'hfn-col-12 hfn-col-md-6 hfn-col-lg-4 hfn-p-3',
  },
];

export const TemplateFive: React.FC<TemplateFiveProps> = ({
  headerMenuItems = [],
  logo,
  locales = [],
  selectedLocale,
  developmentItems = [],
  galleryItems = [],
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

      <div className="relative h-[320px] w-full">
        <img
          src={BannerImage}
          alt="Shahjahanpur Renovation"
          className="w-full h-full object-cover object-[78%] sm:object-[30%] lg:object-center"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />

        {/* DESKTOP TEXT — left aligned */}
        <div className="absolute inset-0 hidden items-center lg:flex">
          <div className="max-w-3xl px-10">
            <h1 className="font-playfair text-4xl font-semibold leading-tight text-white">
              Shahjahanpur Renovation
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-white">
              Shahjahanpur—The Sacred Birthplace of Babuji, Rooted in Spiritual
              Legacy Support the Ashram&apos;s Growth and Preservation
            </p>
          </div>
        </div>

        {/* MOBILE TEXT — centered */}
        <div className="absolute bottom-6 left-1/2 top-[11rem] w-[350px] -translate-x-1/2 text-center lg:hidden">
          <h1 className="font-playfair text-xl font-semibold text-white">
            Shahjahanpur Renovation
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-white">
            Shahjahanpur — The Sacred Birthplace of Babuji, Rooted in Spiritual
            Legacy Support the Ashram&apos;s Growth and Preservation
          </p>
        </div>
      </div>

      <div className="hfn-container-xl hfn-my-10">
        <div className="hfn-container-grid">
          <div className="hfn-row">
            {features.map((item, index) => {
              return (
                <div className="hfn-grid-col-12 hfn-grid-col-lg-4 hfn-grid-col-md-6">
                  <div
                    key={index}
                    className="rounded-2xl bg-[#F6F8FC] p-6 shadow-sm min-h-[220px]"
                  >
                    {/* Icon */}
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <HFNIcon name={item.icon} />
                    </div>

                    {/* Title */}
                    <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>

                    {/* Description */}
                    <p className="font-publicsan text-sm text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="hfn-container-xl hfn-my-10">
        <div className="hfn-container-flex">
          <div className="hfn-row">
            {donationCard.map((item, index) => {
              return (
                <div key={index} className={`${item.gridCol}`}>
                  <div className="bg-card text-card-foreground shadow rounded-xl border-2 hfn-p-4 shadow border-gray-50 h-[160px] md:h-[180px]">
                    <div className="p-0">
                      <div className="flex flex-col items-start">
                        <div className="flex h-14 flex-row items-center gap-3">
                          <h3 className="break-words flex text-sm font-semibold leading-5 text-black md:text-[20px]">
                            <img src={DonationIcon} />
                            <span className="hfn-p-2">{item?.title}</span>
                          </h3>
                        </div>
                        <p className="mt-1 font-bold text-primary">
                          ₹ {item?.amount}
                        </p>
                        <p className="mt-2 font-sans text-[9px] text-[#19212C] md:text-[14px]">
                          {item?.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="hfn-col-12 hfn-col-md-6 hfn-col-lg-4 hfn-p-3">
              <HFNButton
                variant="solid"
                label="Donate Now"
                className="w-full"
                iconName="arrow-right-circle"
                iconPosition="right"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="hfn-container-xl hfn-my-10">
        <div className="flex justify-center">
          <div className="mx-6 rounded-[12px] border border-[#D1D1D1] shadow-none md:mx-0">
            <div className="p-6 md:px-10 md:py-10">
              {/* Title */}
              <h1 className="text-center font-playfair text-2xl font-semibold md:text-4xl">
                Shri Ram Chandra Mission Shahjahanpur, UP
              </h1>

              {/* Layout Wrapper — switches direction based on screen size */}
              <div className="mt-0 flex flex-col md:mt-10 md:flex-row md:items-start md:gap-10">
                {/* Text Content */}
                <div className="mt-6 text-base leading-relaxed md:mt-0 md:text-lg">
                  <p className="mb-4 text-center">
                    Babuji Maharaj was divinely guided by some of the greatest
                    spiritual personalities in the annals of time from Shri
                    Krishna, Radha Ji, Chaitanya Mahaprabhu Ji, Hari Das Ji,
                    Ramakrishna Paramahamsa, Swami Vivekananda Ji, Bhagwan
                    Buddha, Kabir Saheb, among others. The Guru Parampara of
                    Sahaj Marg begins with our Adi Guru, Lalaji Maharaj, and
                    continues through Babuji Maharaj, Chariji Maharaj, and now
                    Daaji, the current living Master who lovingly carries this
                    tradition forward.
                  </p>
                  <p className="mb-4 text-center">
                    Yogashram in Shahjahanpur was born from the love and vision
                    of Babuji Maharaj—a space where seekers could gather, grow,
                    and transform. Today, as we mark this Golden Jubilee,
                    we&apos;re not just celebrating a milestone—we&apos;re
                    honoring a legacy. The yogashram has welcomed seekers for
                    five decades now and will celebrate its Golden Jubilee in
                    2026 (23 Jan – 21 Feb)
                  </p>
                  <p className="mb-4 text-center">
                    In honour of this golden jubilee, extensive upgrades and
                    renovations are underway to prepare the ashram to graciously
                    host attendees for the celebrations from 13 February to
                    March 3rd 2026.
                  </p>

                  <p className="text-center">
                    Click below to explore the updated site layout and view the
                    planned developments in detail.
                  </p>

                  <div className="flex items-center justify-center hfn-mt-3">
                    <HFNButton
                      variant="outline"
                      label="View Site Layout"
                      iconName="arrow-up-right"
                      iconPosition="right"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F5F8FF]">
        <div className="hfn-container-xl hfn-my-10">
          <div className="hfn-container-grid">
            <h3 className="hfn-h3 hfn-pt-6 text-center">
              Existing Facilities Overview
            </h3>
            <div className="hfn-row hfn-py-10">
              {facilities.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="hfn-grid-col-12 hfn-grid-col-md-4 hfn-p-4 bg-[#fff] text-card-foreground rounded-2xl border bg-white shadow-sm border-gray-50 hover:shadow-md"
                  >
                    <div className="items-left mb-3 flex flex-col gap-3 md:flex-row md:items-center">
                      <div className="h-10 w-10 rounded-xl border border-solid border-[#B7B9BB] bg-white p-2 shadow-sm">
                        <img
                          alt="babuji-vanam-icon"
                          loading="lazy"
                          width="24"
                          height="24"
                          decoding="async"
                          data-nimg="1"
                          src={DonationIcon}
                        />
                      </div>
                      <h3 className="text-sm font-semibold md:text-lg">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[12px] leading-relaxed text-gray-600 md:text-sm">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="hfn-container-xl hfn-my-8 sm:hfn-my-10 md:hfn-my-12 hfn-px-4 sm:hfn-px-6 lg:hfn-px-8">
        <h3 className="hfn-h3 hfn-pb-6 sm:hfn-pb-6 md:hfn-pb-8 text-center text-xl sm:text-2xl md:text-3xl">
          Development & Restoration Plan
        </h3>
        {/* Development & Restoration Plan Section */}
        {developmentItems &&
          Array.isArray(developmentItems) &&
          developmentItems.length > 0 && (
            <HFNCarousel
              slides={developmentItems}
              cardsPerView={{ desktop: 4, tablet: 3, mobile: 1 }}
              wrapperClass="h-auto min-h-[180px] hfn-mb-3"
              variant="impactCard"
              loop={false}
            />
          )}
      </div>

      <div className="hfn-container-xl hfn-my-8 sm:hfn-my-12 md:hfn-my-16 hfn-px-4 sm:hfn-px-6 lg:hfn-px-8">
        <h3 className="hfn-h3 hfn-pb-4 sm:hfn-pb-6 md:hfn-pb-8 text-center">
          Gallery
        </h3>
        {/* Gallery Section */}
        {galleryItems &&
          Array.isArray(galleryItems) &&
          galleryItems.length > 0 && (
            <HFNCarousel
              slides={galleryItems}
              cardsPerView={{ desktop: 3, tablet: 2, mobile: 1 }}
              wrapperClass="h-[420px] hfn-mb-3"
              variant="impactCard"
              loop={false}
            />
          )}
      </div>

      {/* Footer */}
      {footerData && <Footer data={footerData} containerSize="xl" />}
    </div>
  );
};

TemplateFive.displayName = 'TemplateFive';

export default TemplateFive;
