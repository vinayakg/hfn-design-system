// src/components/core/toaster/Toaster.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { action } from '@storybook/addon-actions';
import ToasterDocs from './Toaster.docs.mdx';

import { ToasterProps } from './index';
import { HFNToaster } from '@/index';

const meta: Meta<ToasterProps> = {
  title: 'Components/Toaster',
  component: HFNToaster,
  decorators: [(Story) => <Story />],
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: ToasterDocs,
    },
  },
  argTypes: {
    severity: {
      description: 'One of the built-in toast styles',
      control: 'select',
      options: ['default', 'success', 'error', 'warning', 'info'],
    },
    summary: {
      description: 'Primary message or title of the toast',
      control: 'text',
    },
    detail: {
      description: 'Optional secondary message',
      control: 'text',
    },
    display: {
      description:
        'When `true` the toast will fire once (on the flip from `false` → `true`)',
      control: 'boolean',
    },
    bordered: {
      description: 'Adds a 1px border matching the variant color',
      control: 'boolean',
    },
    position: {
      description: 'Where on screen the toast will appear',
      control: 'select',
      options: ['top', 'bottom'],
    },
    onClose: {
      description: 'Callback fired when the toast is closed',
      action: 'onClose',
      control: false,
    },
  },
  args: {
    severity: 'default',
    summary: 'Hello, Storybook!',
    detail: 'Use the controls panel to toggle display & other props',
    display: false,
    bordered: true,
    onClose: action('onClose'),
  },
};

export default meta;

type Story = StoryObj<ToasterProps>;

// Playground
export const Demo: Story = {};
