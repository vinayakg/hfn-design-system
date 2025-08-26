// src/stories/Typography.stories.tsx

import React, { useState } from 'react';
import type { Meta } from '@storybook/react';
import {
  typographyHeadingData,
  TypographyRow,
  typographyTextData,
} from '../data/typography';

export default {
  title: 'Tokens/Typography',
  parameters: { layout: 'padded' },
} as Meta;

const boxStyle: React.CSSProperties = {
  marginBottom: 24,
  padding: 12,
  border: '1px #eee solid',
  borderRadius: 4,
};

type fontDetailsType = {
  fontWeight: number;
  fontSize: string;
  lineHeight: string;
};

const getFontDetail = (rowData: fontDetailsType, screen = '') => {
  return (
    <p style={{ marginTop: 6, fontSize: 12 }}>
      {screen || 'lg'} / Font Weight: {rowData.fontWeight} / Size:{' '}
      {rowData.fontSize} / Line Height: {rowData.lineHeight}
    </p>
  );
};

export const Headings = () => (
  <div style={{ padding: 20 }}>
    <h1 className="hfn-h3">Heading Tokens</h1>
    {typographyHeadingData.map((row) => (
      <div key={row.token} style={boxStyle}>
        <div className={row.classList.title}>{row.title}</div>
        <div className="hfn-p-2">
          <p>
            Class Name: <b>{row.classList.title}</b>
          </p>
          {getFontDetail(row)}
          {row.md && getFontDetail(row.md as fontDetailsType, 'md')}
          {row.sm && getFontDetail(row.sm as fontDetailsType, 'sm')}
        </div>
      </div>
    ))}
  </div>
);

export const TextVariants = () => (
  <div style={{ padding: 20 }}>
    <h1 className="hfn-h3">Text Tokens</h1>
    {typographyTextData.map((row) => (
      <div key={row.token} style={boxStyle}>
        <div className={row.classList.title}>{row.title}</div>
        <div className="hfn-p-2">
          <p style={{ marginTop: 6, fontSize: 12 }}>
            Class Name: <b>{row.classList.title}</b>
          </p>
          {getFontDetail(row)}
          {row.md && getFontDetail(row.md as fontDetailsType, 'md')}
          {row.sm && getFontDetail(row.sm as fontDetailsType, 'sm')}
        </div>
      </div>
    ))}
  </div>
);

export const Demo: React.FC = () => {
  // Heading state
  const [selectedHeadingToken, setSelectedHeadingToken] = useState(
    typographyHeadingData[0].token
  );
  const [headingContent, setHeadingContent] = useState(
    'Lorem Ipsum is simply dummy text of the printing'
  );

  // Text state
  const [selectedTextToken, setSelectedTextToken] = useState(
    typographyTextData[0].token
  );
  const [bodyContent, setBodyContent] = useState(
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  );

  const headingRow = typographyHeadingData.find(
    (r) => r.token === selectedHeadingToken
  ) as TypographyRow;
  const textRow = typographyTextData.find(
    (r) => r.token === selectedTextToken
  ) as TypographyRow;

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <section style={{ marginBottom: 48 }}>
        <h2 className="hfn-h3">Heading Variants</h2>
        <hr
          style={{
            width: '100%',
            border: 'none',
            borderTop: '1px solid #e0e0e0',
            margin: '16px 0 24px',
          }}
        />
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <label htmlFor="heading-variant">Variant:</label>
          <select
            id="heading-variant"
            value={selectedHeadingToken}
            onChange={(e) => setSelectedHeadingToken(e.target.value)}
          >
            {typographyHeadingData.map((row) => (
              <option key={row.token} value={row.token}>
                {row.classList.title}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: 12 }}>
          <label htmlFor="heading-text">Text:</label>
          <input
            id="heading-text"
            type="text"
            value={headingContent}
            onChange={(e) => setHeadingContent(e.target.value)}
            style={{ width: '100%', padding: 8, fontSize: 14 }}
          />
        </div>

        <div
          style={{
            marginTop: 24,
            padding: 16,
            border: '1px solid #ddd',
            borderRadius: 4,
          }}
        >
          <div className={headingRow.classList.title}>{headingContent}</div>
          <small style={{ color: '#555' }}>
            token: <code>{headingRow.token}</code> | class:{' '}
            <code>{headingRow.classList.title}</code> | weight:{' '}
            {headingRow.fontWeight} | size: {headingRow.fontSize} | line‐height:{' '}
            {headingRow.lineHeight}
          </small>
        </div>
      </section>

      <section>
        <h2 className="hfn-h3">Text Variants</h2>
        <hr
          style={{
            width: '100%',
            border: 'none',
            borderTop: '1px solid #e0e0e0',
            margin: '16px 0 24px',
          }}
        />
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <label htmlFor="text-variant">Variant:</label>
          <select
            id="text-variant"
            value={selectedTextToken}
            onChange={(e) => setSelectedTextToken(e.target.value)}
          >
            {typographyTextData.map((row) => (
              <option key={row.token} value={row.token}>
                {row.classList.title}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: 12 }}>
          <label htmlFor="body-text">Text:</label>
          <textarea
            id="body-text"
            rows={4}
            value={bodyContent}
            onChange={(e) => setBodyContent(e.target.value)}
            style={{ width: '100%', padding: 8, fontSize: 14 }}
          />
        </div>

        <div
          style={{
            marginTop: 24,
            padding: 16,
            border: '1px solid #ddd',
            borderRadius: 4,
          }}
        >
          <p className={textRow.classList.title}>{bodyContent}</p>
          <small style={{ color: '#555' }}>
            token: <code>{textRow.token}</code> | class:{' '}
            <code>{textRow.classList.title}</code> | weight:{' '}
            {textRow.fontWeight} | size: {textRow.fontSize} | line‐height:{' '}
            {textRow.lineHeight}
          </small>
        </div>
      </section>
    </div>
  );
};
