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
      <div className="hfn-row">
        <div className="grid-col-12 grid-col-md-6 grid-col-lg-6 hfn-p-4 hfn-bg-blue-P50">
          Grid 1
        </div>
        <div className="grid-col-12 grid-col-md-6 grid-col-lg-6 hfn-p-4 hfn-bg-blue-P75">
          Grid 2
        </div>
        <div className="grid-col-12 grid-col-md-4 grid-col-lg-4 hfn-p-4 hfn-bg-blue-P100">
          Grid 3
        </div>
        <div className="grid-col-12 grid-col-md-4 grid-col-lg-4 hfn-p-4 hfn-bg-blue-P200">
          Grid 4
        </div>
        <div className="grid-col-12 grid-col-md-4 grid-col-lg-4 hfn-p-4 hfn-bg-blue-P300">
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
      <div className="hfn-row">
        <div className="col-12 col-md-6 col-lg-6 hfn-p-4 hfn-bg-burgundy-S100">
          Flex 1
        </div>
        <div className="col-12 col-md-6 col-lg-6 hfn-p-4 hfn-bg-burgundy-S200">
          Flex 2
        </div>
      </div>
    </div>
  ),
};
