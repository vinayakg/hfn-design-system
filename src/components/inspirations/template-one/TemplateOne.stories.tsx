import type { Meta, StoryObj } from '@storybook/react';
import { TemplateOne } from './index';
import type {
  CommunityTestimonialSlide,
  BannerHeroSlide,
} from '@/components/core/carousel';
import type { PressReleaseItem } from '@/components/blocks/press-release';

const meta: Meta<typeof TemplateOne> = {
  title: 'Inspirations/Template One',
  component: TemplateOne,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof TemplateOne>;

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

const defaultCommunityTestimonialSlides: CommunityTestimonialSlide[] = [
  {
    id: 'yatra',
    quote:
      'Supporting Heartfulness has been one of the most rewarding experiences. Knowing my contributions help educate children and restore our planet fills me with joy.',
    authorName: 'Yatra',
    authorImage:
      'https://primary-assets.staging.heartfulness.org/donation-assets/user1_5fb21020de.png',
    authorImageAlt: 'Yatra',
  },
  {
    id: 'dhilipan',
    quote:
      "I've seen the positive effects of meditation on my students and my own family. This campaign is a fantastic opportunity to extend these benefits to more people. Your donation will help provide access to meditation resources and workshops, making a real difference in many lives.",
    authorName: 'Dhilipan Gruz',
    authorImage:
      'https://primary-assets.staging.heartfulness.org/donation-assets/user1_5fb21020de.png',
    authorImageAlt: 'Dhilipan Gruz',
  },
  {
    id: 'manikandan',
    quote:
      "Meditation has been a source of creativity and inspiration in my life. By donating to this campaign, you're helping others discover this powerful tool for unlocking their own potential. It's a beautiful way to support the growth and expression of individuals everywhere",
    authorName: 'Manikandan',
    authorImage:
      'https://primary-assets.staging.heartfulness.org/donation-assets/user1_5fb21020de.png',
    authorImageAlt: 'Manikandan',
  },
  {
    id: 'jayabalan',
    quote:
      "Donating to this campaign was one of the best decisions I've made. This helps individuals find inner peace but also fosters a sense of community. I've seen firsthand how meditation can transform lives, and it's incredible to support a cause that makes such a positive impact.",
    authorName: 'Jayabalan',
    authorImage:
      'https://primary-assets.staging.heartfulness.org/donation-assets/user1_5fb21020de.png',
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
  copyRightText: '© 2023 Heartfulness - All rights reserved',
  termsLink: '/terms',
  privacyLink: '/privacy',
  footerLogo: {
    url: 'https://primary-assets.staging.heartfulness.org/donation-assets/hfn_logo_white.svg',
    width: 150,
    height: 46.5,
    alternativeText: 'Heartfulness Logo',
  },
  playStoreLogo: {
    url: '/images/google-play-badge.png',
    width: 120,
    height: 40,
    alternativeText: 'Get it on Google Play',
  },
  appStoreLogo: {
    url: '/images/app-store-badge.png',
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
          url: '/images/facebook-icon.svg',
          alternativeText: 'Facebook',
        },
        text: 'Facebook',
        url: 'https://www.facebook.com/heartfulness',
        newTab: true,
      },
      {
        icon: {
          url: '/images/whatsapp-icon.svg',
          alternativeText: 'WhatsApp',
        },
        text: 'WhatsApp',
        url: 'https://wa.me/1234567890',
        newTab: true,
      },
      {
        icon: {
          url: '/images/twitter-icon.svg',
          alternativeText: 'Twitter',
        },
        text: 'Twitter',
        url: 'https://twitter.com/heartfulness',
        newTab: true,
      },
      {
        icon: {
          url: '/images/linkedin-icon.svg',
          alternativeText: 'LinkedIn',
        },
        text: 'LinkedIn',
        url: 'https://www.linkedin.com/company/heartfulness',
        newTab: true,
      },
      {
        icon: {
          url: '/images/instagram-icon.svg',
          alternativeText: 'Instagram',
        },
        text: 'Instagram',
        url: 'https://www.instagram.com/heartfulness',
        newTab: true,
      },
    ],
  },
};

export const Demo: Story = {
  args: {
    headerMenuItems: defaultHeaderMenuItems,
    logo: {
      url: 'https://primary-assets.staging.heartfulness.org/donation-assets/hfn_logo_black_1bdc2496d9.svg',
      alt: 'Logo',
      width: 150,
      height: 46.5,
    },
    locales: [
      {
        code: 'IND',
        label: 'IND',
        icon: '/images/india.png',
        link: '#',
      },
    ],
    selectedLocale: 'IND',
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
  },
};
