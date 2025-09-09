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
      { title: 'Home', href: '' },
      { title: 'Products', href: '' },
      { title: 'Electronics', href: '' },
      { title: 'Smartphones', active: true },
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
