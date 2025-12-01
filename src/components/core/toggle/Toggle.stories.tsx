import { Meta, StoryObj } from '@storybook/react';
import { Toggle, ToggleProps } from './index';
import ToggleTemplate from './Toggle.doc.mdx';

const meta: Meta<ToggleProps> = {
  title: 'Elements/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: ToggleTemplate,
    },
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['md', 'lg'],
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'auto'],
    },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    label: {
      control: 'text',
      description: 'Text label for the toggle',
    },
    labelPosition: {
      control: { type: 'select' },
      options: ['left', 'right'],
      description: 'Position of the label relative to the toggle',
    },
    labelProps: {
      control: 'object',
      description: 'Additional props to spread onto the label element',
    },
  },
};
export default meta;

type Story = StoryObj<ToggleProps>;

export const Demo: Story = {
  args: {
    size: 'md',
    variant: 'default',
    defaultChecked: false,
    label: 'Remember me',
  },
};
