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

const defaultHeaderMenuItems = [
  {
    id: 1,
    text: 'About',
    url: '#',
    subItems: [
      {
        id: 11,
        text: 'Who we are',
        url: 'https://heartfulness.org/in-en/about-heartfulness',
        newTab: true,
      },
      {
        id: 12,
        text: 'Connect with us',
        url: 'https://heartfulness.org/in-en/connect-with-us',
        newTab: true,
      },
    ],
  },
  {
    id: 2,
    text: 'Explore',
    url: '#',
    subItems: [
      {
        id: 21,
        text: 'Individual Practice',
        url: 'https://heartfulness.org/in-en/heartfulness-practices',
        newTab: true,
      },
      {
        id: 22,
        text: 'Personal Trainer',
        url: 'https://heartfulness.org/in-en/meditate-online',
        newTab: true,
      },
      {
        id: 23,
        text: 'Group Sessions',
        url: 'https://heartspots.heartfulness.org/',
        newTab: true,
      },
      {
        id: 24,
        text: 'Heartfulness Initiatives',
        url: 'https://heartfulness.org/in-en/heartfulness-initiatives',
        newTab: true,
      },
    ],
  },
  {
    id: 3,
    text: 'Insights',
    url: '#',
    subItems: [
      {
        id: 31,
        text: 'Heartfulness Research',
        url: 'https://www.heartfulnessinstitute.org/research/',
        newTab: true,
      },
      {
        id: 32,
        text: 'Heartfulness Magazine',
        url: 'https://heartfulness.org/magazine',
        newTab: true,
      },
      {
        id: 33,
        text: 'Bhandara Messages',
        url: 'https://heartfulness.org/in-en/bhandara-messages',
        newTab: true,
      },
    ],
  },
  {
    id: 4,
    text: 'Events',
    url: 'https://heartfulness.org/in-en/events',
    newTab: true,
  },
  {
    id: 5,
    text: 'My Donation History',
    url: 'https://contributions.staging.heartfulness.org/in-en/donation-history',
  },
];

const defaultBannerSlides: BannerHeroSlide[] = [
  {
    id: 1,
    title: 'Tiny Drops Make a Mighty Ocean',
    subtitle: '',
    description:
      'Like drops in an ocean, your daily kindness builds a sea of hope and change with Heartfulness.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/tiny_drop_might_ocean_feaatured_banner_948a853e3a.png',
    buttons: [
      {
        label: 'Know More',
        variant: 'outline',
        color: 'auto',
      },
      {
        label: 'Donate Now',
        variant: 'solid',
        color: 'primary',
        iconName: 'arrow-right',
      },
    ],
    statistics: [
      { label: 'Meditation Places', value: '6K+' },
      { label: 'Retreat Centers', value: '280+' },
      { label: 'Trees restored', value: '10K+' },
    ],
  },
  {
    id: 2,
    title: 'Shahjahanpur Renovation',
    subtitle: '',
    description:
      'Support the renovation of Yogashram for its Golden Jubilee in 2026.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/Rectangle_34624761_b459810874.png',
    buttons: [
      {
        label: 'Know More',
        variant: 'outline',
        color: 'auto',
      },
      {
        label: 'Donate Now',
        variant: 'solid',
        color: 'primary',
        iconName: 'arrow-right',
      },
    ],
    statistics: [
      { label: 'Meditation Places', value: '6K+' },
      { label: 'Retreat Centers', value: '280+' },
      { label: 'Presence in Countries', value: '160+' },
    ],
  },
  {
    id: 3,
    title: 'Bhandara for All',
    subtitle: '',
    description:
      'Support Bhandara at Kanha, a gathering of thousands for peace, unity, and spiritual upliftment.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/20240213_ADV_7276_4_994ec1cbc4.png',
    buttons: [
      {
        label: 'Know More',
        variant: 'outline',
        color: 'auto',
      },
      {
        label: 'Donate Now',
        variant: 'solid',
        color: 'primary',
        iconName: 'arrow-right',
      },
    ],
    statistics: [
      { label: 'Meditation Hall Capacity', value: '1L +' },
      { label: 'Meals Served Per Day', value: '30K+' },
      { label: 'Volunteer Participation', value: '3K+' },
    ],
  },
];

const defaultRecentContributors = [
  {
    id: 1,
    name: 'Aisha Khan',
    location: 'Bhopal',
    avatar: '/images/Male.png',
  },
  {
    id: 2,
    name: 'Harshal Shewale',
    location: 'Bangalore',
    avatar: '/images/Male.png',
  },
  {
    id: 3,
    name: 'Vaishali More',
    location: 'Delhi',
    avatar: '/images/Male.png',
  },
];

const defaultCampaignCards = [
  {
    id: 1,
    title: 'Tiny Drops Make a Mighty Ocean',
    subtitle: 'How Fifty Rupees a Day Can Change Hundreds of Lives.',
    description:
      'Like drops in an ocean, your daily kindness builds a sea of hope and change with Heartfulness.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/tiny_drop_might_ocean_thumbnail_17083de233.png',
    readMoreUrl: '/in-en/tiny-drop-mighty-ocean',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_1_650c2d1efa.png',
        width: 42,
        height: 43,
      },
      title: 'Presence in Countries',
      value: '160+',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
  {
    id: 2,
    title: 'Shahjahanpur Renovation',
    subtitle:
      "Shahjahanpur—The Sacred Birthplace of Babuji, Rooted in Spiritual Legacy Support the Ashram's Growth and Preservation",
    description:
      'Support the renovation of Yogashram for its Golden Jubilee in 2026.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/Mask_group_20fc82f7c2.png',
    readMoreUrl: '/in-en/general-donation-shahjahanpur',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_528a031808.png',
        width: 42,
        height: 43,
      },
      title: 'Founded',
      value: '1976',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
  {
    id: 3,
    title: 'Bhandara for All',
    subtitle: 'Your Support Brings Thousands Hearts Together',
    description:
      'Support Bhandara at Kanha, a gathering of thousands for peace, unity, and spiritual upliftment.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/20240213_ADV_7276_2_5a3ae7c44a.png',
    readMoreUrl: '/in-en/donations-for-bhandara',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_528a031808.png',
        width: 42,
        height: 43,
      },
      title: 'Annual Bhandara',
      value: '4',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
  {
    id: 4,
    title: 'Every Drop Counts',
    subtitle: 'Smallest Contribution Can Make a Big Difference.',
    description:
      'A little contribution goes far in transforming lives with Heartfulness initiatives.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/Donation_Kanha_building_4_2_9692ee2cf1.png',
    readMoreUrl: '/in-en/donation-for-smsf-india-every-drop-counts',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_3_fdf732abce.png',
        width: 42,
        height: 43,
      },
      title: 'Practitioners Worldwide',
      value: '20M+',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
  {
    id: 5,
    title: 'Kanha Educare Activity Center (KEAC)',
    subtitle: 'Let your love reach every child at KEAC',
    description:
      'Let your love reach every child at KEAC, building a safe and brighter future for them.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/Mac_Book_Air_5_d45b3ee80f.png',
    readMoreUrl: '/in-en/kanha-educare-activity-center',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_528a031808.png',
        width: 42,
        height: 43,
      },
      title: 'Volunteer Engagement',
      value: '100+',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
  {
    id: 6,
    title: 'Heartfulness - One Humanity. One Heart.',
    subtitle: 'Fostering inner peace and harmony',
    description:
      'Heartfulness meditation fosters inner peace and harmony through global initiatives in modern life.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/Heartfulness_One_Humanity_One_Heart_e1b6c9b19e.png',
    readMoreUrl: '/in-en/heartfulness-one-humanity-one-heart',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_528a031808.png',
        width: 42,
        height: 43,
      },
      title: 'Initiatives',
      value: '12',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
  {
    id: 7,
    title: 'Heartfulness Green',
    subtitle: 'Preserving biodiversity and balancing nature',
    description:
      'Kanha Shanti Vanam exemplifies the dedication in preserving biodiversity and balancing nature.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/20220604_ADV_6876_1_6095f225d5.png',
    readMoreUrl: '/in-en/heartfulness-green',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_528a031808.png',
        width: 42,
        height: 43,
      },
      title: 'Trees Planted',
      value: '2M+',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
  {
    id: 8,
    title: 'Adopt A Tree Initiative',
    subtitle: 'Using science and technology to save native endemic trees',
    description:
      'An environmental initiative using science and technology to save the native endemic trees.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/Adopt_A_Tree_Initiative_1ce4f4cb6a.png',
    readMoreUrl: '/in-en/adopt-a-tree-initiative',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_528a031808.png',
        width: 42,
        height: 43,
      },
      title: 'Restoration of trees',
      value: '400K+',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
  {
    id: 9,
    title: 'Heartfulness Yoga Academy',
    subtitle: 'Transforming lives through inclusive yoga',
    description:
      'Transforming lives through inclusive yoga, fostering physical well-being and inner peace.',
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/506316644_2048x2048_transformed_1_28191b13c9.png',
    readMoreUrl: '/in-en/heartfulness-yoga-academy',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_528a031808.png',
        width: 42,
        height: 43,
      },
      title: 'People trained in Yoga',
      value: '1K+',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
  {
    id: 10,
    title: 'Kanha Shanti Vanam Gaushala',
    subtitle: "Kanha's land is rare and divine",
    description:
      "Kanha's land is rare and divine; cow service is its sacred sign.",
    image:
      'https://primary-assets.staging.heartfulness.org/donation-assets/G_Feature_Banner_0eebf391bc.png',
    readMoreUrl: '/in-en/kanha-shanti-vanam-gaushala',
    readMoreLabel: 'Know More',
    statData: {
      icon: {
        url: 'https://primary-assets.staging.heartfulness.org/donation-assets/icon_528a031808.png',
        width: 42,
        height: 43,
      },
      title: 'Sacred Cows Protected',
      value: '500+',
    },
    buttonProps: {
      label: 'DONATE NOW',
      variant: 'solid' as const,
      color: 'primary' as const,
      iconName: 'arrow-right',
      iconPosition: 'right' as const,
    },
  },
];

export const TemplateOne: React.FC<TemplateOneProps> = ({
  headerMenuItems = defaultHeaderMenuItems,
  logo = {
    url: 'https://primary-assets.staging.heartfulness.org/donation-assets/hfn_logo_black_1bdc2496d9.svg',
    alt: 'Logo',
    width: 150,
    height: 46.5,
  },
  locales = [
    {
      code: 'IND',
      label: 'IND',
      icon: '/images/india.png',
      link: '#',
    },
  ],
  selectedLocale = 'IND',
  heroTitle = 'Empower the World',
  heroSubtitle = 'with the Generosity of Your Heart',
  heroDescription = 'Discover the ultimate joy of giving back to the community and society with Heartfulness.',
  bannerSlides = defaultBannerSlides,
  recentContributors = defaultRecentContributors,
  campaignCards = defaultCampaignCards,
  campaignSectionTitle = 'Your Smallest Contribution Can Make the Biggest Change',
  campaignSectionDescription = "Drop by drop fills the ocean. You might feel that your contribution means nothing in the grand scheme of things. But even your smallest contribution can transform someone's life.",
  communityTestimonial,
  statistics,
  pressReleaseItems,
  footerData,
  onSignIn,
  className,
}) => {
  return (
    <div className={`min-h-screen bg-white ${className || ''}`}>
      {/* Header */}
      <Header
        logo={logo}
        menuItems={headerMenuItems}
        locales={locales}
        selectedLocale={selectedLocale}
        onSignIn={onSignIn}
      />

      {/* Hero Section */}
      <div
        className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8"
        data-testid="banner-carousel"
      >
        <div className="mb-6 px-2 pt-6 text-center sm:mb-8 sm:px-4 sm:pt-8 md:px-0 md:pt-12 md:mb-12">
          <div className="content">
            <div className="prose max-w-none">
              <h1 className="font-playfair text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#2E4049] mb-3 sm:mb-4 md:mb-6 px-2 sm:px-0">
                {heroTitle}{' '}
                <span className="font-normal italic">{heroSubtitle}</span>
              </h1>
              <p className="font-poppins text-sm sm:text-base md:text-lg text-[#2E4049] max-w-2xl mx-auto px-2 sm:px-0">
                {heroDescription}
              </p>
            </div>
          </div>
        </div>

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

      {/* Recent Contributors Section */}
      <div className="w-full bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8 pt-6 pb-6 sm:pt-8 sm:pb-8">
          <div className="flex flex-col items-start gap-6 sm:gap-8 md:flex-row md:items-center md:gap-12 lg:gap-16">
            <h2 className="font-playfair text-2xl sm:text-[28px] md:text-[32px] lg:text-[40px] font-bold leading-tight tracking-tight text-[#2E4049]">
              <span className="block">Recent</span>
              <span className="block">Contributors</span>
            </h2>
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

      {/* Campaign Cards Section */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
          <div className="mb-8 sm:mb-10 md:mb-12 text-center">
            <h2 className="font-playfair text-xl sm:text-2xl md:text-2xl font-normal leading-normal text-black mb-3 sm:mb-4 text-center tracking-[-0.72px] px-2 sm:px-0">
              {campaignSectionTitle}
            </h2>
            <p className="font-poppins text-xs sm:text-sm font-normal leading-[20px] sm:leading-[22px] text-secondary max-w-4xl mx-auto text-center px-2 sm:px-0">
              {campaignSectionDescription}
            </p>
          </div>
        </div>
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

      {/* Join a Community of Changemakers Section */}
      {communityTestimonial && communityTestimonial.slides && (
        <div className="w-full bg-white py-8 sm:py-10 md:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-6 lg:px-8">
            <h2 className="mb-6 sm:mb-8 text-center font-playfair text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-[#2E4049] px-2 sm:px-0">
              {communityTestimonial.title || 'Join a Community of Changemakers'}
            </h2>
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
          </div>
        </div>
      )}

      {/* Statistics Section */}
      {statistics && statistics.items && statistics.items.length > 0 && (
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
      {pressReleaseItems && pressReleaseItems.length > 0 && (
        <PressRelease
          title="Press Release"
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
