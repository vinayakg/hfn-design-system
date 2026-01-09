import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { TemplateOne } from '@/components/inspirations/template-one';
import { HFNButton } from '@/components/core/button';
import type {
  CommunityTestimonialSlide,
  BannerHeroSlide,
} from '@/components/core/carousel';
import type { PressReleaseItem } from '@/components/blocks/press-release';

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
      imageHeight: 'w-[200px]',
      buttons: [
        {
          label: 'Know More',
          variant: 'outline',
          color: 'auto',
          size: 'lg',
        },
        {
          label: 'Donate Now',
          variant: 'solid',
          color: 'primary',
          iconName: 'arrow-right',
          size: 'lg',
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
      imageHeight: 'w-[200px]',
      buttons: [
        {
          label: 'Know More',
          variant: 'outline',
          color: 'auto',
          size: 'lg',
        },
        {
          label: 'Donate Now',
          variant: 'solid',
          color: 'primary',
          iconName: 'arrow-right',
          size: 'lg',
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
      imageHeight: 'w-[200px]',
      buttons: [
        {
          label: 'Know More',
          variant: 'outline',
          color: 'auto',
          size: 'lg',
        },
        {
          label: 'Donate Now',
          variant: 'solid',
          color: 'primary',
          iconName: 'arrow-right',
          size: 'lg',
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
      avatar: '../../src/assets/images/Male.png',
    },
    {
      id: 2,
      name: 'Harshal Shewale',
      location: 'Bangalore',
      avatar: '../../src/assets/images/Male.png',
    },
    {
      id: 3,
      name: 'Vaishali More',
      location: 'Delhi',
      avatar: '../../src/assets/images/Male.png',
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
      imageHeight: '200px',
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
        iconName: 'donation' as const,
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
        'https://primary-assets.staging.heartfulness.org/donation-assets/Donation_Kanha_building_4_2_9692ee2cf1.png',
      imageHeight: '200px',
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
        iconName: 'donation' as const,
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
      imageHeight: '200px',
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
        iconName: 'donation' as const,
        iconPosition: 'right' as const,
      },
    },
  ];

  const defaultCommunityTestimonialSlides: CommunityTestimonialSlide[] = [
    {
      id: 'yatra',
      quote:
        'Supporting Heartfulness has been one of the most rewarding experiences. Knowing my contributions help educate children and restore our planet fills me with joy.',
      authorName: 'Yatra',
      authorImage:
        'https://contributions.staging.heartfulness.org/images/user.png',
      authorImageAlt: 'Yatra',
    },
    {
      id: 'dhilipan',
      quote:
        "I've seen the positive effects of meditation on my students and my own family. This campaign is a fantastic opportunity to extend these benefits to more people. Your donation will help provide access to meditation resources and workshops, making a real difference in many lives.",
      authorName: 'Dhilipan Gruz',
      authorImage:
        'https://contributions.staging.heartfulness.org/images/user.png',
      authorImageAlt: 'Dhilipan Gruz',
    },
    {
      id: 'manikandan',
      quote:
        "Meditation has been a source of creativity and inspiration in my life. By donating to this campaign, you're helping others discover this powerful tool for unlocking their own potential. It's a beautiful way to support the growth and expression of individuals everywhere",
      authorName: 'Manikandan',
      authorImage:
        'https://contributions.staging.heartfulness.org/images/user.png',
      authorImageAlt: 'Manikandan',
    },
    {
      id: 'jayabalan',
      quote:
        "Donating to this campaign was one of the best decisions I've made. This helps individuals find inner peace but also fosters a sense of community. I've seen firsthand how meditation can transform lives, and it's incredible to support a cause that makes such a positive impact.",
      authorName: 'Jayabalan',
      authorImage:
        'https://contributions.staging.heartfulness.org/images/user.png',
      authorImageAlt: 'Jayabalan',
    },
  ];

  const defaultStatistics = {
    heading:
      'Join 2L+ donors in shaping a heartful world—your support makes a lasting impact! Your kindness can change lives.',
    items: [
      {
        id: 'transparency',
        count: '100%',
        title: 'Transparency',
        description:
          'There is no hidden cost. Information gets shared after the public audit.',
      },
      {
        id: 'donors',
        count: '2L+',
        title: 'Donors',
        description:
          'Join hands with kinder souls like you and make a real difference.',
      },
      {
        id: 'initiatives',
        count: '20+',
        title: 'Running Initiatives',
        description:
          'Initiatives and programs include education, environment, and humanitarian causes.',
      },
      {
        id: 'hearts',
        count: '20M+',
        title: 'Hearts Touched',
        description:
          'With over 20 million practitioners worldwide, we are a growing community making an impact.',
      },
    ],
  };

  const defaultPressReleaseItems: PressReleaseItem[] = [
    {
      id: '1',
      logo: {
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/TOI_22cf9f7cdd.png',
        alt: 'The Times of India',
      },
      headline:
        'Judges get lessons on mediation to resolve all disputes amicably',
      readMoreUrl:
        'https://timesofindia.indiatimes.com/city/hyderabad/judges-get-lessons-on-mediation-to-resolve-all-disputes-amicably/articleshow/99947785.cms',
      readMoreNewTab: true,
    },
    {
      id: '2',
      logo: {
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/TT_6dcbeaff86.png',
        alt: 'Telangana Today',
      },
      headline:
        'Hyderabad: International Sports Centre inaugurated at Kanha Shanti Vanam',
      readMoreUrl:
        'https://telanganatoday.com/hyderabad-international-sports-centre-inaugurated-at-kanha-shanti-vanam',
      readMoreNewTab: true,
    },
    {
      id: '3',
      logo: {
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/ANI_3e9b5672ee.png',
        alt: 'ANI',
      },
      headline:
        "Govt's vision is to become world's most respected, recognised drugs regulator\": Union Health Minister",
      readMoreUrl:
        'https://www.aninews.in/news/national/general-news/govts-vision-is-to-become-worlds-most-respected-recognised-drugs-regulator-union-health-minister20230227203505/',
      readMoreNewTab: true,
    },
    {
      id: '4',
      logo: {
        src: 'https://primary-assets.staging.heartfulness.org/donation-assets/ANI_3e9b5672ee.png',
        alt: 'ANI',
      },
      headline:
        "2-day Chintan Shivir on drugs' quality regulation, enforcement to begin in Hyderabad tomorrow",
      readMoreUrl:
        'https://www.aninews.in/news/national/general-news/2-day-chintan-shivir-on-drugs-quality-regulation-enforcement-to-begin-in-hyderabad-tomorrow20230225232137/',
      readMoreNewTab: true,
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
            text: 'Daaji',
            url: 'https://www.daaji.org/',
            newTab: true,
          },
          {
            text: 'Kanha',
            url: 'https://heartfulness.org/kanha/',
            newTab: true,
          },
          {
            text: 'Trainer',
            url: 'https://heartspots.heartfulness.org/',
            newTab: true,
          },
          {
            text: 'Daily Thought',
            url: 'https://heartfulness.org/in-en/subscribe-to-one-beautiful-thought/',
            newTab: true,
          },
          {
            text: 'Donate',
            url: 'https://contributions.heartfulness.org/',
            newTab: true,
          },
          {
            text: 'My Donation History',
            url: 'https://contributions.staging.heartfulness.org/in-en/donation-history',
            newTab: true,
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
            url: 'https://contributions.staging.heartfulness.org/images/facebook.svg',
            alternativeText: 'Facebook',
          },
          text: 'Facebook',
          url: 'https://www.facebook.com/practiceheartfulness/',
          newTab: true,
        },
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
    recentContributors: defaultRecentContributors,
    recentContributorsTitle: 'Recent Contributors',
    campaignCards: defaultCampaignCards,
    campaignSectionTitle:
      'Your Smallest Contribution Can Make the Biggest Change',
    campaignSectionDescription:
      "Drop by drop fills the ocean. You might feel that your contribution means nothing in the grand scheme of things. But even your smallest contribution can transform someone's life.",
    communityTestimonial: {
      title: 'Join a Community of Changemakers',
      slides: defaultCommunityTestimonialSlides,
    },
    statistics: defaultStatistics,
    pressReleaseItems: defaultPressReleaseItems,
    pressReleaseTitle: 'Press Release',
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
      <TemplateOne {...templateOneProps} />
    </div>
  );
}

export default TemplateOnePage;
