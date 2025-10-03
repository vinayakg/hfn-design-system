// src/components/core/radio/radio.stories.tsx
import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import RadioDocs from './Radio.stories.mdx';
import { RadioGroup, Radio, RadioGroupProps } from './index';

type StoryArgs = RadioGroupProps & {
  size: 'sm' | 'md';
  /** an array of `{ label, value }` so we can dynamically render radios */
  options: { label: string; value: string }[];
};

const meta: Meta<StoryArgs> = {
  title: 'Elements/Radio Group',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: RadioDocs,
    },
  },
  argTypes: {
    orientation: {
      control: { type: 'inline-radio' },
      options: ['horizontal', 'vertical'],
      defaultValue: 'horizontal',
    },
    disabled: { control: 'boolean' },
    defaultValue: { control: 'text' },
    onValueChange: { action: 'onValueChange' },
    size: {
      control: { type: 'inline-radio' },
      options: ['sm', 'md'],
      description: 'Size of each Radio item',
      defaultValue: 'md',
    },
    options: {
      control: 'object',
      description: 'An array of radios to render',
      defaultValue: [
        { label: 'Option A', value: 'a' },
        { label: 'Option B', value: 'b' },
      ],
    },
  },
};

export default meta;

export const Demo: StoryObj<StoryArgs> = {
  args: {
    orientation: 'horizontal',
    defaultValue: 'a',
    disabled: false,
    size: 'md',
    options: [
      { label: 'Option A', value: 'a' },
      { label: 'Option B', value: 'b' },
      { label: 'Option C', value: 'c' },
    ],
  },
  render: ({ options, size, disabled, ...groupProps }) => (
    <RadioGroup {...groupProps} disabled={disabled}>
      {options.map((o) => (
        <Radio
          key={o.value}
          value={o.value}
          label={o.label}
          size={size}
          disabled={disabled}
        />
      ))}
    </RadioGroup>
  ),
};
