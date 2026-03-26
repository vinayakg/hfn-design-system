// ContactForm.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';

import DocsPage from './ContactForm.docs.mdx';
import { ContactForm } from '.';

const meta: Meta<typeof ContactForm> = {
  title: 'Blocks/Contact Form',
  tags: ['autodocs'],
  component: ContactForm,
  parameters: {
    docs: {
      page: DocsPage,
    },
  },
};

export default meta;
type Story = StoryObj<typeof ContactForm>;

export const Demo: Story = {
  args: {
    onSubmit: () => {},
    title: 'Connect with us',
    description:
      'Please fill out the form, and we will get back to you shortly.',
    buttonFullWidth: true,
    buttonPosition: 'right',
    border: false,
    footer:
      'Disclaimer : Lorem Ipsum is simply dummy text of the printing and typesetting industry',
    fieldSet: [
      {
        type: 'text',
        label: 'First Name',
        validations: ['required', 'whiteSpace'],
      },
      {
        type: 'text',
        label: 'Last Name',
        validations: ['required', 'whiteSpace'],
      },
      {
        type: 'email',
        label: 'Email',
        validations: ['required'],
      },
      {
        type: 'phone',
        label: 'Phone Number',
        validations: ['required'],
      },
      {
        type: 'textarea',
        label: 'Address',
        validations: ['required'],
        gridClass: 'hfn-col-12 hfn-col-md-12',
      },
      {
        type: 'textarea',
        label: 'Comments / Message',
        validations: ['required'],
        gridClass: 'hfn-col-12 hfn-col-md-12',
      },
    ],
  },
};
