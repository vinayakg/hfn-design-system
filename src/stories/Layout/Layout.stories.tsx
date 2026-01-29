import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import LayoutDocs from './Layout.docs.mdx';

/** the true shape of your story args */
interface LayoutPlaygroundProps {
  useGrid: boolean;
  columns: number[];
  paddings: number[];
  bgShades: string[];
}

const meta: Meta<LayoutPlaygroundProps> = {
  title: 'Layout/Grid',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      page: LayoutDocs,
    },
  },
  argTypes: {
    useGrid: {
      name: 'Display Mode',
      options: ['flex', 'grid'],
      mapping: { flex: false, grid: true },
      control: { type: 'radio' },
    },
    columns: {
      control: { type: 'object' },
    },
    paddings: {
      table: { disable: true },
    },
    bgShades: {
      table: { disable: true },
    },
  },
};

export default meta;

type Story = StoryObj<LayoutPlaygroundProps>;

export const Demo: Story = {
  name: 'Demo',
  args: {
    useGrid: true,
    columns: [6, 6, 4, 4, 4],
    paddings: [4, 4, 4, 4, 4],
    bgShades: ['blue-P50', 'blue-P75', 'blue-P100', 'blue-P200', 'blue-P300'],
  },
  render: ({ useGrid, columns, paddings, bgShades }) => {
    const containerClass = useGrid
      ? 'hfn-container-grid'
      : 'hfn-container-flex';
    const baseCol = useGrid
      ? 'hfn-grid-col-12 hfn-grid-col-md-'
      : 'hfn-col-12 hfn-col-md-';

    return (
      <div className={containerClass}>
        <div className="hfn-row">
          {columns.map((colSize, idx) => {
            const pad = paddings[idx % paddings.length];
            const bg = bgShades[idx % bgShades.length];
            const className = [
              `${baseCol}${colSize}`,
              `hfn-p-${pad}`,
              `hfn-bg-${bg}`,
            ].join(' ');
            return (
              <div key={idx} className={className}>
                Item {idx + 1}
              </div>
            );
          })}
        </div>
      </div>
    );
  },
};
