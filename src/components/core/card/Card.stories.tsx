// src/components/core/card/Card.stories.tsx
import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Card, CardProps } from './index';
import CardsTemplate from './Card.stories.mdx';

const meta: Meta<CardProps> = {
  title: 'Components/Card',
  component: Card,
  // constrain width for demo
  render: (args) => (
    <div style={{ width: 362, margin: '0 auto' }}>
      <Card {...args} />
    </div>
  ),
  argTypes: {
    width: {
      control: 'text',
      description: 'Card width (px, %, rem, etc.)',
    },
    contentPosition: {
      control: { type: 'select' },
      options: ['top', 'left', 'right', 'bottom'],
      description: 'Position of the content block relative to the image',
    },
    imagePosition: {
      control: { type: 'select' },
      options: ['top', 'middle', 'bottom'],
      description: 'Position of the image block',
    },
    imageSrc: { control: 'text' },
    imageAlt: { control: 'text' },
    imageHeight: {
      control: 'text',
      description: 'Height of the image (px)',
    },
    overlays: { control: 'object' },
    overlayIcons: { control: 'object' },
    title: { control: 'text' },
    rating: { control: { type: 'number', min: 0, max: 5, step: 0.1 } },
    actions: { control: 'object' },
    description: { control: 'text' },
    // hide native html props
    className: { control: 'text' },
    imageWrapperClass: { control: 'text' },
    cardContentClassName: { control: 'text' },
    showProfileIcon: {
      control: 'boolean',
      description: 'When true, shows the profile/quote icon on the card image.',
    },
    showShadow: {
      control: 'boolean',
      description:
        'When true, applies hfn-shadow-z8. Set to false to remove card shadow. Default true.',
    },
    moreContent: {
      control: false,
      description:
        'Additional React node rendered below description and actions.',
    },
  },
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: CardsTemplate,
    },
  },
};

export default meta;
type Story = StoryObj<CardProps>;

export const Demo: Story = {
  args: {
    width: '360px',
    contentPosition: 'bottom',
    imageSrc:
      'https://cdn-prod.heartfulness.org/ancillary-assets/hisa_0c650f8a2e_0f0a7d4190.png',
    imageAlt: 'Scenic landscape',
    className: 'hfn-p-4',
    overlays: [
      {
        content: (
          <div className="hfn-p-2">
            <h4 className="hfn-h4 hfn-mb-2">Live Preview Mode</h4>
            <p>
              Through simple meditation, Heartfulness helps you find balance,
            </p>
          </div>
        ),
        position: 'bottom-full',
        bgClassName: 'bg-black bg-black/60',
        textClassName: 'text-white text-sm p-2',
        className: 'rounded-b-md',
      },
    ],
    overlayIcons: [
      {
        name: 'heart',
        position: 'top-right',
        size: 20,
        colorClassName: '#fff',
        bgClassName: 'bg-red-500',
        shapeClassName: '',
        onClick: () => {},
        className: 'shadow-lg cursor-pointer z-10',
      },
      {
        name: 'bookmark',
        position: 'top-right',
        size: 20,
        colorClassName: '#fff',
        onClick: () => {},
        shapeClassName: '',
        bgClassName: 'bg-red-500',
        className: 'shadow-lg',
      },
    ],
    title: 'Full Featured Card',
    rating: 4.3,
    actions: [
      {
        name: 'edit',
        size: 20,
        colorClassName: 'text-gray-600',
        onClick: () => {},
      },
      {
        name: 'share',
        size: 20,
        colorClassName: 'text-gray-600',
        onClick: () => {},
      },
    ],
    description: (
      <p>
        This example brings together everything: a full-width bottom overlay,
        corner icons, a title + rating, action buttons, and a detailed
        description.
      </p>
    ),
    showProfileIcon: false,
    showShadow: true,
  },
};
