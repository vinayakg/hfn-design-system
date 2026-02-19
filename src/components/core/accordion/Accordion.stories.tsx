// src/components/core/accordion/Accordion.stories.tsx

import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionItem } from './index';
import AccordionTemplate from './Accordion.stories.mdx';

const defaultItems: AccordionItem[] = [
  {
    id: 'item-1',
    header: 'First panel',
    content: 'Hello from panel one.',
  },
  {
    id: 'item-2',
    header: 'Second panel',
    content: 'Hello from panel two.',
  },
  {
    id: 'item-3',
    header: 'Third panel',
    content: 'Hello from panel three.',
  },
];

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  argTypes: {
    type: {
      control: 'radio',
      options: ['single', 'multiple'],
    },
    variant: {
      control: 'radio',
      options: ['card', 'list'],
      description: 'Visual style of the accordion',
    },
    borderColor: {
      control: 'color',
      description: 'Border color of the accordion',
    },
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: AccordionTemplate,
    },
  },
};
export default meta;

// Create a type alias for convenience
type Story = StoryObj<typeof Accordion>;

export const Demo: Story = {
  args: {
    items: defaultItems,
    defaultValue: 'item-1',
    type: 'single',
    variant: 'list',
  },
};
