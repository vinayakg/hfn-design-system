import type { Meta, StoryObj } from '@storybook/react';
import { Textarea, TextareaProps } from './index';
import DocsPage from './Textarea.docs.mdx';

const meta: Meta<TextareaProps> = {
  title: 'Elements/Textarea',
  component: Textarea,
  tags: ['autodocs'], // turn on ts‐based inference
  parameters: {
    docs: {
      page: DocsPage, // point at our custom MDX file
    },
  },
  argTypes: {
    wrapperClassName: {
      control: 'text',
      description: 'Wrapper CSS class',
    },
    className: {
      control: 'text',
      description: 'Additional textarea CSS class',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    defaultValue: {
      control: 'text',
    },
    // you can add more controls here for any of the other ShadcnTextareaProps
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

// a simple playground
export const Playground: Story = {
  args: {
    placeholder: 'Type something here…',
    rows: 6,
  },
};
