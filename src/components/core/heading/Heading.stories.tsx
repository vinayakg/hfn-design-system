import type { Meta, StoryObj } from '@storybook/react';
import { Heading } from './index';
import HeadingTemplate from './Heading.docs.mdx';

const meta: Meta<typeof Heading> = {
  title: 'Components/Heading',
  component: Heading,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: HeadingTemplate,
    },
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xxl', 'xl', 'lg', 'md', 'sm'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Heading>;

export const Demo: Story = {
  args: {
    heading: 'Lorem ipsum dolor sit amet.',
    size: 'xxl',
    isInverse: false,
  },
};
