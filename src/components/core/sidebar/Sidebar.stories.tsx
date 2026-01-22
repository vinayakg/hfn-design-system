import { Meta, StoryObj } from '@storybook/react';
import { SidebarComponent } from './index';
import DocsPage from './sidebar.stories.mdx';

export default {
  title: 'Components/Sidebar',
  component: SidebarComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocsPage,
    },
  },
} as Meta<typeof SidebarComponent>;

// Define the StoryObj type for SidebarComponent

type SidebarStory = StoryObj<typeof SidebarComponent>;

export const Demo: SidebarStory = {
  args: {
    menu: [
      { id: 'home', label: 'Home', href: '/home', icon: 'home' },
      {
        id: 'docs',
        label: 'Docs',
        icon: 'book',
        items: [
          { id: 'intro', label: 'Intro', href: '/docs/intro' },
          { id: 'api', label: 'API', href: '/docs/api' },
        ],
      },
    ],
    activePath: '/docs/api',
    open: true,
    onOpenChange: () => {},
  },
};
