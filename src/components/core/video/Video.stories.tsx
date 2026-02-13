import type { Meta, StoryObj } from '@storybook/react';
import { Video } from './index';
import Docs from './Video.docs.mdx';

const meta: Meta<typeof Video> = {
  title: 'Components/Video',
  component: Video,
  tags: ['autodocs'],
  parameters: { docs: { page: Docs } },
};

export default meta;

type Story = StoryObj<typeof Video>;

export const Demo: Story = {
  args: {
    displayType: 'button',
    thumbnailsUrl: 'https://picsum.photos/seed/picsum/400/200',
    buttonText: 'Play Video',
    videoTitle: 'Youtube Video',
    videoType: 'youtube',
    src: 'rFXk8hiJHow',
    videoRef: null,
    modalHeaderIcon: null,
  },
  render: (args) => <Video {...args} />,
};

export const Vimeo: Story = {
  args: {
    displayType: 'thumbnails',
    thumbnailsUrl: 'https://picsum.photos/seed/picsum/400/200',
    videoTitle: 'Vimeo Video',
    videoType: 'vimeo',
    src: '336812686',
    videoRef: null,
    modalHeaderIcon: null,
  },
  render: (args) => <Video {...args} />,
};
