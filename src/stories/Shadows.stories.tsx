import React from 'react';
import { Meta } from '@storybook/react';

export default {
  title: 'Tokens/Shadows',
} as Meta;

const variants = ['z1', 'z8', 'z12', 'z16', 'z20', 'z24'];

export const AllShadows: React.FC = () => (
  <>
    <h1 className="hfn-h4">Shadows Classes</h1>
    <hr className="title-br" />
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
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
          <p className="hfn-mt-4">hfn-shadow-{key}</p>
        </div>
      ))}
    </div>
  </>
);
