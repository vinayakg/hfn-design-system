import type { Meta, StoryObj } from '@storybook/react';
import { TemplateOne } from './index';
import { CommunityTestimonialSlide } from '@/components/core/carousel';
import { PressReleaseItem } from '@/components/blocks/press-release';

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
    communityTestimonial: {
      title: 'Join a Community of Changemakers',
      slides: defaultCommunityTestimonialSlides,
    },
    statistics: defaultStatistics,
    pressReleaseItems: defaultPressReleaseItems,
    footerData: defaultFooterData,
  },
};
