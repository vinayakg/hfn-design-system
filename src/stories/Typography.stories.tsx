import React from 'react';
import { typographyHeadingData, typographyTextData } from '../data/typography';
import type { Meta, StoryFn } from '@storybook/react';
import TypographyBox from '@/components/demo/TypographyBox';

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

const defaultText = `Lorem Ipsum is simply dummy text of the printing and typesetting industry.`;

export const Headings = () => (
  <div style={{ padding: 20 }}>
    <h1 className="hfn-h3">Heading Classes</h1>
    <hr className="hr-h3" />
    {typographyHeadingData.map((row) => (
      <div key={row.token} style={boxStyle}>
        <div className={row.classList.title}>{row.title || defaultText}</div>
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

Headings.parameters = {
  controls: {
    disable: true,
  },
};

export const TextVariants = () => (
  <div style={{ padding: 20 }}>
    <h1 className="hfn-h3">Text Classes</h1>
    <hr className="hr-h3" />
    {typographyTextData.map((row) => (
      <div key={row.token} style={boxStyle}>
        <div className={row.classList.title}>{row.title || defaultText}</div>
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
