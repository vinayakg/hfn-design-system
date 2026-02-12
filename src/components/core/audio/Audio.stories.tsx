import type { Meta, StoryObj } from '@storybook/react';
import { Audio } from './index';
import Docs from './Audio.docs.mdx';

const meta: Meta<typeof Audio> = {
  title: 'Components/Audio',
  component: Audio,
  tags: ['autodocs'],
  parameters: { docs: { page: Docs } },
};

export default meta;

type Story = StoryObj<typeof Audio>;

export const Demo: Story = {
  args: {
    title: 'Demo Audio',
    src: '',
    displayOnModal: true,
    buttonText: 'Play Audio',
    audioRef: null,
  },
};
