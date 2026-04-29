// src/components/core/select/Select.stories.tsx
import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentProps } from 'react';
import { InputSelect, SelectOption } from './index';
import DocsPage from './Select.docs.mdx';

const options: SelectOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
];

// === 1) Create proper React components for your stories ===
type InputSelectProps = ComponentProps<typeof InputSelect>;
const HFNSelect: React.FC<InputSelectProps> = (args) => {
  const [selected, setSelected] = useState<SelectOption | undefined>();
  return (
    <div>
      <InputSelect
        {...args}
        selected={selected}
        onChange={(opt) => setSelected(opt as SelectOption)}
      />
      <p>
        <strong>Current: </strong>
        {selected ? `${selected.label} (${selected.value})` : 'none'}
      </p>
    </div>
  );
};

const MultiSelectStory: React.FC<InputSelectProps> = (args) => {
  const [selected, setSelected] = useState<SelectOption[]>([]);
  return (
    <div>
      <InputSelect
        {...args}
        selected={selected}
        onChange={(opts) => setSelected(opts as SelectOption[])}
      />
      <p>
        <strong>Current: </strong>
        {selected.length ? selected.map((o) => o.label).join(', ') : 'none'}
      </p>
    </div>
  );
};

// === 2) Export your Meta + Stories ===
const meta: Meta<typeof InputSelect> = {
  title: 'Elements/Input Select',
  component: InputSelect,
  tags: ['autodocs'],
  parameters: { docs: { page: DocsPage } },
};

export default meta;

export const SingleSelect: StoryObj<typeof InputSelect> = {
  args: {
    options,
    multiple: false,
    placeholder: 'Select a fruit',
    optionLabelPattern: '{label}, {name}, {id}',
    selected: { value: 'date', label: 'Date' },
  },
  argTypes: {
    multiple: { control: false }, // Disable the switch in UI
  },
  render: (args) => <HFNSelect {...args} />,
};

export const MultiSelect: StoryObj<typeof InputSelect> = {
  args: {
    options,
    multiple: true,
    placeholder: 'Select one or more country',
    fetchProps: {
      baseUrl: 'https://static-api.qa.heartfulness.org/countries/all.json',
      queryParam: '',
      dataPath: '',
      optionLabelKey: 'name',
      optionValueKey: 'id',
      headers: {},
    },
    selected: { value: 'date', label: 'Date' },
    optionLabelPattern: '{label}, {name}, {id}',
  },
  argTypes: {
    multiple: { control: false }, // Disable the switch in UI
  },
  render: (args) => <MultiSelectStory {...args} multiple={true} />,
};
