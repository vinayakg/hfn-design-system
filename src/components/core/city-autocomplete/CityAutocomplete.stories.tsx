// src/components/core/city/CityAutocomplete.stories.tsx
import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { City, CityAutocomplete, type CityAutocompleteProps } from './index';
import CityAutocompleteDocs from './CityAutocomplete.stories.mdx';

// === Meta configuration ===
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
    dataFetchUrl: {
      control: 'text',
      description: 'API endpoint for fetching cities',
    },
    defaultCountry: {
      control: 'text',
      description: 'Country filter for city search',
    },
    required: { control: 'boolean' },
    allowClear: { control: 'boolean' },
    value: { table: { disable: true } }, // handled internally by hooks
    onChange: { action: 'changed' },
  },
};

export default meta;
type Story = StoryObj<CityAutocompleteProps>;

// === Story component (allows internal state) ===
const HFNCityAutocomplete: React.FC<CityAutocompleteProps> = (args) => {
  const [value, setValue] = useState<City | null>(null);

  return (
    <div style={{ margin: '2rem auto' }}>
      <CityAutocomplete {...args} value={value} onChange={setValue} />
      <p style={{ marginTop: '1rem', fontSize: 14, color: '#666' }}>
        <strong>Selected:</strong>{' '}
        {value ? `${value.name}, ${value.country}` : 'none'}
      </p>
    </div>
  );
};

// === Demo story ===
export const Demo: Story = {
  render: (args) => <HFNCityAutocomplete {...args} />,
  args: {
    dataFetchUrl: 'https://static-api.qa.heartfulness.org',
    required: false,
    name: 'city',
    allowClear: true,
  },
  parameters: {
    docs: {
      source: {
        code: `<HFNCityAutocomplete
  dataFetchUrl="https://static-api.qa.heartfulness.org"
  name="city"
  required={false}
  allowClear
/>`,
      },
    },
  },
};
