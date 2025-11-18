import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import RadioDocs from './Radio.stories.mdx';
import { RadioGroup, RadioGroupProps, RadioOption } from './index';

type StoryArgs = RadioGroupProps & {
  size: 'sm' | 'md';
  options: RadioOption[];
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
      description: 'Size applied to each radio option',
      defaultValue: 'md',
    },

    options: {
      control: 'object',
      description: 'Array of radio options rendered by RadioGroup',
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
  render: ({ size, disabled, options, ...groupProps }) => {
    // add size + disabled to each option before passing into component
    const finalOptions = options.map((opt) => ({
      ...opt,
      size,
      disabled,
    }));

    return (
      <RadioGroup {...groupProps} disabled={disabled} options={finalOptions} />
    );
  },
};
