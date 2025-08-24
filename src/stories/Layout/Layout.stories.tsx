// src/components/layout/Layout.stories.tsx

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Layout/Grid',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj;

// ---------- ✅ Grid Layout Example ----------
export const GridLayout: Story = {
  name: 'Grid Layout',
  render: () => (
    <div className="hfn-container-grid">
      <div className="row">
        <div className="grid-col-12 grid-col-md-6 grid-col-lg-6 p-4 bg-red-200">
          Grid 1
        </div>
        <div className="grid-col-12 grid-col-md-6 grid-col-lg-6 p-4 bg-red-300">
          Grid 2
        </div>
        <div className="grid-col-12 grid-col-md-4 grid-col-lg-4 p-4 bg-red-300">
          Grid 3
        </div>
        <div className="grid-col-12 grid-col-md-4 grid-col-lg-4 p-4 bg-red-300">
          Grid 4
        </div>
        <div className="grid-col-12 grid-col-md-4 grid-col-lg-4 p-4 bg-red-300">
          Grid 5
        </div>
      </div>
    </div>
  ),
};

// ---------- ✅ Flex Layout Example ----------
export const FlexLayout: Story = {
  name: 'Flex Layout',
  render: () => (
    <div className="hfn-container-flex">
      <div className="row">
        <div className="col-12 col-md-6 col-lg-6 p-4 bg-blue-200">Flex 1</div>
        <div className="col-12 col-md-6 col-lg-6 p-4 bg-green-200">Flex 2</div>
      </div>
    </div>
  ),
};
