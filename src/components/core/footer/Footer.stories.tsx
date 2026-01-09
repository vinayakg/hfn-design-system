// src/components/core/footer/Footer.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Footer, FooterProps } from './index';
import FooterTemplate from './Footer.docs.mdx';

const sampleData: FooterProps['data'] = {
  playStoreUrl:
    'https://play.google.com/store/apps/details?id=com.heartfulness',
  appStoreUrl: 'https://apps.apple.com/app/id123456789',
  copyRightText: `© ${new Date().getFullYear()} Heartfulness. All rights reserved.`,
  termsLink: '/terms',
  privacyLink: '/privacy',
  footerLogo: {
    url: 'https://primary-cms.s3.ap-south-1.amazonaws.com/strapi-assets/Group_402_ef338efaff.png',
    width: 180,
    height: 50,
    alternativeText: 'Heartfulness Logo',
  },
  playStoreLogo: {
    url: 'https://cdn-prod.heartfulness.org/ancillary-assets/google_play_d9ec1d55bf_079ac7cdb9.png',
    width: 120,
    height: 40,
    alternativeText: 'Playstore Logo',
  },
  appStoreLogo: {
    url: 'https://cdn-prod.heartfulness.org/ancillary-assets/ios_store_09d3653734_9a599af539.png',
    width: 120,
    height: 40,
    alternativeText: 'AppStore Logo',
  },
  footerGridClass: {
    leftSideGrid: 'col-span-full md:col-span-3 mb-8 md:mb-0',
    rightSideGrid:
      'col-span-full md:col-span-9 flex flex-wrap gap-3 sm:gap-6 sm:justify-center',
  },
  footerMenus: [
    {
      title: 'About Us',
      menuItem: [
        { text: 'Who We Are', url: '/about', newTab: null },
        { text: 'Our Mission', url: '/mission', newTab: null },
        { text: 'Careers', url: '/careers', newTab: null },
      ],
    },
    {
      title: 'Resources',
      menuItem: [
        { text: 'Blog', url: '/blog', newTab: null },
        { text: 'Events', url: '/events', newTab: null },
        { text: 'FAQ', url: '/faq', newTab: null },
      ],
    },
    {
      title: 'Support',
      menuItem: [
        { text: 'Contact Us', url: '/contact', newTab: null },
        { text: 'Help Center', url: '/help', newTab: null },
      ],
    },
    {
      title: 'Legal',
      menuItem: [
        { text: 'Privacy Policy', url: '/privacy', newTab: null },
        { text: 'Terms of Service', url: '/terms', newTab: null },
      ],
    },
  ],
  socialMenu: {
    title: 'Follow Us',
    menuPosition: 'left',
    menuItem: [
      {
        text: 'Twitter',
        url: 'https://twitter.com/example',
        newTab: true,
        icon: {
          url: 'https://cdn-prod.heartfulness.org/ancillary-assets/twit_a7a892ec60_213fd878e3.png',
          alternativeText: 'Twitter icon',
        },
      },
      {
        text: 'LinkedIn',
        url: 'https://linkedin.com/company/example',
        newTab: true,
        icon: {
          url: 'https://cdn-prod.heartfulness.org/ancillary-assets/link_0f7ed19716_eab63a6a49.png',
          alternativeText: 'LinkedIn icon',
        },
      },
      {
        text: 'Instagram',
        url: 'https://instagram.com/example',
        newTab: true,
        icon: {
          url: 'https://cdn-prod.heartfulness.org/ancillary-assets/insta_a8d69c0ea8_fb0663d424.png',
          alternativeText: 'Instagram icon',
        },
      },
    ],
  },
};

const meta: Meta<typeof Footer> = {
  title: 'Components/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: FooterTemplate,
    },
  },
  argTypes: {
    // <--- Add containerSize here

    containerSize: {
      control: {
        type: 'inline-radio',
      },
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Adjusts the max width of the footer container',
      table: {
        type: { summary: 'sm | md | lg | xl' },
        defaultValue: { summary: 'xl' },
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Footer>;

export const Demo: Story = {
  args: {
    data: sampleData,
    containerSize: 'xl', // <--- Default containerSize
  },
};
