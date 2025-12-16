// Breadcrumb.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb } from './index';
import BreadcrumbTemplate from './Breadcrumb.docs.mdx';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  args: {
    items: [
      { title: 'Home', href: '/', icon: 'home', iconSize: 16 },
      { title: 'Products', href: '', icon: 'tool', iconSize: 16 },
      { title: 'Electronics', href: '', icon: 'user-check', iconSize: 16 },
      { title: 'Smartphones', active: true, icon: 'upload', iconSize: 16 },
    ],
  },
  parameters: {
    docs: {
      page: BreadcrumbTemplate,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Demo: Story = {
  args: {},
};
