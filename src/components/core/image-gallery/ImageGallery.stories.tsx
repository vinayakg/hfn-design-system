import type { Meta, StoryObj } from '@storybook/react';
import { ImageGallery } from './index';
import ImageGalleryTemplate from './ImageGallery.docs.mdx';

const meta: Meta<typeof ImageGallery> = {
  title: 'Components/ImageGallery',
  component: ImageGallery,
  tags: ['autodocs'],
  parameters: {
    docs: { page: ImageGalleryTemplate },
  },
};

export default meta;

type Story = StoryObj<typeof ImageGallery>;

const mockGallery = [
  {
    id: 1,
    url: 'https://cdn-staging-static.heartfulnessmagazine.com/Screenshot_2025_10_28_121727_1_0b734292d6.png',
    name: 'Gallery Image 1',
  },
  {
    id: 2,
    url: 'https://cdn-staging-static.heartfulnessmagazine.com/gallery_2_9bb08830d1.png',
    name: 'Gallery Image 2',
  },
  {
    id: 3,
    url: 'https://cdn-staging-static.heartfulnessmagazine.com/gallery_3_4aa9c17ac7.png',
    name: 'Gallery Image 3',
  },
  {
    id: 4,
    url: 'https://cdn-staging-static.heartfulnessmagazine.com/gallery_3_4aa9c17ac7.png',
    name: 'Gallery Image 3',
  },
  {
    id: 5,
    url: 'https://cdn-staging-static.heartfulnessmagazine.com/gallery_4_fe4f559ec4.png',
    name: 'Gallery Image 5',
  },
  {
    id: 6,
    url: 'https://cdn-staging-static.heartfulnessmagazine.com/gallery_1_179ca573fe.png',
    name: 'Gallery Image 6',
  },
  {
    id: 7,
    url: 'https://cdn-staging-static.heartfulnessmagazine.com/Daaji_1_711a40bd94.png',
    name: 'Gallery Image 7',
  },
];

export const Demo: Story = {
  args: {
    gallery: mockGallery,
    visibleCount: 5,
    onClickRemainingImages: () => {},
    onClickImage: () => {},
  },
};
