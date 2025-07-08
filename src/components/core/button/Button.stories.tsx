import type { Meta, StoryObj } from '@storybook/react';
import { HFNButton } from '.';

const meta: Meta<typeof HFNButton> = {
  title: 'Components/Button',
  component: HFNButton,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    variant: {
      control: { type: 'select' },
      options: [
        'primary',
        'secondary',
        'warning',
        'success',
        'error',
        'outline',
        'text',
      ],
    },
    size: {
      control: { type: 'select' },
      options: ['l', 'm', 's', 'icon'],
    },
    iconPosition: {
      control: 'radio',
      options: ['left', 'right'],
    },
    iconName: { control: 'text' },
    iconClass: { control: 'text' },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof HFNButton>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Click Me',
    disabled: false,
    iconName: 'icon-download',
    iconClass: 'text-white',
    iconPosition: 'right',
  },
};
