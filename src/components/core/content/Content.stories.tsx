import type { Meta, StoryObj } from '@storybook/react';
import { Content } from './index';
import ContentTemplate from './Content.docs.mdx';

const meta: Meta<typeof Content> = {
  title: 'Components/Content',
  component: Content,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: ContentTemplate,
    },
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['lg', 'sm', 'caption'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Content>;

export const Demo: Story = {
  args: {
    content:
      'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.',
    size: 'lg',
    isInverse: false,
    isDisable: false,
  },
};
