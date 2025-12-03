import React from 'react';
import { Meta } from '@storybook/react';
import { HFNIcon } from '@/components/core/icon';

export default {
  title: 'Tokens/Shadows',
} as Meta;

const variants = ['z1', 'z8', 'z12', 'z16', 'z20', 'z24'];

export const AllShadows: React.FC = () => (
  <>
    <h1 className="hfn-h4">Shadows Classes</h1>
    <hr />
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
        gap: '1rem',
        padding: '1rem',
      }}
    >
      {variants.map((key) => (
        <div key={key} style={{ textAlign: 'center' }}>
          <div
            className={`hfn-shadow-${key}`}
            style={{
              width: '100px',
              height: '100px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {key}
          </div>
          <div className="hfn-mt-4 flex items-center">
            <span>hfn-shadow-{key}</span>
            <span
              className="hfn-ml-2 cursor-pointer hover:text-[var(--theme-color-primary)] transition-colors inline-flex items-center"
              onClick={() => {
                navigator.clipboard.writeText(`hfn-shadow-${key}`);
                alert('Class copied!');
              }}
              title="Copy to clipboard"
            >
              <HFNIcon name="copy" color="currentColor" />
            </span>
          </div>
        </div>
      ))}
    </div>
  </>
);
