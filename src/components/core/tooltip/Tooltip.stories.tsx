// src/components/Tooltip/Tooltip.stories.tsx
import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Tooltip, TooltipProps } from './index';
import TooltipTemplate from './Tooltip.doc.mdx';

const meta: Meta<TooltipProps> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: TooltipTemplate,
    },
  },
  argTypes: {
    content: { control: 'text' },
    supportText: { control: 'text' },
    variant: {
      control: { type: 'select', options: ['default', 'black', 'white'] },
    },
    side: {
      control: {
        type: 'radio',
        options: ['top', 'right', 'bottom', 'left'],
      },
    },
    sideOffset: { control: 'number' },
  },
};
export default meta;

type Story = StoryObj<TooltipProps>;

const renderTooltip = (args: TooltipProps) => (
  <div className="flex items-center justify-center h-64">
    <Tooltip {...args}>
      <button className="px-4 py-2 bg-blue-600 text-white rounded">
        Hover or focus me
      </button>
    </Tooltip>
  </div>
);

export const Demo: Story = {
  render: renderTooltip,
  args: {
    content: 'This is the main tooltip text',
    supportText: 'Optional support text here',
    variant: 'default',
    side: 'top',
    sideOffset: 8,
  },
};
