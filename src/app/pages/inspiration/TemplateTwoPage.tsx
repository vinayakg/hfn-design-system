import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TemplateTwo } from '@/components/inspirations/template-two';
import { HFNButton } from '@/components/core/button';
import type { TemplateTwoProps } from '@/components/inspirations/template-two';

function TemplateTwoPage() {
  const navigate = useNavigate();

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
      ],
    },
    {
      id: 4,
      text: 'Donate',
      url: '#',
    },
  ];

  const defaultHeroSection = {
    mobileImage:
      'https://primary-assets.heartfulness.org/strapi-assets/mobile_banner_books_453d83c963_68b44e9942.png',
    desktopImage:
      'https://primary-assets.heartfulness.org/strapi-assets/books_banner_6c6f99c4ec_1e45df654e.png',
    title: 'Heartfulness Books',
    description:
      'Discover a curated collection of books by Daaji, offering deep insights into Heartfulness practices, meditation, spirituality, and living a harmonious life. Begin your inner journey with wisdom that transforms from within.',
    buttonLabel: 'Know More',
    buttonUrl: '#',
  };

  const defaultAuthorInfo = {
    name: 'Kamlesh D. Patel',
    title: '(Global Guide of Heartfulness)',
    image:
      'https://primary-assets.heartfulness.org/strapi-assets/books_daaji_e79321fe77_e97ee5bd21.png',
    imageAlt: 'Kamlesh D. Patel',
    bio: (
      <>
        <p>
          <strong>Kamlesh D Patel</strong>, known as Daaji to his followers, is
          the global guide of the Heartfulness movement and president of the
          Shri Ram Chandra Mission. He was awarded the{' '}
          <strong>Padma Bhushan</strong>, the third highest civilian award of
          the Republic of India for Distinguished Service of high order in the
          field of spirituality on the day in 2023 by the India Government.
          Daaji was named the Commonwealth's Global Ambassador for Peace
          building and Faith in March 2024.
        </p>
        <p>
          Daaji is the fourth in a century-old lineage of spiritual masters. He
          weaves his personal experience with a deep respect for global
          spiritual traditions and scientific inquiry. A former pharmacist in
          New York, he now guides spiritual seekers worldwide, dedicating his
          time to exploring consciousness with a practical, scientific approach.
        </p>
      </>
    ),
  };

  const defaultBooks: TemplateTwoProps['booksSection'] = {
    title: 'Popular Books of Daaji',
    books: [
      {
        id: 1,
        title: 'The Heartfulness Way, Book 2',
        author: 'Daaji (Kamlesh D. Patel)',
        description:
          "Contemplating Life's Great Questions on the Nature of Reality. On the Purpose of Life, Happiness, and Balance.",
        image:
          'https://primary-assets.heartfulness.org/strapi-assets/The_Heartfulness_Way_2_cover_front_4_d3f4fda213_55138ad1b1.png',
        imageAlt: 'The Heartfulness Way, Book 2',
        badge: {
          text: 'Best Seller',
          bgColor: '#F3E7EA',
          textColor: '#8A001E',
        },
        ratings: [
          { platform: 'amazon', rating: 4.5, count: 140 },
          { platform: 'goodreads', rating: 4.5, count: 13 },
        ],
        actions: [
          {
            label: 'Preview',
            variant: 'outline',
            color: 'auto',
            iconName: 'book-open',
          },
          {
            label: 'Order Now',
            url: 'https://amzn.in/d/a0tKNmy',
            variant: 'solid',
            color: 'primary',
            iconName: 'external-link',
            iconPosition: 'right',
          },
        ],
        knowMoreUrl: '/books/the-heartfulness-way-book',
        knowMoreLabel: 'Know More',
      },
      {
        id: 2,
        title: 'Holy Tirthankars',
        author: 'Daaji (Kamlesh D. Patel), B Rathinasabapathy',
        description:
          'A beautifully illustrated coffee-table book by Daaji that blends ancient Jain teachings with Heartfulness meditation.',
        image:
          'https://primary-assets.heartfulness.org/strapi-assets/Tirthankars_64069f4518_c7cf17cd52.png',
        imageAlt: 'Holy Tirthankars',
        badge: {
          text: 'Available Now',
          bgColor: '#F3E7EA',
          textColor: '#8A001E',
        },
        ratings: [
          { platform: 'amazon', rating: 0, count: 0 },
          { platform: 'goodreads', rating: 0, count: 0 },
        ],
        actions: [
          {
            label: 'Preview',
            variant: 'outline',
            color: 'auto',
            iconName: 'book-open',
          },
          {
            label: 'Pre-Order Now',
            url: 'https://www.amazon.in/dp/014347510X',
            variant: 'solid',
            color: 'primary',
            iconName: 'external-link',
            iconPosition: 'right',
          },
        ],
        knowMoreUrl: '/books/holy-tirthankar',
        knowMoreLabel: 'Know More',
      },
      {
        id: 3,
        title: 'The Power of Paradox',
        author: 'Daaji (Kamlesh D. Patel)',
        description:
          'Embracing Contradictions: Decoding paradoxes for spiritual growth and personal development.',
        image:
          'https://primary-assets.heartfulness.org/strapi-assets/POP_Wrapper_0bedbc1bf3.png',
        imageAlt: 'The Power of Paradox',
        badge: {
          text: 'Best Seller',
          bgColor: '#F3E7EA',
          textColor: '#8A001E',
        },
        ratings: [
          { platform: 'amazon', rating: 4.5, count: 114 },
          { platform: 'goodreads', rating: 4.5, count: 12 },
        ],
        actions: [
          {
            label: 'Preview',
            variant: 'outline',
            color: 'auto',
            iconName: 'book-open',
          },
          {
            label: 'Buy now',
            url: 'https://www.amazon.in/Power-Paradox-Kamlesh-D-Patel/dp/0143459309',
            variant: 'solid',
            color: 'primary',
            iconName: 'external-link',
            iconPosition: 'right',
          },
        ],
        knowMoreUrl: '/books/the-power-of-paradox',
        knowMoreLabel: 'Know More',
      },
      {
        id: 4,
        title: 'Spiritual Anatomy',
        author: 'Daaji (Kamlesh D. Patel)',
        description:
          "Learn Meditation techniques that bring you closer to the heart's center",
        image:
          'https://primary-assets.heartfulness.org/strapi-assets/Spiritual_Anatomy_Revised_1_56860668a1_6bf90e496d.png',
        imageAlt: 'Spiritual Anatomy',
        badge: {
          text: 'Best Seller',
          bgColor: '#F3E7EA',
          textColor: '#8A001E',
        },
        hasAudio: true,
        audioUrl:
          'https://www.audible.in/pd/Spiritual-Anatomy-Audiobook/B0D23ZTDKH',
        ratings: [
          { platform: 'amazon', rating: 4.5, count: 487 },
          { platform: 'goodreads', rating: 4.5, count: 248 },
        ],
        actions: [
          {
            label: 'Preview',
            variant: 'outline',
            color: 'auto',
            iconName: 'book-open',
          },
          {
            label: 'Buy now',
            url: 'https://www.amazon.in/Spiritual-Anatomy-Meditation-Chakras-Journey/dp/9356997799',
            variant: 'solid',
            color: 'primary',
            iconName: 'external-link',
            iconPosition: 'right',
          },
        ],
        knowMoreUrl: 'https://heartfulness.org/spiritual-anatomy',
        knowMoreLabel: 'Know More',
      },
      {
        id: 5,
        title: 'Wisdom Bridge',
        author: 'Daaji (Kamlesh D. Patel)',
        description:
          'Daaji in The Wisdom Bridge offers nine principles to guide you, the reader, to live a life that inspires your children and your loved ones',
        image:
          'https://primary-assets.heartfulness.org/strapi-assets/TWB_HB_Cover_Spread_b4d8219f61.png',
        imageAlt: 'Wisdom Bridge',
        badge: {
          text: 'Available Now',
          bgColor: '#F3E7EA',
          textColor: '#8A001E',
        },
        hasAudio: true,
        audioUrl:
          'https://www.audible.in/pd/The-Wisdom-Bridge-Audiobook/B0C353R12Q',
        ratings: [
          { platform: 'amazon', rating: 4.5, count: 1039 },
          { platform: 'goodreads', rating: 4.5, count: 134 },
        ],
        actions: [
          {
            label: 'Preview',
            variant: 'outline',
            color: 'auto',
            iconName: 'book-open',
          },
          {
            label: 'Buy now',
            url: 'https://www.amazon.in/dp/0143459066/ref=cm_sw_r_apa_i_DGSCD85V039N9P13CM3B_0',
            variant: 'solid',
            color: 'primary',
            iconName: 'external-link',
            iconPosition: 'right',
          },
        ],
        knowMoreUrl: 'https://heartfulness.org/global/the-wisdom-bridge',
        knowMoreLabel: 'Know More',
      },
      {
        id: 6,
        title: 'Designing Destiny',
        author: 'Daaji (Kamlesh D. Patel)',
        description:
          'With this book, daaji guide us to use the Heartfulness practices to refine our lifestyle and design our destiny, including in the afterlife.',
        image:
          'https://primary-assets.heartfulness.org/strapi-assets/DD_US_version_ddf05b199e.jpg',
        imageAlt: 'Designing Destiny',
        badge: {
          text: 'Best Seller',
          bgColor: '#F3E7EA',
          textColor: '#8A001E',
        },
        hasAudio: true,
        audioUrl:
          'https://www.audible.in/pd/Designing-Destiny-Audiobook/1401959318',
        ratings: [
          { platform: 'amazon', rating: 4.5, count: 450 },
          { platform: 'goodreads', rating: 4.5, count: 487 },
        ],
        actions: [
          {
            label: 'Preview',
            variant: 'outline',
            color: 'auto',
            iconName: 'book-open',
          },
          {
            label: 'Buy now',
            url: 'https://www.amazon.in/Designing-Destiny-Kamlesh-Patel-Daaji/dp/9393986223',
            variant: 'solid',
            color: 'primary',
            iconName: 'external-link',
            iconPosition: 'right',
          },
        ],
        knowMoreUrl: 'https://www.daaji.org/designing-destiny',
        knowMoreLabel: 'Know More',
      },
      {
        id: 7,
        title: 'The Heartfulness Way',
        author: 'Daaji, Joshua Pollock',
        description:
          'The Heartfulness Way will allow you to centre yourself and find true meaning and contentment.',
        image:
          'https://primary-assets.heartfulness.org/strapi-assets/Daaji_JP_THW_080218_lowres_7029ee058d_ceb3bc8537.png',
        imageAlt: 'The Heartfulness Way',
        badge: {
          text: 'Best Seller',
          bgColor: '#F3E7EA',
          textColor: '#8A001E',
        },
        hasAudio: true,
        audioUrl:
          'https://www.audible.in/pd/The-Heartfulness-Way-Audiobook/B07QMW1M26',
        ratings: [
          { platform: 'amazon', rating: 4.5, count: 883 },
          { platform: 'goodreads', rating: 4.5, count: 1399 },
        ],
        actions: [
          {
            label: 'Preview',
            variant: 'outline',
            color: 'auto',
            iconName: 'book-open',
          },
          {
            label: 'Buy now',
            url: 'https://www.amazon.in/Heartfulness-Way-Heart-Based-Meditations-Transformation/dp/9393986304',
            variant: 'solid',
            color: 'primary',
            iconName: 'external-link',
            iconPosition: 'right',
          },
        ],
        knowMoreUrl: 'https://heartfulness.org/global/the-heartfulness-way',
        knowMoreLabel: 'Know More',
      },
    ],
  };

  const defaultFooterData = {
    playStoreUrl:
      'https://play.google.com/store/apps/details?id=org.heartfulness',
    appStoreUrl: 'https://apps.apple.com/app/heartfulness/id123456789',
    copyRightText: '© 2025 Heartfulness - All rights reserved',
    termsLink: '/terms',
    privacyLink: '/privacy',
    footerLogo: {
      url: 'https://cdn-prod.heartfulness.org/ancillary-assets/hfn_logo_7af84d30df_d3e3e7409e.png',
      width: 150,
      height: 46.5,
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
      {
        title: 'Useful Links',
        menuItem: [
          {
            text: 'Daaji',
            url: 'https://heartfulness.org/daaji',
            newTab: true,
          },
          {
            text: 'Kanha',
            url: 'https://heartfulness.org/kanha',
            newTab: true,
          },
          {
            text: 'Trainers',
            url: 'https://heartfulness.org/trainers',
            newTab: true,
          },
          {
            text: 'Daily Thought',
            url: 'https://heartfulness.org/daily-thought',
            newTab: true,
          },
          {
            text: 'Donate',
            url: '/donate',
            newTab: false,
          },
        ],
      },
    ],
    socialMenu: {
      title: 'Social',
      menuItem: [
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
            alternativeText: 'Facebook',
          },
          text: 'Facebook',
          url: 'https://www.facebook.com/heartfulness',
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
            url: 'https://cdn-prod.heartfulness.org/ancillary-assets/insta_a8d69c0ea8_fb0663d424.png',
            alternativeText: 'Instagram',
          },
          text: 'Instagram',
          url: 'https://www.instagram.com/heartfulness',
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
      ],
    },
  };

  const templateTwoProps: TemplateTwoProps = {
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
    heroSection: defaultHeroSection,
    aboutAuthor: {
      title: 'About the Author',
      author: defaultAuthorInfo,
    },
    booksSection: defaultBooks,
    footerData: defaultFooterData,
  };

  return (
    <div className="relative">
      {/* Back Button */}
      <div className="fixed z-[9999] top-17 right-6">
        <HFNButton
          onClick={() => navigate('/inspiration')}
          variant="solid"
          color="primary"
          size="sm"
          iconName="arrow-left"
          iconPosition="left"
          label="Back"
          className="hfn-gap-2 hfn-pl-2 hfn-pr-2 hfn-py-2"
        />
      </div>
      <TemplateTwo {...templateTwoProps} />
    </div>
  );
}

export default TemplateTwoPage;
