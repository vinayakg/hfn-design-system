import type { Meta, StoryObj } from '@storybook/react';
import { HFNButton } from './index';
import ButtonTemplate from './Button.docs.mdx';

const meta: Meta<typeof HFNButton> = {
  title: 'Components/Button',
  component: HFNButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: ButtonTemplate,
    },
  },
  argTypes: {
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    color: {
      control: { type: 'select' },
      options: [
        'primary',
        'secondary',
        'warning',
        'success',
        'error',
        'default',
      ],
    },
    variant: {
      control: { type: 'select' },
      options: ['solid', 'outline', 'text'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    iconPosition: {
      control: 'radio',
      options: ['left', 'right'],
    },
    iconName: { control: 'text' },
    iconColor: { control: 'text' },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof HFNButton>;

export const Primary: Story = {
  args: {
    variant: 'solid',
    label: 'Click Me',
    disabled: false,
    iconName: 'download',
    iconColor: 'text-white',
    iconPosition: 'right',
  },
};
