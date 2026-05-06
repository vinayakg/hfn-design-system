import type { Meta, StoryObj } from '@storybook/react';
import { SidebarModule } from './index';
import SidebarTemplate from './Sidebar.docs.mdx';

const meta: Meta<typeof SidebarModule> = {
  title: 'Components/Sidebar',
  component: SidebarModule,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: SidebarTemplate,
    },
  },
};

export default meta;

const menu = [
  {
    id: 1,
    text: 'Playground',
    url: '/page-one',
    icon: 'package',
  },
  {
    id: 2,
    text: 'Models',
    url: '/page-one',
    icon: 'user',
    subItems: [
      { id: 21, text: 'Genesis', url: '', icon: 'user' },
      { id: 22, text: 'Explorer', url: '', icon: 'users' },
    ],
  },
  {
    id: 3,
    text: 'Documentation',
    url: '/page-one',
    icon: 'file-text',
  },
  {
    id: 4,
    text: 'Settings',
    url: '/page-one',
    icon: 'settings',
    newTab: true,
  },
];

export const Demo: StoryObj<typeof SidebarModule> = {
  render: (args) => {
    return <SidebarModule {...args} topOffset={80} />;
  },
  args: {
    defaultOpen: true,
    menuItems: menu,
  },
};
