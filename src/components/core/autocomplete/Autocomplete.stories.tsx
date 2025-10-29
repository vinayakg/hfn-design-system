// src/components/core/autocomplete/autocomplete.stories.tsx
import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Autocomplete, AutocompleteProps, SelectOption } from './index';
import DocsPage from './Autocomplete.stories.mdx';

//  We assume your useFetchOptions accepts a fetchFn returning a Promise<SelectOption[]>.
const mockFetchProps = {
  baseUrl:
    'https://profile.srcm.net/uep/events/?page=1&page_size=10&reporting_only=true',
  queryParam: 'search',
  dataPath: 'results',
  optionLabelKey: 'name',
  optionValueKey: 'id',
  headers: {
    Authorization:
      'Bearer eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICIwNTVyUHM1YW5pWmQxbFl6U2FZdkNlazllTThUaVBROGwtem9kYU1hRlFjIn0.eyJleHAiOjE3NjA3MjE1NzgsImlhdCI6MTc2MDcxNzk3OCwiYXV0aF90aW1lIjoxNzYwNzE3OTc4LCJqdGkiOiJvbnJ0YWM6ZDNmOGFlZWMtN2Q4OC00MTQxLThhNDMtYmJmM2ZhODA5M2VmIiwiaXNzIjoiaHR0cHM6Ly9oZm5hdXRoLnFhLmhlYXJ0ZnVsbmVzcy5vcmcvcmVhbG1zL2hlYXJ0ZnVsbmVzcyIsImF1ZCI6WyJkMDEzZWJmNi1lYTliLTQ2MGItYWM4Yy0xNTUwMjQ1MGJhMmIiLCJhY2NvdW50Il0sInN1YiI6Ijk1ZGZhMzYyLTU2MWEtNDQ0ZS1iMzE4LTdlY2UxMTgzNTVhNCIsInR5cCI6IkJlYXJlciIsImF6cCI6IjY3NjE5NGU5LWIwMDYtNDlmYi1hNDkyLTJlYTMwYTU2YmFhYiIsInNpZCI6IjFiNWFmZDY2LWIzZWQtNDlmNy1iN2I4LTUxMDhmY2FhN2YzNSIsImFjciI6IjEiLCJhbGxvd2VkLW9yaWdpbnMiOlsiaHR0cHM6Ly9wci05MDIuZDJtYnVreTVxZ3R2MXEuYW1wbGlmeWFwcC5jb20vIiwiaHR0cDovL2xvY2FsaG9zdDozMDAwLyIsImh0dHA6Ly9sb2NhbGhvc3Q6MzAwMS8iLCJodHRwczovL3VlcC5zdGFnaW5nLmhlYXJ0ZnVsbmVzcy5vcmcvIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJvZmZsaW5lX2FjY2VzcyIsImRlZmF1bHQtcm9sZXMtaGVhcnRmdWxuZXNzIiwidW1hX2F1dGhvcml6YXRpb24iXX0sInJlc291cmNlX2FjY2VzcyI6eyJkMDEzZWJmNi1lYTliLTQ2MGItYWM4Yy0xNTUwMjQ1MGJhMmIiOnsicm9sZXMiOlsiUGlpX0FkbWluIl19LCJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6Im9wZW5pZCBwcm9maWxlIGVtYWlsIHBob25lIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInVzZXJfaWQiOiJKUkJTdHdaWEhkTkJWak1ueGY4c3ZDZ2dBWkUzIiwibmFtZSI6IkpvaG5hIFJoZWF1bWVqIiwia2V5Y2xvYWtfaWQiOiI5NWRmYTM2Mi01NjFhLTQ0NGUtYjMxOC03ZWNlMTE4MzU1YTQiLCJwaG9uZV9udW1iZXJfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6Iis5MTkwODA4NzgwODAiLCJwcmVmZXJyZWRfdXNlcm5hbWUiOiIrOTE5MDgwODc4MDgwIiwiZ2l2ZW5fbmFtZSI6IkpvaG5hIiwiZmFtaWx5X25hbWUiOiJSaGVhdW1laiIsImVtYWlsIjoiYWJoeWFzaS4yNUBtYWlsaW5hdG9yLmNvbSJ9.aZa5q7Bq0GSDE3kEq-4S7_mKzoexelb2MkR5DNcm8maa-MPJTGOnC8s8naKZ6ovB25JJHaqePgzxNXYTWF_SX6xvZ_0MAjGA0xMdAfgwCJ5mwW1Uy42A0rKd8TmTJ8nP8UxcJ2M5n7SfjBo5YJtFdaHLNQhi8HyMPBKj7jqG6QMwv6evEfQ7cEkJDCGikKC3sBT24sAaxOBagQHXXFsRrJZWjVxhhfrcHM9VDVCK-87rXKg1NCxWUWuOTNGdy47wig-q-1uN55uwl-_Pevu372qp54s-F7t35kJnRU3eX4D2RzZTFQPYLaPg-X7oMeRBMXExqDP5Xx6F_ebiLMTLsg',
    'x-client-id': 'a3kR6ZGYQRrGJ5cCp4v2HgVeMK8sKcr6850LURoL',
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
    const [value, setValue] = useState<SelectOption | null>(null);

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
    placeholder: 'Select a fruit…',
    allowClear: true,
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
    placeholder: 'Select one or more fruits…',
    allowClear: true,
  },
};
