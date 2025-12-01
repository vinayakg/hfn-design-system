import type { Meta, StoryObj } from '@storybook/react';
import DocsPage from './DynamicForm.docs.mdx';

// import the component – and its types – from your library
import { DynamicForm } from '.';

const meta: Meta<typeof DynamicForm> = {
  title: 'Blocks/Dynamic Form',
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
                    Authorization: 'Bearer ',
                    'x-client-id': '',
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
