import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { TemplateFive } from '@/components/inspirations/template-five';
import { HFNButton } from '@/components/core/button';
import type { BannerHeroSlide, CardSlide } from '@/components/core/carousel';
import GalleryImage from '../../../../src/assets/images/image.jpg';
import { HFNIcon } from '@/components/core/icon';

function TemplateOnePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preview = searchParams.get('preview') || null;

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
  ];

  const developmentItems: Array<CardSlide> = [
    {
      id: 1,
      title: 'Kitchen and Dining',
      description: 'Upgradation of Old Kitchen and Dining facilities',
      imageBlock: (
        <div className="hfn-ml-3 hfn-mt-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-xl text-white">
            <HFNIcon name="battery-charging" color="white" />
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: 'Babuji Vanam',
      description: 'Landscape improvements in Babuji Vanam',
      imageBlock: (
        <div className="hfn-ml-3 hfn-mt-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-xl text-white">
            <HFNIcon name="battery-charging" color="white" />
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: 'Smart Utility Upgrades',
      description: 'Electrical, Plumbing, and Solar Integration Enhancements',
      imageBlock: (
        <div className="hfn-ml-3 hfn-mt-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-xl text-white">
            <HFNIcon name="battery-charging" color="white" />
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: 'Enhancement and Conservation',
      description:
        'Strengthening and conserving structures built under Pujya Shri Babuji Maharaj.',
      imageBlock: (
        <div className="hfn-ml-3 hfn-mt-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-xl text-white">
            <HFNIcon name="battery-charging" color="white" />
          </div>
        </div>
      ),
    },
    {
      id: 5,
      title: 'Dormitories',
      description: 'New G+1 A/C Dormitories for visiting abhyasis',
      imageBlock: (
        <div className="hfn-ml-3 hfn-mt-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2E8A] text-xl text-white">
            <HFNIcon name="battery-charging" color="white" />
          </div>
        </div>
      ),
    },
  ];

  const galleryItems: Array<CardSlide> = [
    {
      id: 1,
      description: 'Babuji overlooking the construction',
      image: GalleryImage,
      imageHeightClass: 'h-[400px]',
    },
    {
      id: 2,
      description: 'Babuji overlooking the construction',
      image: GalleryImage,
      imageHeightClass: 'h-[400px]',
    },
    {
      id: 3,
      description: 'Babuji overlooking the construction',
      image: GalleryImage,
      imageHeightClass: 'h-[400px]',
    },
    {
      id: 4,
      description: 'Babuji overlooking the construction',
      image: GalleryImage,
      imageHeightClass: 'h-[400px]',
    },
    {
      id: 5,
      description: 'Babuji overlooking the construction',
      image: GalleryImage,
      imageHeightClass: 'h-[400px]',
    },
  ];

  const defaultFooterData = {
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=org.heartfulness',
    appStoreUrl: 'https://apps.apple.com/app/heartfulness/id123456789',
    copyRightText: `© ${new Date().getFullYear()} Heartfulness - All rights reserved`,
    termsLink: '/terms',
    privacyLink: '/privacy',
    footerLogo: {
      url: 'https://primary-assets.staging.heartfulness.org/donation-assets/hfn_logo_b3f020fef3.svg',
      width: 180,
      height: 50,
      alternativeText: 'Heartfulness Logo',
    },
    playStoreLogo: {
      url: 'https://cdn-prod.heartfulness.org/ancillary-assets/google_play_d9ec1d55bf_079ac7cdb9.png',
      width: 120,
      height: 40,
      alternativeText: 'Get it on Google Play',
    },
    appStoreLogo: {
      url: 'https://cdn-prod.heartfulness.org/ancillary-assets/ios_store_09d3653734_9a599af539.png',
      width: 120,
      height: 40,
      alternativeText: 'Download on the App Store',
    },
    footerMenus: [
      {
        title: 'Useful Links',
        menuItem: [
          {
            text: 'About',
            url: 'https://heartfulness.org/in-en/about-heartfulness',
            newTab: true,
          },
          {
            text: 'Events',
            url: 'https://heartfulness.org/in-en/events',
            newTab: true,
          },
          {
            text: 'Donate',
            url: '/donate',
            newTab: false,
          },
        ],
      },
      {
        title: 'Insights',
        menuItem: [
          {
            text: 'Heartfulness Research',
            url: 'https://www.heartfulnessinstitute.org/research/',
            newTab: true,
          },
          {
            text: 'Heartfulness Magazine',
            url: 'https://heartfulness.org/magazine',
            newTab: true,
          },
        ],
      },
    ],
    socialMenu: {
      title: 'Follow Us',
      menuItem: [
        {
          icon: {
            url: 'https://cdn-prod.heartfulness.org/ancillary-assets/what_774cf212af_e32840064a.png',
            alternativeText: 'WhatsApp',
          },
          text: 'WhatsApp',
          url: 'https://wa.me/1234567890',
          newTab: true,
        },
        {
          icon: {
            url: 'https://cdn-prod.heartfulness.org/ancillary-assets/twit_a7a892ec60_213fd878e3.png',
            alternativeText: 'Twitter',
          },
          text: 'Twitter',
          url: 'https://twitter.com/heartfulness',
          newTab: true,
        },
        {
          icon: {
            url: 'https://cdn-prod.heartfulness.org/ancillary-assets/link_0f7ed19716_eab63a6a49.png',
            alternativeText: 'LinkedIn',
          },
          text: 'LinkedIn',
          url: 'https://www.linkedin.com/company/heartfulness',
          newTab: true,
        },
        {
          icon: {
            url: 'https://cdn-prod.heartfulness.org/ancillary-assets/insta_a8d69c0ea8_fb0663d424.png',
            alternativeText: 'Instagram',
          },
          text: 'Instagram',
          url: 'https://www.instagram.com/heartfulness',
          newTab: true,
        },
      ],
    },
  };

  const templateOneProps = {
    headerMenuItems: defaultHeaderMenuItems,
    logo: {
      imageSrc:
        'https://primary-assets.staging.heartfulness.org/donation-assets/hfn_logo_black_1bdc2496d9.svg',
      alt: 'Logo',
      width: 150,
      height: 46.5,
    },
    locales: [
      {
        value: 'IND',
        label: 'IND',
        icon: 'flag-in' as const,
        link: '#',
      },
    ],
    selectedLocale: {
      value: 'IND',
      label: 'IND',
      icon: 'flag-in' as const,
      link: '#',
    },
    heroTitle: 'Empower the World',
    heroSubtitle: 'with the Generosity of Your Heart',
    heroDescription:
      'Discover the ultimate joy of giving back to the community and society with Heartfulness.',
    bannerSlides: defaultBannerSlides,
    campaignCards: defaultCampaignCards,
    campaignSectionTitle:
      'Your Smallest Contribution Can Make the Biggest Change',
    campaignSectionDescription:
      "Drop by drop fills the ocean. You might feel that your contribution means nothing in the grand scheme of things. But even your smallest contribution can transform someone's life.",
    developmentItems: developmentItems,
    galleryItems: galleryItems,
    footerData: defaultFooterData,
  };

  return (
    <div className="relative">
      {/* Back Button */}
      {!preview && (
        <div className="fixed z-[9999] top-30 right-6">
          <HFNButton
            onClick={() => navigate('/inspiration')}
            variant="solid"
            color="primary"
            size="md"
            iconName="arrow-left"
            iconPosition="left"
            label="Back"
          />
        </div>
      )}
      <TemplateFive {...templateOneProps} />
    </div>
  );
}

export default TemplateOnePage;
