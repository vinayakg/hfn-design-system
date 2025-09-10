// checkbox.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox, CheckboxProps } from './index';
import CheckboxTemplate from './Checkbox.docs.mdx';

const meta: Meta<CheckboxProps> = {
  title: 'Elements/Checkbox',
  component: Checkbox,
  args: {
    label: 'Accept Terms & Conditions',
    defaultChecked: false,
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: CheckboxTemplate,
    },
  },
};
export default meta;

type Story = StoryObj<CheckboxProps>;

export const Demo: Story = {
  args: {
    size: 'md',
    color: 'default',
    label: 'Accept Terms & Conditions',
    disabled: false,
    defaultChecked: false,
    className: '',
  },
};
