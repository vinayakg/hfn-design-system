import type { Meta, StoryObj } from '@storybook/react';
import { HFNSidebar, SidebarItem } from './index';

const menu: SidebarItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    icon: 'activity',
  },
  {
    id: 'profile',
    label: 'Profile',
    href: '/settings/profile',
    icon: 'align-justify',
  },
  {
    id: 'security',
    label: 'Security',
    href: '/settings/security',
    icon: 'codepen',
  },
];

const meta: Meta<typeof HFNSidebar> = {
  title: 'Components/HFNSidebar',
  component: HFNSidebar,
  args: {
    menu,
    activePath: '/dashboard',
    collapsible: 'offcanvas',
  },
};

export default meta;
type Story = StoryObj<typeof HFNSidebar>;

export const Demo: Story = {};
