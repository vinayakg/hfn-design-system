import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Modal, ModalProps } from './index';
import { HFNButton } from '../button';
import DialogTemplate from './Modal.stories.mdx';

const meta: Meta<ModalProps> = {
  title: 'Components/Modal',
  component: Modal,
  argTypes: {
    trigger: { control: { disable: true } },
    title: { control: 'text' },
    icon: { control: 'text' },
    children: { control: { disable: true } },
    defaultHeader: { control: 'boolean' },
    open: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    onOpenChange: { action: 'openChanged' },
    onClose: { action: 'closed' },
    closeOnInteractOutside: { control: 'boolean' },
    closeOnEscapeKeyDown: { control: 'boolean' },
    showCloseButton: { control: 'boolean' },
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DialogTemplate,
    },
  },
};

export default meta;

type Story = StoryObj<ModalProps>;

export const Demo: Story = {
  args: {
    trigger: <HFNButton>Open Modal</HFNButton>,
    title: 'Modal Title',
    icon: 'check-circle',
    children: (
      <p className="hfn-px-6">
        This is the modal content. You can put any ReactNode here.
      </p>
    ),
    defaultHeader: true,
  },
};
