// src/components/core/autocomplete/autocomplete.stories.tsx
import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Autocomplete, AutocompleteProps, SelectOption } from './index';
import DocsPage from './Autocomplete.stories.mdx';
import { SAMPLE_PRODUCT_URL } from '@/constants/apiUrls';

//  We assume your useFetchOptions accepts a fetchFn returning a Promise<SelectOption[]>.
const mockFetchProps = {
  baseUrl: SAMPLE_PRODUCT_URL,
  queryParam: 'title',
  dataPath: '',
  optionLabelKey: 'title',
  optionValueKey: 'id',
  headers: {
    Authorization: 'Bearer abc...',
    'x-client-id': '',
  },
};

export default {
  title: 'Elements/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
  parameters: {
    docs: { page: DocsPage },
  },
} as Meta<typeof Autocomplete>;

type Story = StoryObj<AutocompleteProps>;

// SINGLE‐SELECT
/* eslint-disable react-hooks/rules-of-hooks */
export const Single: Story = {
  render: (args) => {
    // single‐select should be a single SelectOption or null
    const [value, setValue] = useState<SelectOption | null>({
      label: 'UNIQPRODUCT-40a85d2e-bcec-4103-bd75-4167ca9530cf',
      value: '98',
    });

    return (
      <Autocomplete
        {...args}
        selected={value}
        onChange={(newVal) => setValue(newVal as SelectOption)}
      />
    );
  },
  args: {
    fetchProps: mockFetchProps,
    placeholder: 'Select a product…',
    allowClear: true,
    optionLabelPattern: '{title}, {id}',
  },
};

// multi‐select MUST be controlled in your story:

export const Multiple: Story = {
  // here we hijack render and manage state inside Storybook
  render: (args) => {
    const [value, setValue] = useState<SelectOption[]>([]);
    return (
      <Autocomplete
        {...args}
        selected={value}
        onChange={(v) => setValue(v as SelectOption[])}
      />
    );
  },
  args: {
    fetchProps: mockFetchProps,
    multiple: true,
    placeholder: 'Select one or more product…',
    allowClear: true,
  },
};
