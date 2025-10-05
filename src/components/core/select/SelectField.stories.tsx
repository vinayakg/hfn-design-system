import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { InputSelect, SelectOption } from './index';
import DocsPage from './SelectField.docs.mdx';

const sampleOptions: SelectOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'pear', label: 'Pear' },
];

const meta: Meta<typeof InputSelect> = {
  title: 'Elements/Input Select',
  component: InputSelect,
  tags: ['autodocs'],
  parameters: { docs: { page: DocsPage } },
  argTypes: {
    /* …your argTypes… */
  },
};
export default meta;

export const Demo: StoryFn<typeof InputSelect> = (args) => {
  const [value, setValue] = React.useState(args.value);

  return (
    <InputSelect
      {...args}
      value={value}
      onChange={(newVal) => {
        console.log(newVal);
        setValue(newVal);
        args.onChange?.(newVal);
      }}
    />
  );
};

Demo.args = {
  name: 'fruit',
  options: sampleOptions,
  placeholder: 'Choose…',
  value: { value: 'banana', label: 'Banana' },
};
