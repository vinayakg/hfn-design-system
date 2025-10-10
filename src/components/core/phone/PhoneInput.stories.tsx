import { Meta, StoryObj } from '@storybook/react';
import PhoneInputTemplate from './PhoneInput.docs.mdx';
import { PhoneInput, PhoneInputProps } from './index';

export default {
  title: 'Elements/Phone Input',
  component: PhoneInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: PhoneInputTemplate,
    },
  },
  argTypes: {
    // basic controls
    name: { control: 'text' },
    required: { control: 'boolean' },
    error: { control: 'text' },
    label: { control: 'text' },
    help_text: { control: 'text' },
    hint: { control: 'text' },
    country: { control: 'text' /* or 'select' with your list of codes */ },
    onChange: { action: 'changed' },
  },
} as Meta<PhoneInputProps>;

export const Demo: StoryObj<PhoneInputProps> = {
  args: {
    name: 'phone',
    required: true,
    country: 'IN',
  },
};
