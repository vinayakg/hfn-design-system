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
    mode: {
      control: { type: 'select' },
      options: ['single', 'range'],
      description: 'Picker mode — single or date range',
      table: { type: { summary: "'single' | 'range'" } },
    },
    defaultValue: {
      control: 'object',
      description: 'Initial date or date range value (uncontrolled)',
      table: { type: { summary: 'Date | [Date, Date] | undefined' } },
    },
    value: {
      control: false,
      description: 'Controlled ISO string or [ISO, ISO]',
      table: { type: { summary: 'string | [string, string]' } },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    disabled: {
      control: 'boolean',
    },
    minDate: {
      control: 'date',
    },
    maxDate: {
      control: 'date',
    },
    formatStr: {
      control: 'text',
      description: 'Date format string (date-fns)',
    },
    onChange: { action: 'changed' },
  },
  args: {
    mode: 'single',
    placeholder: 'Select a date',
    disabled: false,
    minDate: new Date(2020, 0, 1),
    maxDate: new Date(2025, 11, 31),
    formatStr: 'MM/dd/yyyy',
  },
};

export default meta;
type Story = StoryObj<typeof InputCalendar>;

export const SingleDate: Story = {
  args: {
    mode: 'single',
    defaultValue: new Date(),
  },
};

export const DateRange: Story = {
  args: {
    mode: 'range',
    defaultValue: [new Date(2025, 0, 1), new Date(2025, 0, 10)],
  },
};
