import { Meta, StoryObj } from '@storybook/react';
import { Badge, BadgeProps } from './index';
import DocsPage from './Badge.stories.mdx';
import { HFNIcon } from '../icon';
import React, { ReactNode } from 'react';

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
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Controls padding and font-size',
    },
    color: {
      control: 'select',
      options: ['auto', 'gray', 'primary', 'red', 'green', 'yellow'],
    },
    variant: {
      control: 'radio',
      options: ['solid', 'subtle', 'outline'],
    },
    startDecorator: {
      control: 'text', // we'll use a boolean toggle in our template
    },
    endDecorator: {
      control: 'text',
    },
    iconOnly: {
      control: 'boolean',
      description:
        'If true, hide children & endDecorator, render only the startDecorator icon',
    },
    children: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<
  BadgeProps & { startDecorator?: ReactNode; endDecorator?: ReactNode }
>;

export const Demo: Story = {
  args: {
    color: 'primary',
    variant: 'solid',
    size: 'md',
    startDecorator: <HFNIcon name="plus" color="currentColor" size={16} />,
    endDecorator: '',
    children: 'Label',
    iconOnly: false,
  },
};
