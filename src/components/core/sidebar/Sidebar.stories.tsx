import type { Meta, StoryObj } from '@storybook/react';
import { SidebarModule } from './index';
import { HFNHeader } from '@/index';

const meta: Meta<typeof SidebarModule> = {
  title: 'Components/Sidebar',
  component: SidebarModule,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;

const menu = [
  {
    id: 1,
    text: 'Playground',
    url: '#',
    icon: 'package',
  },
  {
    id: 2,
    text: 'Models',
    url: '',
    icon: 'user',
    subItems: [
      { id: 21, text: 'Genesis', url: '', icon: 'user' },
      { id: 22, text: 'Explorer', url: '', icon: 'users' },
    ],
  },
  {
    id: 3,
    text: 'Documentation',
    url: '',
    icon: 'file-text',
  },
  {
    id: 4,
    text: 'Settings',
    url: '',
    icon: 'settings',
  },
];

export const Demo: StoryObj<typeof SidebarModule> = {
  render: (args) => {
    return (
      <div className="flex flex-col min-h-screen">
        {/* Main Layout */}
        <HFNHeader
          actionButtonCallback={() => {}}
          containerSize="xl"
          enableNotification
          enableSearch
          headerText="COMMUNICATION MANAGEMENT"
          locales={[
            {
              label: 'English',
              value: 'en',
            },
            {
              label: 'Français',
              value: 'fr',
            },
            {
              label: 'Deutsch',
              value: 'de',
            },
          ]}
          logo={{
            alt: 'Demo Logo',
            height: 40,
            imageSrc:
              'https://primary-assets.staging.heartfulness.org/donation-assets/hfn_logo_black_1bdc2496d9.svg',
            width: 140,
          }}
          menuItems={[
            {
              id: 1,
              text: 'Home',
              url: '/',
            },
            {
              id: 4,
              newTab: true,
              text: 'Contact',
              url: '/contact',
            },
          ]}
          myAccountButtonProps={{
            label: 'User Profile',
            variant: 'outline',
          }}
          onLocaleChange={() => {}}
          onMenuToggle={() => {}}
          onSignIn={() => {}}
          onSignOut={() => {}}
          selectedLocale={{
            label: 'En',
            value: 'en',
          }}
          showMobileToggleMenu
          user={null}
        />
        <div className="flex flex-1 flex-col sm:flex-row gap-4">
          {/* Sidebar */}
          <div>
            <SidebarModule {...args} menuItems={menu} topOffset={80} />
          </div>

          {/* Content */}
          <div className="flex-1 p-8">
            <h1 className="text-xl font-semibold mb-4">Page Content</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            {/* Add height to force scroll */}
            <div className="h-[100px]" />
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-900 text-white p-10">
          <h2 className="text-lg font-semibold mb-4">Footer</h2>
          <p>Footer content goes here</p>
        </div>
      </div>
    );
  },
  args: {
    defaultOpen: true,
  },
};
