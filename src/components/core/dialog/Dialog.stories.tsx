import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Dialog, DialogProps } from './index';
import { HFNButton } from '../button';
import DialogTemplate from './Dialog.stories.mdx';

const meta: Meta<DialogProps> = {
  title: 'Components/Dialog',
  component: Dialog,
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
    closeOnInteractOutside: { control: 'boolean' },
    closeOnEscapeKeyDown: { control: 'boolean' },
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
      page: DialogTemplate,
    },
  },
};

export default meta;

type Story = StoryObj<DialogProps>;

export const Demo: Story = {
  args: {
    trigger: <HFNButton>Open Dialog</HFNButton>,
    title: 'Dialog Title',
    icon: 'check-circle',
    children: (
      <p className="hfn-px-6">
        This is the dialog content. You can put any ReactNode here.
      </p>
    ),
    defaultHeader: true,
    defaultFooter: true,
    footerVariant: 'default',
  },
};
