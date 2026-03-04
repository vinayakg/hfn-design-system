import type { Meta, StoryObj } from '@storybook/react';
import { Image } from './index';
import ImageTemplate from './Image.docs.mdx';

const meta: Meta<typeof Image> = {
  title: 'Components/Image',
  component: Image,
  tags: ['autodocs'],
  parameters: {
    docs: { page: ImageTemplate },
  },
};

export default meta;

type Story = StoryObj<typeof Image>;

export const Demo: Story = {
  args: {
    src: 'https://cdn-staging-static.heartfulnessmagazine.com/Screenshot_2025_10_28_121727_1_0b734292d6.png',
    alt: 'Image',
  },
  render: (args) => <Image {...args} />,
};
