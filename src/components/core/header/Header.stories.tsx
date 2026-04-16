// Header.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Header, HeaderProps } from './index';
import HeaderTemplate from './Header.stories.mdx';

const meta: Meta<typeof Header> = {
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: HeaderTemplate,
    },
  },
};

export default meta;

type Story = StoryObj<typeof Header>;

const menuItems: HeaderProps['menuItems'] = [
  {
    id: 1,
    text: 'Home',
    url: '/',
  },
  {
    id: 2,
    text: 'About',
    url: '/about',
    subItems: [
      { id: 21, text: 'Our Team', url: '/about/team' },
      { id: 22, text: 'Our Vision', url: '/about/vision' },
    ],
  },
  {
    id: 3,
    text: 'Services',
    url: '/services',
    subItems: [
      { id: 31, text: 'Consulting', url: '/services/consulting' },
      { id: 32, text: 'Development', url: '/services/dev' },
      { id: 33, text: 'Design', url: '/services/design' },
    ],
  },
  {
    id: 4,
    text: 'Contact',
    url: '/contact',
    newTab: true,
  },
];

const locales: HeaderProps['locales'] = [
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
];

export const Demo: Story = {
  args: {
    logo: {
      imageSrc:
        'https://primary-assets.staging.heartfulness.org/donation-assets/hfn_logo_black_1bdc2496d9.svg',
      alt: 'Demo Logo',
      width: 140,
      height: 40,
    },
    enableNotification: true,
    enableSearch: true,
    isAdmin: false,
    headerText: 'COMMUNICATION MANAGEMENT',
    menuItems,
    locales,
    selectedLocale: {
      value: 'en',
      label: 'En',
    },
    containerSize: 'xl',
    onLocaleChange: () => {},
    onSignIn: () => {},
    onSignOut: () => {},
    showMobileToggleMenu: true,
    onMenuToggle: (_res) => {
      // console.log(res)
    },
    myAccountButtonProps: {
      label: 'User Profile',
      variant: 'outline',
    },
    actionButtonCallback: () => {},
    user: null,
  },
};

export const LoggedIn: Story = {
  args: {
    ...Demo.args,
    user: {
      name: 'Jane Doe',
      email: 'jane@example.com',
      photo_url: '.../../src/assets/images/user.jpg',
      display_avatar: true,
    },
  },
};
