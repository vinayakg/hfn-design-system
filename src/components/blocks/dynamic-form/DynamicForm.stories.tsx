import type { Meta, StoryObj } from '@storybook/react';
import DocsPage from './DynamicForm.docs.mdx';

// import the component – and its types – from your library
import { DynamicForm } from '.';

const meta: Meta<typeof DynamicForm> = {
  title: 'Blocks/DynamicForm',
  component: DynamicForm,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocsPage,
    },
  },
};

export default meta;
type Story = StoryObj<typeof DynamicForm>;

/**
 * 1) We explicitly type our initialValues as FormValues.
 * 2) We make sure every key in our values object lines up exactly
 *    with the `sectionKey` + `fieldName` combinations from above.
 */
const initialValues = {
  event: {
    name: 'Testing',
    description: 'desc',
    start_date: '2024-01-15',
    contact: '9629332211',
    country: [
      { label: 'India', value: '2323' },
      { label: 'US', value: '343' },
    ],
    city: {
      id: 23,
      name: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      complete_name: 'India/Tamil Nadu/Chennai',
    },
    template: [
      { label: 'India', value: '2323' },
      { label: 'US', value: '343' },
    ],
    is_paid: true,
    terms: true,
  },
  session: {
    venue: 'in-person',
  },
};

export const Demo: Story = {
  args: {
    formSchema: [
      {
        sectionKey: 'event',
        sectionTitle: 'Event',
        sectionDesc: '',

        sectionFields: [
          {
            fieldName: 'name',

            properties: {
              type: 'text',
              label: 'Event Name',
              hint: 'Name should alphabet',
              validations: ['required', 'whiteSpace'],
            },
          },
          {
            fieldName: 'description',

            properties: {
              type: 'textarea',
              label: 'Event Description',
              hint: 'Max length 500 character',
              validations: ['required'],
            },
          },
          {
            fieldName: 'start_date',

            properties: {
              type: 'date',
              label: 'Event On',
              validations: ['required'],
            },
          },
          {
            fieldName: 'email',

            properties: {
              type: 'email',
              label: 'Email',
              hint: 'Name should alphabet',
              validations: ['required', 'whiteSpace'],
            },
          },
          {
            fieldName: 'contact',

            properties: {
              type: 'phone',
              label: 'Contact',
              hint: 'Primary phone number',
              validations: ['required', 'whiteSpace'],
            },
          },
          {
            fieldName: 'country',

            properties: {
              type: 'country',
              label: 'Country',
              hint: 'Event Country',
              validations: ['required'],
              placeholder: 'Select Country',
              additionProps: {
                multiple: true,
                fetchProps: {
                  baseUrl:
                    'https://static-api.qa.heartfulness.org/countries/all.json',
                  optionLabelKey: 'name',
                  optionValueKey: 'id',
                },
              },
            },
          },
          {
            fieldName: 'city',

            properties: {
              type: 'city',
              label: 'City',
              hint: 'Event city',
              validations: ['required', 'whiteSpace'],

              additionProps: {
                dataFetchUrl: 'https://static-api.qa.heartfulness.org',
                allowClear: true,
              },
            },
          },
          {
            fieldName: 'template',

            properties: {
              type: 'autocomplete',
              label: 'Template',
              hint: 'Search for template',
              validations: ['required'],
              placeholder: 'Search for template',

              additionProps: {
                multiple: true,
                fetchProps: {
                  baseUrl:
                    'https://profile.srcm.net/uep/events/?page=1&page_size=10&reporting_only=true',
                  queryParam: 'search',
                  dataPath: 'results',
                  optionLabelKey: 'name',
                  optionValueKey: 'id',

                  headers: {
                    Authorization:
                      'Bearer eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICIwNTVyUHM1YW5pWmQxbFl6U2FZdkNlazllTThUaVBROGwtem9kYU1hRlFjIn0.eyJleHAiOjE3NjI1MTE5NjcsImlhdCI6MTc2MjUwODM2NywiYXV0aF90aW1lIjoxNzYyNTA4MzY2LCJqdGkiOiJvbnJ0YWM6YWZmNjc1ZjAtNGZhNS00OWQwLWIxNzQtZTcyOTU4YWMxZjFkIiwiaXNzIjoiaHR0cHM6Ly9oZm5hdXRoLnFhLmhlYXJ0ZnVsbmVzcy5vcmcvcmVhbG1zL2hlYXJ0ZnVsbmVzcyIsImF1ZCI6WyJkMDEzZWJmNi1lYTliLTQ2MGItYWM4Yy0xNTUwMjQ1MGJhMmIiLCJhY2NvdW50Il0sInN1YiI6Ijk1ZGZhMzYyLTU2MWEtNDQ0ZS1iMzE4LTdlY2UxMTgzNTVhNCIsInR5cCI6IkJlYXJlciIsImF6cCI6IjY3NjE5NGU5LWIwMDYtNDlmYi1hNDkyLTJlYTMwYTU2YmFhYiIsInNpZCI6ImJhODJiMzRiLTQ2ODUtNDEwZS04MmMwLTFmYzIyZGU1NWUyMiIsImFjciI6IjEiLCJhbGxvd2VkLW9yaWdpbnMiOlsiaHR0cHM6Ly9wci05MDIuZDJtYnVreTVxZ3R2MXEuYW1wbGlmeWFwcC5jb20vIiwiaHR0cDovL2xvY2FsaG9zdDozMDAwLyIsImh0dHA6Ly9sb2NhbGhvc3Q6MzAwMS8iLCJodHRwczovL3VlcC5zdGFnaW5nLmhlYXJ0ZnVsbmVzcy5vcmcvIl0sInJlYWxtX2FjY2VzcyI6eyJyb2xlcyI6WyJvZmZsaW5lX2FjY2VzcyIsImRlZmF1bHQtcm9sZXMtaGVhcnRmdWxuZXNzIiwidW1hX2F1dGhvcml6YXRpb24iXX0sInJlc291cmNlX2FjY2VzcyI6eyJkMDEzZWJmNi1lYTliLTQ2MGItYWM4Yy0xNTUwMjQ1MGJhMmIiOnsicm9sZXMiOlsiUGlpX0FkbWluIl19LCJhY2NvdW50Ijp7InJvbGVzIjpbIm1hbmFnZS1hY2NvdW50IiwibWFuYWdlLWFjY291bnQtbGlua3MiLCJ2aWV3LXByb2ZpbGUiXX19LCJzY29wZSI6Im9wZW5pZCBwcm9maWxlIGVtYWlsIHBob25lIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInVzZXJfaWQiOiJKUkJTdHdaWEhkTkJWak1ueGY4c3ZDZ2dBWkUzIiwibmFtZSI6IkpvaG5hIFJoZWF1bWVqIiwia2V5Y2xvYWtfaWQiOiI5NWRmYTM2Mi01NjFhLTQ0NGUtYjMxOC03ZWNlMTE4MzU1YTQiLCJwaG9uZV9udW1iZXJfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6Iis5MTkwODA4NzgwODAiLCJwcmVmZXJyZWRfdXNlcm5hbWUiOiIrOTE5MDgwODc4MDgwIiwiZ2l2ZW5fbmFtZSI6IkpvaG5hIiwiZmFtaWx5X25hbWUiOiJSaGVhdW1laiIsImVtYWlsIjoiYWJoeWFzaS4yNUBtYWlsaW5hdG9yLmNvbSJ9.DkBVkHenUOuzhj_ZEyCxZgXmPfasrmu5nT6ahvbEqm9VXdWgHpeHr4IELEiwABXY0tWh1SdRH-MMb_KwMK7mvyjutQfFQKdK1maLJwYCOIIqxnno3HK0kyaTYKn6SQCLvNUBr6JapZZ6GHMVdFh7I3r6TcvnF_KR5n31q0wgbgoYenCE1zyQbwiNcff3M2kd5Ad4D863MQS8qAumSk0YYs57zuf8yOVoyGgII8S_loJ6kzFybly-fLVYgv-zGBTBwX8whrZq3dUMhp7h1GEkV75VxyA_ztAUPWth9GgMnWHzrawKaQ8YNnkUX6peMfcdy7Q7-AJ0Zhe-wDFjbAkvdA',
                    'x-client-id': 'a3kR6ZGYQRrGJ5cCp4v2HgVeMK8sKcr6850LURoL',
                  },
                },
              },
            },
          },
          {
            fieldName: 'is_paid',

            properties: {
              type: 'toggle',
              label: 'Is Paid',

              additionProps: {
                label: 'Is paid event or not?',
              },
            },
          },
          {
            fieldName: 'terms',

            properties: {
              type: 'checkbox',
              label: '',
              validations: ['required'],
              additionProps: {
                label: 'Terms and condition',
              },
            },
          },
        ],
      },
      {
        sectionKey: 'session',
        sectionTitle: 'Session',
        sectionDesc: '',

        sectionFields: [
          {
            fieldName: 'description',

            properties: {
              type: 'textarea',
              label: 'Description',
              validations: ['required'],
            },
          },
          {
            fieldName: 'venue',

            properties: {
              type: 'radio',
              label: 'Venue',
              validations: ['required'],

              additionProps: {
                readonly: true,
                options: [
                  {
                    label: 'Online',
                    value: 'online',
                  },
                  {
                    label: 'In Person',
                    value: 'in-person',
                  },
                ],
              },
            },
          },
        ],
      },
    ],
    initialValues,
    onSubmit: (data) => console.log('Form Submitted:', data), // eslint-disable-line no-console
  },
};
