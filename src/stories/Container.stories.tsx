import { HFNIcon } from '@/components/core/icon';
import React from 'react';

export default {
  title: 'Layout/Container',
  parameters: {
    docs: {
      description: {
        component: `
The \`hfn-container\` class sets a responsive max-width and centers its content according to your Sass map:

\`\`\`scss
$breakpoints: (
  sm:  640px,
  md:  768px,
  lg: 1024px,
  xl: 1280px,
);
\`\`\`

You can also force the container to a specific breakpoint by appending one of these modifiers:

• \`hfn-container-sm\`  (max-width: 640px)  
• \`hfn-container-md\`  (max-width: 768px)  
• \`hfn-container-lg\`  (max-width: 1024px)  
• \`hfn-container-xl\`  (max-width: 1280px)  
        `,
      },
    },
  },
};

const boxStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #ddd',
  padding: '1rem',
  marginBottom: '1.5rem',
};

const copyClassName = (className: string) => {
  navigator.clipboard.writeText(className);
  alert('Class copied!');
  return true;
};

const renderCopyIcon = (className: string) => {
  return (
    <span
      className="hfn-ml-2 cursor-pointer hover:text-[var(--theme-color-primary)] transition-colors inline-flex items-center"
      onClick={() => {
        copyClassName(className);
      }}
      title="Copy to clipboard"
    >
      <HFNIcon name="copy" color="currentColor" />
    </span>
  );
};

export const Variants: React.FC = () => (
  <div>
    <h1 className="hfn-h4">Container Classes</h1>
    <hr />
    <div className="hfn-container-sm" style={boxStyle}>
      <h4>hfn-container-sm</h4>
      <p className="flex justify-start items-center">
        max-width: 640px {renderCopyIcon('hfn-container-sm')}
      </p>
    </div>

    <div className="hfn-container-md" style={boxStyle}>
      <h4>hfn-container-md</h4>
      <p className="flex justify-start items-center">
        max-width: 768px {renderCopyIcon('hfn-container-md')}
      </p>
    </div>

    <div className="hfn-container-lg" style={boxStyle}>
      <h4>hfn-container-lg</h4>
      <p className="flex justify-start items-center">
        max-width: 1024px {renderCopyIcon('hfn-container-lg')}
      </p>
    </div>

    <div className="hfn-container-xl" style={boxStyle}>
      <h4>hfn-container-xl</h4>
      <p className="flex justify-start items-center">
        max-width: 1280px {renderCopyIcon('hfn-container-xl')}
      </p>
    </div>
  </div>
);
