import type { Meta, StoryObj } from '@storybook/react';
import { SubHeading } from './index';
import SubHeadingTemplate from './SubHeading.docs.mdx';

const meta: Meta<typeof SubHeading> = {
  title: 'Components/SubHeading',
  component: SubHeading,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: SubHeadingTemplate,
    },
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['lg', 'md'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof SubHeading>;

export const Demo: Story = {
  args: {
    subHeading: 'Lorem ipsum dolor sit amet',
    size: 'lg',
    isInverse: false,
  },
};
