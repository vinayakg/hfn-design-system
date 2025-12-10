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
  { code: 'en', label: 'English', link: '/en', newTab: false },
  { code: 'fr', label: 'Français', link: '/fr', newTab: false },
  { code: 'de', label: 'Deutsch', link: '/dt', newTab: false },
];

export const Demo: Story = {
  args: {
    logo: {
      imageSrc: '.../../src/assets/images/hfn-logo.svg',
      alt: 'Demo Logo',
      width: 140,
      height: 40,
    },
    menuItems,
    locales,
    selectedLocale: 'en',
    onLocaleChange: (code) => alert(`Locale changed to: ${code}`),
    onSignIn: () => alert('Sign In clicked'),
    onSignOut: () => alert('Sign Out clicked'),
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
    },
  },
};
