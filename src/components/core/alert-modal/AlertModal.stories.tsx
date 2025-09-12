import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { AlertModal, AlertModalProps } from './index';
import { HFNButton } from '../button';
import AlertModalTemplate from './AlertModal.stories.mdx';

const meta: Meta<AlertModalProps> = {
  title: 'Components/Alert Modal',
  component: AlertModal,
  argTypes: {
    trigger: { control: { disable: true } },
    title: { control: 'text' },
    icon: { control: 'text' },
    children: { control: { disable: true } },
    defaultHeader: { control: 'boolean' },
    defaultFooter: { control: 'boolean' },
    open: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    onOpenChange: { action: 'openChanged' },
    onCancel: { action: 'canceled' },
    onClose: { action: 'closed' },
    cancelButtonProps: { control: 'object' },
    showCloseButton: { control: 'boolean' },
    footerVariant: {
      control: { type: 'inline-radio' },
      options: ['default', 'full-w'],
    },
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: AlertModalTemplate,
    },
  },
};

export default meta;

type Story = StoryObj<AlertModalProps>;

export const Demo: Story = {
  args: {
    trigger: <HFNButton>Open Alert Modal</HFNButton>,
    title: 'Alert Modal Title',
    icon: 'check-circle',
    children: (
      <p className="hfn-px-6">
        This is the Alert Modal content. You can put any ReactNode here.
      </p>
    ),
    defaultHeader: true,
    defaultFooter: true,
    footerVariant: 'default',
  },
};
