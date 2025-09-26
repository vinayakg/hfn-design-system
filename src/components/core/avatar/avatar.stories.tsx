// src/components/core/avatar/avatar.stories.tsx
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './index';
import type { AvatarProps, AvatarSize, AvatarStatus } from './index';

/**
 * We add a temporary `count` prop to drive how many children
 * we generate for the group variant.
 */
type StoryProps = AvatarProps & {
  count?: number;
};

const meta: Meta<StoryProps> = {
  title: 'Core/Avatar',
  component: Avatar,
  argTypes: {
    variant: {
      name: 'Variant',
      control: { type: 'inline-radio' },
      options: ['default', 'group', 'withLabel'],
      defaultValue: 'default',
      description: 'Pick one of the three modes',
    },

    // common to default + withLabel
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'] as AvatarSize[],
      defaultValue: 'md',
    },
    status: {
      control: 'select',
      options: ['online', 'offline', 'away'] as AvatarStatus[],
      // show on default AND withLabel
      // if: { arg: 'variant', eq: ['default', 'withLabel'] },
    },

    // default‐only props
    src: {
      control: 'text',
    },
    alt: {
      control: 'text',
      if: { arg: 'variant', eq: 'default' },
    },
    fallbackText: {
      control: 'text',
      if: { arg: 'variant', eq: 'default' },
    },

    // withLabel‐only props
    name: {
      control: 'text',
      if: { arg: 'variant', eq: 'withLabel' },
    },
    email: {
      control: 'text',
      if: { arg: 'variant', eq: 'withLabel' },
    },

    // group‐only props
    max: {
      control: 'number',
      if: { arg: 'variant', eq: 'group' },
    },
    count: {
      name: 'Children count',
      control: 'number',
      if: { arg: 'variant', eq: 'group' },
      defaultValue: 5,
    },
    onAdd: {
      action: 'onAdd() clicked',
      if: { arg: 'variant', eq: 'group' },
    },

    // hide the “plumbing” props
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<StoryProps>;

export const Demo: Story = {
  args: {
    variant: 'default',
    size: 'md',
    status: 'online',

    // default
    src: '',
    alt: 'Jane Doe',
    fallbackText: '',

    // withLabel
    name: 'Jane Doe',
    email: 'jane@acme.com',

    // group
    max: 3,
    count: 5,
  },

  render: (args: AvatarProps) => {
    if (args.variant === 'group') {
      const { count = 3, max, size, onAdd } = args;
      const children = Array.from({ length: count }, (_, i) => (
        <Avatar
          key={i}
          size={size}
          src={`https://i.pravatar.cc/150?img=${i + 1}`}
        />
      ));
      return (
        <Avatar variant="group" max={max} size={size} onAdd={onAdd}>
          {children}
        </Avatar>
      );
    }

    // default & withLabel fall back to direct spread
    return <Avatar {...(args as AvatarProps)} />;
  },
};
