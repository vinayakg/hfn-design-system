import type { Meta, StoryObj } from '@storybook/react';
import DocsPage from './DynamicForm.docs.mdx';

// import the component – and its types – from your library
import { DynamicForm } from '.';
import { useState } from 'react';

const meta: Meta<typeof DynamicForm> = {
  title: 'Blocks/Dynamic Form',
  component: DynamicForm,
  tags: ['autodocs'],
  argTypes: {
    sectionSeparator: {
      control: { type: 'radio', options: ['line', 'block'] },
    },
  },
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
  // session: {
  //   venue: 'in-person',
  // },
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function DemoRender(args: any) {
  const [verified, setVerified] = useState<
    Record<string, Record<string, boolean>>
  >({});

  const handleVerify = (
    sectionKey: string,
    fieldName: string,
    _value: unknown
  ) => {
    setVerified((prev) => ({
      ...prev,
      [sectionKey]: {
        ...(prev[sectionKey] || {}),
        [fieldName]: true,
      },
    }));
  };

  return <DynamicForm {...args} verified={verified} onVerify={handleVerify} />;
}

export const Demo: Story = {
  render: (args) => <DemoRender {...args} />,
  args: {
    sectionSeparator: 'line',
    formSchema: [
      {
        sectionKey: 'event',
        sectionTitle: 'Event',
        sectionIcon: 'globe',
        sectionDesc: 'Lorem Ipsum is simply dummy text',
        sectionSubTitle: (
          <>
            <p className="text-sm">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum is simply dummy text of the printing and
              typesetting industry.{' '}
            </p>
          </>
        ),
        sectionFields: [
          {
            fieldName: 'name',
            properties: {
              type: 'text',
              label: 'Event Name',
              hint: 'Name should alphabet',
              hintPosition: 'top',
              validations: ['required', 'whiteSpace'],
              gridClass: 'hfn-col-12 hfn-col-md-4',
            },
          },
          {
            fieldName: 'start_date',

            properties: {
              type: 'date',
              label: 'Event On',
              validations: ['required'],
              gridClass: 'hfn-col-12 hfn-col-md-4',
            },
          },
          {
            fieldName: 'end_date',

            properties: {
              type: 'date',
              label: 'Event Ends On',
              validations: ['required'],
              gridClass: 'hfn-col-12 hfn-col-md-4',
            },
          },
          {
            fieldName: 'email',

            properties: {
              type: 'email',
              label: 'Email',
              hint: 'Name should alphabet',
              validations: ['required', 'whiteSpace'],
              enableVerify: true,
            },
          },
          {
            fieldName: 'contact',

            properties: {
              type: 'phone',
              label: 'Contact',
              hint: 'Primary phone number',
              validations: ['required', 'whiteSpace'],
              enableVerify: true,
            },
          },
          {
            fieldName: 'description',
            properties: {
              type: 'textarea',
              label: 'Description',
              gridClass: 'hfn-col-12 hfn-col-md-12',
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
            fieldName: 'gender',

            properties: {
              type: 'select',
              label: 'gender',
              validations: ['required'],
              placeholder: 'Select Gender',
              additionProps: {
                options: [
                  {
                    label: 'Male',
                    value: 'Male',
                  },
                  {
                    label: 'Female',
                    value: 'Female',
                  },
                ],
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
              label: '',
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
                label: (
                  <p>
                    Terms and condition <a href="hfn">Term</a>
                  </p>
                ),
              },
            },
          },
        ],
      },
      {
        sectionKey: 'session',
        sectionTitle: 'Session',
        sectionDesc:
          'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
        sectionIcon: 'image',
        sectionFields: [
          {
            fieldName: 'venue',

            properties: {
              type: 'radio',
              label: 'Venue',
              validations: ['required'],

              additionProps: {
                readonly: false,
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
          {
            fieldName: 'location',
            properties: {
              type: 'text',
              label: 'Location',
              validations: ['required'],
              visibleWhen: {
                operator: 'AND',
                conditions: [
                  {
                    section: 'session',
                    field: 'venue',
                    operator: 'equals',
                    value: 'in-person',
                  },
                ],
              },
            },
          },

          // Make readonly if venue === "online"
          {
            fieldName: 'description',
            properties: {
              type: 'textarea',
              label: 'Description',
              disableWhen: {
                operator: 'AND',
                conditions: [
                  {
                    section: 'session',
                    field: 'venue',
                    operator: 'equals',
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
    enableCancelButton: true,
    cancelButtonProps: {
      label: 'Previous',
      color: 'default',
    },
    submitButtonProps: {
      label: 'Next',
    },
    border: false,
    //footer: <><p>Footer </p></>,
    footer:
      'Disclaimer : Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    onSubmit: (data) => console.log('Form Submitted:', data), // eslint-disable-line no-console
  },
};
