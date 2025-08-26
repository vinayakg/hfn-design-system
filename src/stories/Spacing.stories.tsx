// src/stories/Spacing.stories.tsx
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

const DemoBox: React.FC<DemoBoxProps> = ({ step, className = '', ...rest }) => {
  const label = spacing[step];
  return (
    <div
      className="grid-col-4 grid-col-md-3 grid-col-lg-3 hfn-bg-blue-P50 hfn-p-2 text-center"
      {...rest}
    >
      <span>
        {className} — ({label})
      </span>
    </div>
  );
};

// 5) MARGIN STORY
export const Margins: React.FC = () => (
  <div className="hfn-container-grid">
    <div className="hfn-row">
      {/* all sides */}
      <h3 className="grid-col-12 hfn-h3">
        Margin (all sides) – <code>hfn-m-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`m-${s}`} step={s} className={`hfn-m-${s}`} />
      ))}

      {/* x axis */}
      <h3 className="grid-col-12 hfn-h3">
        Margin-X (left + right) – <code>hfn-mx-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`mx-${s}`} step={s} className={`hfn-mx-${s}`} />
      ))}

      {/* y axis */}
      <h3 className="grid-col-12 hfn-h3">
        Margin-Y (top + bottom) – <code>hfn-my-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`my-${s}`} step={s} className={`hfn-my-${s}`} />
      ))}

      {/* single sides */}
      <h3 className="grid-col-12 hfn-h3">
        Margin-Top – <code>hfn-mt-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`mt-${s}`} step={s} className={`hfn-mt-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h3">
        Margin-Right – <code>hfn-mr-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`mr-${s}`} step={s} className={`hfn-mr-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h3">
        Margin-Bottom – <code>hfn-mb-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`mb-${s}`} step={s} className={`hfn-mb-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h3">
        Margin-Left – <code>hfn-ml-[step]</code>
      </h3>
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
      <h3 className="grid-col-12 hfn-h3">
        Padding (all sides) – <code>hfn-p-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`p-${s}`} step={s} className={`hfn-p-${s}`} />
      ))}

      {/* x axis */}
      <h3 className="grid-col-12 hfn-h3">
        Padding-X (left + right) – <code>hfn-px-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`px-${s}`} step={s} className={`hfn-px-${s}`} />
      ))}

      {/* y axis */}
      <h3 className="grid-col-12 hfn-h3">
        Padding-Y (top + bottom) – <code>hfn-py-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`py-${s}`} step={s} className={`hfn-py-${s}`} />
      ))}

      {/* single sides */}
      <h3 className="grid-col-12 hfn-h3">
        Padding-Top – <code>hfn-pt-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`pt-${s}`} step={s} className={`hfn-pt-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h3">
        Padding-Right – <code>hfn-pr-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`pr-${s}`} step={s} className={`hfn-pr-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h3">
        Padding-Bottom – <code>hfn-pb-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`pb-${s}`} step={s} className={`hfn-pb-${s}`} />
      ))}

      <h3 className="grid-col-12 hfn-h3">
        Padding-Left – <code>hfn-pl-[step]</code>
      </h3>
      <hr className="grid-col-12" />
      {SIZES.map((s) => (
        <DemoBox key={`pl-${s}`} step={s} className={`hfn-pl-${s}`} />
      ))}
    </div>
  </div>
);
