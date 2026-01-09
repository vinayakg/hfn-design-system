import React from 'react';
import { TemplateFour } from '@/components/inspirations/template-four';
import type { SplitShowcaseSlide } from '@/components/core/carousel';
import { HFNIcon } from '@/components/core/icon';
import { HFNButton } from '@/components/core/button';
import { useNavigate, useSearchParams } from 'react-router-dom';

function TemplateFourPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preview = searchParams.get('preview') || null;
  const defaultHeaderMenuItems = [
    {
      id: 1,
      text: 'Home',
      url: '/',
    },
    {
      id: 2,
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
      id: 3,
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
      id: 4,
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
      id: 5,
      text: 'Events',
      url: 'https://heartfulness.org/in-en/events',
      newTab: true,
    },
  ];

  const splitShowcaseSlides: SplitShowcaseSlide[] = [
    {
      id: 'basant-2026',
      title: 'Basant Bhandara Celebration 2026',
      batches: [
        {
          id: 'batch1',
          label: 'Batch 1',
          dateRange: '22-24 January 2026',
        },
        {
          id: 'batch2',
          label: 'Batch 2',
          dateRange: '01-03 February 2026',
        },
        {
          id: 'batch3',
          label: 'Batch 3',
          dateRange: '20-22 February 2026',
        },
        {
          id: 'batch4',
          label: 'Batch 4',
          dateRange: '24-26 February 2026',
        },
        {
          id: 'batch5',
          label: 'Batch 5',
          dateRange: '28 February - 02 March 2026',
        },
      ],
      venue: {
        name: 'Kanha Shanti Vanam',
        region: 'Telangana',
        mapUrl: 'https://maps.google.com',
      },
      images: [
        {
          src: 'https://heartfulness.org/in-en/celebrations/Bhandara2.png',
          alt: 'Crowd gathering at Basant Bhandara celebration',
          priority: true,
        },
      ],
      cta: {
        primary: {
          label: 'Register Now',
          url: '/register?event=basant-2026',
        },
        secondary: {
          label: 'Know More',
          url: '/events/basant-2026',
        },
      },
    },
    {
      id: 'shahjahanpur-2026',
      title: 'Extended Basant celebrations at Shahjahanpur Ashram',
      batches: [
        {
          id: 'batch1',
          label: 'Batch 1',
          dateRange: '12-14 February 2026',
        },
        {
          id: 'batch2',
          label: 'Batch 2',
          dateRange: '16-18 February 2026',
        },
        {
          id: 'batch3',
          label: 'Batch 3',
          dateRange: '20-22 February 2026',
        },
        {
          id: 'batch4',
          label: 'Batch 4',
          dateRange: '24-26 February 2026',
        },
        {
          id: 'batch5',
          label: 'Batch 5',
          dateRange: '28 February - 02 March 2026',
        },
      ],
      venue: {
        name: 'Shahjahanpur',
        region: 'Uttar Pradesh',
        mapUrl: 'https://maps.google.com',
      },
      images: [
        {
          src: 'https://heartfulness.org/in-en/celebrations/Bhandara1.png',
          alt: 'Beautiful ashram architecture with dome',
          priority: true,
        },
      ],
      cta: {
        primary: {
          label: 'Register Now',
          url: '/register?event=shahjahanpur-2026',
        },
        secondary: {
          label: 'Know More',
          url: '/events/shahjahanpur-2026',
        },
      },
    },
  ];

  const batchOneDate = [
    '22 January 2026 (Thursday)',
    '23 January 2026 (Friday)',
    '24 January 2026 (Saturday)',
  ];
  const batchTwoDate = [
    '01 February 2026 (Sunday)',
    '02 February 2026 (Monday)',
    '03 February 2026 (Tuesday)',
  ];

  const batchTitleClass = `my-0 flex flex-row justify-center font-publicsan font-semibold text-[#039] lg:items-center lg:justify-start`;
  const eventDetailCard = [
    {
      id: 1,
      title: (
        <div className="hfn-m-3">
          <h3 className="text-[22px] md:text-[26px] font-semibold hfn-pb-3">
            Basant Bhandara Celebration 2026
          </h3>
          <p className="text-muted-foreground color-[#454950]">
            At Kanha Shanti Vanam, Telangana
          </p>
        </div>
      ),
      image: 'https://heartfulness.org/in-en/celebrations/venue1.png',
      imageWrapperClass: 'hfn-m-6',
      buttonGroup: [
        {
          label: 'Know More',
          variant: 'outline' as const,
          iconName: 'arrow-right-circle' as const,
          iconPosition: 'right' as const,
          className: 'w-full hfn-m-1',
        },
        {
          label: 'Get Direction',
          variant: 'outline' as const,
          iconName: 'map-pin' as const,
          iconPosition: 'left' as const,
          className: 'w-full hfn-m-1',
        },
      ],
      statData: [
        {
          title: 'Meditation hall capacity',
          value: '100K',
        },
        {
          title: 'No of events',
          value: '250+',
        },
        {
          title: 'No of participants',
          value: '100K',
        },
      ],
      eventSchedule: [
        {
          title: (
            <div className={batchTitleClass}>
              <HFNIcon name="calendar" />
              <span className="hfn-pl-1">Batch 1</span>
            </div>
          ),
          description: (
            <ul>
              {batchOneDate?.map((d) => {
                return <li className="hfn-pb-3">{d}</li>;
              })}
            </ul>
          ),
        },
        {
          title: (
            <div className={batchTitleClass}>
              <HFNIcon name="calendar" />
              <span className="hfn-pl-1">Batch 2</span>
            </div>
          ),
          description: (
            <ul>
              {batchTwoDate?.map((d) => {
                return <li className="hfn-pb-3">{d}</li>;
              })}
            </ul>
          ),
        },
      ],
      dormInfo: (
        <div className="flex hfn-p-2">
          <HFNIcon name="info" />
          <span className="hfn-pl-1">
            Each batch accommodates up to 15,000 Abhyasis
          </span>
        </div>
      ),
      joinUsButton: {
        label: 'Join Us',
        iconName: 'arrow-up-right' as const,
        iconPosition: 'right' as const,
        variant: 'solid' as const,
        className: 'w-full hfn-m-2',
      },
    },
    {
      id: 2,
      title: (
        <div className="hfn-m-3">
          <h3 className="text-[22px] md:text-[26px] font-semibold hfn-pb-3">
            50 Years of Shahjahanpur Ashram
          </h3>
          <p className="text-muted-foreground color-[#454950]">
            Extended Basant celebrations at Shahjahanpur, Uttar Pradesh
          </p>
        </div>
      ),
      image: 'https://heartfulness.org/in-en/celebrations/venue2.png',
      imageWrapperClass: 'hfn-m-6',
      buttonGroup: [
        {
          label: 'Know More',
          variant: 'outline' as const,
          iconName: 'arrow-right-circle' as const,
          iconPosition: 'right' as const,
          className: 'w-full hfn-m-1',
        },
        {
          label: 'Get Direction',
          variant: 'outline' as const,
          iconName: 'map-pin' as const,
          iconPosition: 'left' as const,
          className: 'w-full hfn-m-1',
        },
      ],
      statData: [
        {
          title: 'Meditation hall capacity',
          value: '4000',
        },
        {
          title: 'Bunk beds',
          value: '3500',
        },
        {
          title: 'No of volunteers',
          value: '500',
        },
      ],
      eventSchedule: [
        {
          title: (
            <div className="flex justify-between">
              <div className={batchTitleClass}>
                <HFNIcon name="calendar" />
                <span className="hfn-pl-1">Batch 1</span>
              </div>
              <div>12–14 February 2026</div>
            </div>
          ),
        },
        {
          title: (
            <div className="flex justify-between">
              <div className={batchTitleClass}>
                <HFNIcon name="calendar" />
                <span className="hfn-pl-1">Batch 2</span>
              </div>
              <div>16–18 February 2026</div>
            </div>
          ),
        },
        {
          title: (
            <div className="flex justify-between">
              <div className={batchTitleClass}>
                <HFNIcon name="calendar" />
                <span className="hfn-pl-1">Batch 3</span>
              </div>
              <div>20–22 February 2026</div>
            </div>
          ),
        },
        {
          title: (
            <div className="flex justify-between">
              <div className={batchTitleClass}>
                <HFNIcon name="calendar" />
                <span className="hfn-pl-1">Batch 4</span>
              </div>
              <div>24–26 February 2026</div>
            </div>
          ),
        },
        {
          title: (
            <div className="flex justify-between">
              <div className={batchTitleClass}>
                <HFNIcon name="calendar" />
                <span className="hfn-pl-1">Batch 5</span>
              </div>
              <div>28 February – 02 March 2026</div>
            </div>
          ),
        },
      ],
      dormInfo: (
        <div className="flex hfn-p-2">
          <HFNIcon name="info" />
          <span className="hfn-pl-1">
            Each batch accommodates up to 3,500 Abhyasis
          </span>
        </div>
      ),
      joinUsButton: {
        label: 'Join Us',
        iconName: 'arrow-up-right' as const,
        iconPosition: 'right' as const,
        variant: 'solid' as const,
        className: 'w-full hfn-m-2',
      },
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

  const TemplateFourProps = {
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
    heroTitle: 'Join the',
    heroSubtitle: (
      <span>
        153rd Birthday <br /> Celebration of Lalaji Maharaj
      </span>
    ),
    heroDescription:
      'Celebrate Basant with meditation, satsangh, and a spirit of joyful togetherness.',
    bannerSlides: splitShowcaseSlides,
    eventDataCards: eventDetailCard,
    footerData: defaultFooterData,
    footerContainerSize: 'xl' as const,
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
      <TemplateFour {...TemplateFourProps} />
    </div>
  );
}

export default TemplateFourPage;
