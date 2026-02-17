import { StoryObj, Meta } from '@storybook/react';
import { HFNFAQ } from '@/index';
import FAQTemplate from './FAQ.docs.mdx';

// Sample data for the FAQ items
const sampleItems = [
  {
    id: 'q1',
    header: 'What is your return policy?',
    content: 'You can return within 30 days.',
  },
  {
    id: 'q2',
    header: 'Do you ship internationally?',
    content: 'Yes, we ship to most countries.',
  },
  {
    id: 'q3',
    header: 'How long does delivery take?',
    content: 'Delivery takes 3–5 business days.',
  },
];

export default {
  title: 'Blocks/FAQ',
  component: HFNFAQ,
  argTypes: {
    items: { control: 'object' },
    className: { control: 'text' },
    defaultValue: [],
    emptyMessage: { control: 'text' },
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: FAQTemplate,
    },
  },
} as Meta<typeof HFNFAQ>;

type Story = StoryObj<typeof HFNFAQ>;

export const Demo: Story = {
  args: {
    items: sampleItems,
    defaultValue: ['q1'],
    borderColor: '#e00d0dff',
  },
};
