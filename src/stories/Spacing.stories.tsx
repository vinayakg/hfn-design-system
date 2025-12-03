// src/stories/Spacing.stories.tsx
import { HFNIcon } from '@/components/core/icon';
import React from 'react';

export default {
  title: 'Layout/Spacing',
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

// 2) DEMO-BOX WITH LABEL
interface DemoBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  step: number;
}

const copyClassName = (className: string) => {
  navigator.clipboard.writeText(className);
  alert('Class copied!');
  return true;
};

const renderCopyIcon = (className: string) => {
  return (
    <span
      className="hfn-ml-2 cursor-pointer hover:text-[var(--theme-color-primary)] transition-colors flex justify-end"
      onClick={() => {
        copyClassName(className);
      }}
      title="Copy to clipboard"
    >
      <HFNIcon name="copy" color="currentColor" />
    </span>
  );
};

const DemoBox: React.FC<DemoBoxProps> = ({ className = '', ...rest }) => {
  return (
    <div
      className="grid-col-4 grid-col-md-3 grid-col-lg-3 hfn-bg-blue-P50 hfn-p-2 flex justify-between items-center"
      {...rest}
    >
      <span>
        {className} ({rest?.step * 4}px)
      </span>
      {renderCopyIcon(className)}
    </div>
  );
};

// 5) MARGIN STORY
export const Margins: React.FC = () => (
  <div className="hfn-container-grid">
    <div className="hfn-row">
      {/* all sides */}
      <h3 className="grid-col-12 hfn-h4">Margin Classes (all sides)</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`m-${s}`} step={s} className={`hfn-m-${s}`} />
      ))}

      {/* x axis */}
      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">
        Margin-X Classes (left + right)
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`mx-${s}`} step={s} className={`hfn-mx-${s}`} />
      ))}

      {/* y axis */}
      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">
        Margin-Y Classes (top + bottom)
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`my-${s}`} step={s} className={`hfn-my-${s}`} />
      ))}

      {/* single sides */}
      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">Margin-Top Classes</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`mt-${s}`} step={s} className={`hfn-mt-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">Margin-Right Classes</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`mr-${s}`} step={s} className={`hfn-mr-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">Margin-Bottom Classes</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`mb-${s}`} step={s} className={`hfn-mb-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">Margin-Left Classes</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`ml-${s}`} step={s} className={`hfn-ml-${s}`} />
      ))}
    </div>
  </div>
);

// 6) PADDING STORY
export const Paddings: React.FC = () => (
  <div className="hfn-container-grid">
    <div className="hfn-row">
      {/* all sides */}
      <h3 className="grid-col-12 hfn-h4">Padding Classes (all sides)</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`p-${s}`} step={s} className={`hfn-p-${s}`} />
      ))}

      {/* x axis */}
      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">
        Padding-X Classes (left + right)
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`px-${s}`} step={s} className={`hfn-px-${s}`} />
      ))}

      {/* y axis */}
      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">
        Padding-Y Classes (top + bottom)
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`py-${s}`} step={s} className={`hfn-py-${s}`} />
      ))}

      {/* single sides */}
      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">Padding-Top Classes</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`pt-${s}`} step={s} className={`hfn-pt-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">Padding-Right Classes</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`pr-${s}`} step={s} className={`hfn-pr-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">Padding-Bottom Classes</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`pb-${s}`} step={s} className={`hfn-pb-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h4 hfn-mt-10">Padding-Left Classes</h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`pl-${s}`} step={s} className={`hfn-pl-${s}`} />
      ))}
    </div>
  </div>
);
