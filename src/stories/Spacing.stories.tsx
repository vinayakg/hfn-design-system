import { HFNIcon } from '@/components/core/icon';
import React from 'react';

export default {
  title: 'Layout/Spacing',
  parameters: {
    docs: {
      description: {
        component: `Utility classes for margin and padding. Supports responsive breakpoints, e.g. hfn-px-4 md:hfn-px-8 lg:hfn-px-12`,
      },
    },
  },
};

// 1) YOUR SINGLE SOURCE-OF-TRUTH SPACING MAP
const spacing: Record<number, string> = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
  32: '128px',
  40: '160px',
  48: '192px',
  56: '224px',
  64: '256px',
};

const SIZES = Object.keys(spacing)
  .map(Number)
  .sort((a, b) => a - b);

// 2) DEMO-ROW
interface DemoRowProps {
  className: string;
  value: string;
  onCopy: () => void;
}

const DemoRow: React.FC<DemoRowProps> = ({ className, value, onCopy }) => (
  <tr>
    <td className="px-4 py-3">{className}</td>
    <td className="px-4 py-3">{value}</td>
    <td className="px-4 py-3 text-center">
      <span
        className="cursor-pointer inline-flex"
        onClick={onCopy}
        title="Copy to clipboard"
      >
        <HFNIcon name="copy" color="#6f6f6f" size={14} />
      </span>
    </td>
  </tr>
);

// 3) COPY HELPER
const copyClassName = (className: string) => {
  navigator.clipboard.writeText(className);
  return true;
};

// 4) SPACING TABLE
interface SpacingTableProps {
  title: string;
  prefix: string;
}

const SpacingTable: React.FC<SpacingTableProps> = ({ title, prefix }) => {
  return (
    <>
      <h3 className="hfn-grid-col-12 hfn-h4 hfn-mt-10">{title}</h3>
      <hr className="hfn-grid-col-12" />
      <p className="hfn-grid-col-12  hfn-mt-10">
        Utility classes for padding. Supports responsive breakpoints, e.g (
        {`hfn-${prefix}-4 md:hfn-${prefix}-8`})
      </p>
      <div className="hfn-grid-col-9 rounded-t-lg border-collapse border border-[#D1D1D1] text-sm">
        <table className="min-w-full table-auto ">
          <thead>
            <tr className="bg-[#e8e8e9]">
              <th className="px-4 py-3 text-left border-b border-[#D1D1D1]">
                <span className="font-semibold text-[#454950]">Class Name</span>
              </th>
              <th className="px-4 py-3 text-left border-b border-[#D1D1D1]">
                <span className="font-semibold text-[#454950]">Value</span>
              </th>
              <th className="px-4 py-3 text-center border-b border-[#D1D1D1]">
                <span className="font-semibold text-[#454950]">Copy</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D1D1D1]">
            {SIZES.map((s) => {
              const className = `hfn-${prefix}-${s}`;
              const value = spacing[s];
              return (
                <DemoRow
                  key={className}
                  className={className}
                  value={value}
                  onCopy={() => copyClassName(className)}
                />
              );
            })}
            {prefix.startsWith('m') && (
              <DemoRow
                key={`hfn-${prefix}-auto`}
                className={`hfn-${prefix}-auto`}
                value="auto"
                onCopy={() => copyClassName(`hfn-${prefix}-auto`)}
              />
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

// 5) MARGIN STORY
export const Margins: React.FC = () => (
  <div className="hfn-container-grid">
    <div className="hfn-row">
      <SpacingTable title="Margin Classes (all sides)" prefix="m" />
      <SpacingTable title="Margin-X Classes (left & right)" prefix="mx" />
      <SpacingTable title="Margin-Y Classes (top & bottom)" prefix="my" />
      <SpacingTable title="Margin-Top Classes" prefix="mt" />
      <SpacingTable title="Margin-Right Classes" prefix="mr" />
      <SpacingTable title="Margin-Bottom Classes" prefix="mb" />
      <SpacingTable title="Margin-Left Classes" prefix="ml" />
    </div>
  </div>
);

// 6) PADDING STORY
export const Paddings: React.FC = () => (
  <div className="hfn-container-grid">
    <div className="hfn-row">
      <SpacingTable title="Padding Classes (all sides)" prefix="p" />
      <SpacingTable title="Padding-X Classes (left & right)" prefix="px" />
      <SpacingTable title="Padding-Y Classes (top & bottom)" prefix="py" />
      <SpacingTable title="Padding-Top Classes" prefix="pt" />
      <SpacingTable title="Padding-Right Classes" prefix="pr" />
      <SpacingTable title="Padding-Bottom Classes" prefix="pb" />
      <SpacingTable title="Padding-Left Classes" prefix="pl" />
    </div>
  </div>
);
