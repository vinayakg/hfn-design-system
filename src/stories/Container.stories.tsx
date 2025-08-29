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

const wrapperStyle: React.CSSProperties = {
  background: '#fafafa',
  padding: '2rem',
};

const boxStyle: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #ddd',
  padding: '1rem',
  marginBottom: '1.5rem',
};

export const Variants: React.FC = () => (
  <div style={wrapperStyle}>
    <h1 className="hfn-h3">Container Classes</h1>
    <hr className="hr-h3" />
    <div className="hfn-container-sm" style={boxStyle}>
      <h4>hfn-container-sm</h4>
      <p>max-width: 640px</p>
    </div>

    <div className="hfn-container-md" style={boxStyle}>
      <h4>hfn-container-md</h4>
      <p>max-width: 768px</p>
    </div>

    <div className="hfn-container-lg" style={boxStyle}>
      <h4>hfn-container-lg</h4>
      <p>max-width: 1024px</p>
    </div>

    <div className="hfn-container-xl" style={boxStyle}>
      <h4>hfn-container-xl</h4>
      <p>max-width: 1280px</p>
    </div>
  </div>
);
