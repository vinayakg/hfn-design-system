import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { City, CityAutocomplete, CityAutocompleteProps } from './index';
import CityAutocompleteDocs from './CityAutocomplete.stories.mdx';

const meta: Meta<typeof CityAutocomplete> = {
  title: 'Elements/City Autocomplete',
  component: CityAutocomplete,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: CityAutocompleteDocs,
    },
  },
  argTypes: {
    dataFetchUrl: { control: 'text' },
    defaultCountry: { control: 'text' },
    required: { control: 'boolean' },
    allowClear: { control: 'boolean' },
    value: { table: { disable: true } },
    onChange: { action: 'changed' },
  },
};

export default meta;

type Story = StoryObj<CityAutocompleteProps>;

// this is a *real* React component, so hooks are OK
function HFNCityAutocomplete(args: CityAutocompleteProps) {
  const [value, setValue] = useState<City | null>(null);
  return (
    <div style={{ margin: '2rem' }}>
      <CityAutocomplete {...args} value={value} onChange={setValue} />
    </div>
  );
}

export const Demo: Story = {
  args: {
    dataFetchUrl: 'https://static-api.qa.heartfulness.org',
    required: false,
    name: 'city',
    allowClear: false,
  },
  render: (args) => <HFNCityAutocomplete {...args} />,
};
