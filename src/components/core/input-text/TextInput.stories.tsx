import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { InputText, InputTextProps } from './index';
import InputTextTemplate from './TextInput.docs.mdx';
import { HFNIcon } from '../icon';

const meta: Meta<InputTextProps> = {
  title: 'Elements/Input Text',
  component: InputText,
  tags: ['autodocs'],
  parameters: {
    docs: { page: InputTextTemplate },
    viewMode: 'docs',
  },
  argTypes: {
    name: { control: 'text' },
    placeholder: { control: 'text' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    error: { control: 'text' },
    uppercase: { control: 'boolean' },
    inputType: {
      control: { type: 'inline-radio' },
      options: ['text', 'number'],
    },
    leading: { table: { disable: true } },
    trailing: { table: { disable: true } },
    validationPattern: { control: 'object' },
    min: { control: 'number' },
    max: { control: 'number' },
    onChange: { action: 'changed' },
    onBlur: { action: 'blurred' },
  },
};

export default meta;
type Story = StoryObj<InputTextProps>;

export const Demo: Story = {
  args: {
    name: 'useremail',
    placeholder: 'Enter your Email',
    inputType: 'text',
    required: true,
    leading: <HFNIcon name="mail" />,
  },
};
