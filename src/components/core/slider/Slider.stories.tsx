// src/components/core/slider/Slider.stories.tsx
import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { RangeSliderProps, Slider } from './index';
import SliderTemplate from './Slider.stories.mdx';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: SliderTemplate,
    },
  },
  argTypes: {
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    trackColor: { control: 'text' },
    rangeColor: { control: 'text' },
    thumbColor: { control: 'text' },
    tooltip: { control: 'boolean' },
    range: { control: false },
  },
};
export default meta;

// A small wrapper so dragging actually updates state
const Template = (args: RangeSliderProps) => {
  const [value, setValue] = React.useState<[number, number]>(
    args.value as [number, number]
  );

  return (
    <div style={{ padding: 20, maxWidth: 400 }}>
      <Slider
        {...args}
        value={value}
        onChange={(v) => setValue(v as [number, number])}
      />
    </div>
  );
};

type SliderStory = StoryObj<typeof Slider>;

export const Demo: SliderStory = {
  render: Template,
  args: {
    value: [0, 80],
    min: 0,
    max: 100,
    step: 1,
    tooltip: true,
    range: true,
  },
};
