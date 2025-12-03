import React from 'react';
import { typographyHeadingData, typographyTextData } from '../data/typography';
import type { Meta, StoryFn } from '@storybook/react';
import TypographyBox from '@/components/demo/TypographyBox';
import { HFNIcon } from '@/components/core/icon';

const meta: Meta<typeof TypographyBox> = {
  title: 'Tokens/Typography',
  component: TypographyBox,
  argTypes: {
    className: {
      control: { type: 'text' },
      description: 'CSS class for typography (e.g. text-h1, text-body...)',
    },
    sample: {
      control: { type: 'text' },
      description: 'The text content to render',
    },
  },
};
export default meta;

// define a “template” story function that renders your component
const Template: StoryFn<typeof TypographyBox> = (args) => (
  <TypographyBox {...args} />
);

const boxStyle: React.CSSProperties = {
  marginBottom: 24,
  border: '1px #eee solid',
  borderRadius: 4,
  overflow: 'hidden',
};

// New styles for the two subsections
const sampleBoxStyle: React.CSSProperties = {
  background: '#f9f9f9',
  padding: 16,
  borderBottom: '1px solid #eee',
};

const detailBoxStyle: React.CSSProperties = {
  padding: 12,
};

type fontDetailsType = {
  fontWeight: number;
  fontSize: string;
  lineHeight: string;
};

const getFontDetail = (rowData: fontDetailsType, screen = '') => {
  return (
    <p style={{ marginTop: 6, fontSize: 14 }}>
      {screen || 'lg'} / Font Weight: {rowData.fontWeight} / Size:{' '}
      {rowData.fontSize} / Line Height: {rowData.lineHeight}
    </p>
  );
};

const copyClassName = (className: string) => {
  navigator.clipboard.writeText(className);
  alert('Class copied!');
  return true;
};

const defaultText = `Lorem Ipsum is simply dummy text of the printing and typesetting industry.`;

export const Headings = () => (
  <div>
    <h1 className="hfn-h4">Heading Classes</h1>
    <hr />
    {typographyHeadingData.map((row) => (
      <div key={row.token} style={boxStyle}>
        <div style={sampleBoxStyle} className={row.classList.title}>
          {row.title || defaultText}
        </div>

        <div style={detailBoxStyle} className="hfn-p-2">
          <p className="flex justify-start items-center">
            Class Name: <b>{row.classList.title}</b>
            <span
              className="hfn-ml-2 cursor-pointer hover:text-[var(--theme-color-primary)] transition-colors inline-flex items-center"
              onClick={() => {
                copyClassName(row.classList.title);
              }}
              title="Copy to clipboard"
            >
              <HFNIcon name="copy" color="currentColor" />
            </span>
          </p>
          {getFontDetail(row)}
          {row.md && getFontDetail(row.md as fontDetailsType, 'md')}
          {row.sm && getFontDetail(row.sm as fontDetailsType, 'sm')}
        </div>
      </div>
    ))}
  </div>
);

Headings.parameters = {
  controls: {
    disable: true,
  },
};

export const TextVariants = () => (
  <div>
    <h1 className="hfn-h4">Text Classes</h1>
    <hr />
    {typographyTextData.map((row) => (
      <div key={row.token} style={boxStyle}>
        <div style={sampleBoxStyle} className={row.classList.title}>
          <p>
            {row.title || defaultText}: Lorem Ipsum is simply dummy text of the
            printing and typesetting industry. …
          </p>
        </div>

        <div style={detailBoxStyle} className="hfn-p-2">
          <p
            style={{ marginTop: 6, fontSize: 14 }}
            className="flex justify-start items-center"
          >
            Class Name: <b>{row.classList.title}</b>
            <span
              className="hfn-ml-2 cursor-pointer hover:text-[var(--theme-color-primary)] transition-colors inline-flex items-center"
              onClick={() => {
                copyClassName(row.classList.title);
              }}
              title="Copy to clipboard"
            >
              <HFNIcon name="copy" color="currentColor" />
            </span>
          </p>
          {getFontDetail(row)}
          {row.md && getFontDetail(row.md as fontDetailsType, 'md')}
          {row.sm && getFontDetail(row.sm as fontDetailsType, 'sm')}
        </div>
      </div>
    ))}
  </div>
);

TextVariants.parameters = {
  controls: {
    disable: true,
  },
};

export const Demo = Template.bind({});
Demo.args = {
  className: 'hfn-h1',
  sample: 'Hello Storybook!',
};
