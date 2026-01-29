import type { Meta, StoryObj } from '@storybook/react';
import { SkeletonModule } from './index';
import SkeletonTemplate from './Skeleton.docs.mdx';

const meta: Meta<typeof SkeletonModule> = {
  title: 'Components/Skeleton',
  component: SkeletonModule,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: SkeletonTemplate,
    },
  },
};

export default meta;

export const Demo: StoryObj<typeof SkeletonModule> = {
  args: {
    skeletonData: {
      skeletonWrapper: 'space-y-6',
      data: [
        { type: 'profile', count: 2, size: 'sm' },
        { type: 'profile', count: 1, size: 'lg' },
        { type: 'line', count: 3, size: 'lg' },
        { type: 'line', count: 2, size: 'xl' },
        { type: 'box', count: 3, size: 'md' },
      ],
    },
  },
};
