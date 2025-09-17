import { Meta, StoryObj } from '@storybook/react';
import { Badge, BadgeProps } from './index';
import DocsPage from './Badge.stories.mdx';

const meta: Meta<BadgeProps> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    docs: {
      page: DocsPage,
    },
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: [
        'gray',
        'blue',
        'red',
        'green',
        'yellow',
        'purple',
        'indigo',
        'pink',
      ],
    },
    variant: {
      control: 'radio',
      options: ['solid', 'subtle', 'outline'],
    },
    startDecorator: {
      control: false, // we'll use a boolean toggle in our template
    },
    endDecorator: {
      control: false,
    },
    children: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<
  BadgeProps & { startDecorator?: boolean; endDecorator?: boolean }
>;

export const Demo: Story = {
  args: {
    color: 'gray',
    variant: 'solid',
    startDecorator: false,
    endDecorator: false,
    children: 'Badge',
  },
};
