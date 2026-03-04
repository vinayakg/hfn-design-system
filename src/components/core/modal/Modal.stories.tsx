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
    icon: {
      description: 'Icon name (string) or custom React node',
      control: 'text',
    },
    children: { control: { disable: true } },
    defaultHeader: { control: 'boolean' },
    open: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    onOpenChange: { action: 'openChanged' },
    onClose: { action: 'closed' },
    closeOnInteractOutside: { control: 'boolean' },
    closeOnEscapeKeyDown: { control: 'boolean' },
    showCloseButton: { control: 'boolean' },
    width: {
      description: 'Modal width (e.g. 400px, 90%, 32rem)',
      control: 'text',
    },
    height: {
      description: 'Modal height (e.g. 400px, 80vh, auto)',
      control: 'text',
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

type Story = StoryObj<ModalProps>;

export const Demo: Story = {
  args: {
    trigger: <HFNButton>Open Modal</HFNButton>,
    title: 'Modal Title',
    icon: 'check-circle',
    children: (
      <p className="hfn-p-6">
        This is the modal content. You can put any ReactNode here.
      </p>
    ),
    defaultHeader: true,
  },
};
