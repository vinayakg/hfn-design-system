import { Meta, StoryObj } from '@storybook/react';
import { ConfirmDialog, ConfirmDialogProps } from './index';
import ConfirmDialogTemplate from './ConfirmDialog.doc.mdx';
import { HFNButton } from '../button';

const meta: Meta<ConfirmDialogProps> = {
  title: 'Components/Confirm Dialog',
  component: ConfirmDialog,
  argTypes: {
    // we don’t want to “edit” the trigger node in the controls panel
    trigger: { control: false },
    title: { control: 'text' },
    icon: { control: 'text' },
    content: { control: 'text' },
    buttonsAlign: {
      control: { type: 'inline-radio' },
      options: ['center', 'right'],
    },
    confirmButtonProps: { control: 'object' },
    cancelButtonProps: { control: 'object' },
    open: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    onOpenChange: { action: 'onOpenChange' },
    onConfirm: { action: 'onConfirm' },
    onCancel: { action: 'onCancel' },
    onClose: { action: 'onClose' },
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: ConfirmDialogTemplate,
    },
  },
};

export default meta;
type Story = StoryObj<ConfirmDialogProps>;

export const Demo: Story = {
  args: {
    trigger: <HFNButton label="Trigger" color="auto" />,
    defaultOpen: false,
    title: 'Delete Item?',
    icon: 'trash',
    content: 'This action cannot be undone.',
    confirmButtonProps: { label: 'Delete' },
    cancelButtonProps: { label: 'Cancel', variant: 'outline' },
    buttonsAlign: 'right',
  },
};
