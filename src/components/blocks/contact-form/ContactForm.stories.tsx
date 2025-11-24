// ContactForm.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';

import DocsPage from './ContactForm.docs.mdx';
import ContactForm from '.';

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

export const Default: Story = {
  args: {
    // eslint-disable-line no-console
    onSubmit: (data) => console.log('Contact Form Submitted:', data),
    sectionTitle: 'Connect with us',
    sectionDescription: '',
    buttonFullWidth: false,
    buttonPosition: 'right',
    labelOverrides: {
      firstName: 'Given Name',
      lastName: 'Family Name',
      email: 'Email Address',
      phone: 'Contact Number',
      address: 'Mailing / Street Address',
      comments: 'Additional Details or Message',
    },
  },
};
