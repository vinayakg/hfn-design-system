import { Meta, StoryObj } from '@storybook/react';
import { InputCalendar } from './index';
import DocsPage from './InputCalendar.docs.mdx';

const meta: Meta<typeof InputCalendar> = {
  title: 'Elements/Input Calendar',
  component: InputCalendar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocsPage,
    },
  },
  argTypes: {
    onChange: { action: 'changed' },
  },
};

export default meta;
type Story = StoryObj<typeof InputCalendar>;

export const Demo: Story = {
  args: {
    placeholder: 'Select a date',
    defaultValue: undefined, // <-- uncontrolled
    disabled: false,
    minDate: new Date(2020, 0, 1),
    maxDate: new Date(2025, 11, 31),
  },
  argTypes: {
    onChange: { action: 'changed' },
  },
};
