import React from 'react';
import { typographyHeadingData, typographyTextData } from '../data/typography';
import type { Meta, StoryFn } from '@storybook/react';
import TypographyBox from '@/components/demo/TypographyBox';
import { HFNIcon } from '@/components/core/icon';
import { HFNDataTable } from '@/components/core/data-table';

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
  return true;
};

const defaultText = `Lorem Ipsum is simply dummy text of the printing and typesetting industry.`;

const columns = [
  {
    field: 'textStyle',
    header: 'Text Style',
    body: (rowData) => {
      return (
        <div className={`${rowData?.className}`}>{rowData?.textStyle}</div>
      );
    },
  },
  {
    field: 'className',
    header: 'Class',
    body: (rowData) => {
      return (
        <>
          {rowData?.className}{' '}
          <span
            className="hfn-ml-2 cursor-pointer transition-colors inline-flex items-center"
            onClick={() => {
              copyClassName(rowData?.className);
            }}
            title="Copy to clipboard"
          >
            <HFNIcon name="copy" color="#6f6f6f" size={14} />
          </span>
        </>
      );
    },
  },
  {
    field: 'description',
    header: 'Description',
    body: (rowData) => {
      return <div className="w-[200px]">{rowData?.description}</div>;
    },
  },
];
const typographyTableData = [
  {
    textStyle: 'Sample Text',
    className: 'hfn-h1',
    description: (
      <div>
        Used for prominent page titles that represent
        <br />
        the main topic or purpose of the page.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-h2',
    description: (
      <div>
        Typically used for key section headings that
        <br />
        introduce major content areas within a page.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-h3',
    description: (
      <div>
        Used for organizing related information within
        <br />
        sections and improving content readability.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-h4',
    description: (
      <div>
        Suitable for highlighting smaller content blocks
        <br />
        such as feature headings or grouped information.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-h5',
    description: (
      <div>
        Often used for titles in components like cards,
        <br />
        panels, or smaller UI modules.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-h6',
    description: (
      <div>
        Used for subtle headings, labels, or supporting
        <br />
        text within compact interface elements.
      </div>
    ),
  },
];

const dataTable = (tableData, title) => {
  return (
    <HFNDataTable
      options={{
        staticData: tableData,
        responsive: true,
        enableCardsView: true,
        layout: 'list',
        columns,
        toolBarBtnOptions: {
          title,
          showTabs: false,
          tabs: undefined,
          tabSelectionParam: '',
          enableSearch: false,
          searchPlaceholder: '',
          enableFilter: false,
          showLayoutToggle: false,
          rightBtnsOptions: [],
        },
      }}
    />
  );
};

export const Headings = () => {
  return (
    <>
      {dataTable(typographyTableData, 'Headings')}
      <div className="hfn-mt-8">
        <h1 className="hfn-h4">Heading Classes</h1>
        <hr />
        {typographyHeadingData.map((row) => (
          <div key={row.token} style={boxStyle}>
            <div style={sampleBoxStyle} className={row.classList.title}>
              {row.title || defaultText}
            </div>

            <div style={detailBoxStyle} className="hfn-p-2">
              <p className="flex justify-start items-center text-sm">
                Class Name:&nbsp;<b>{row.classList.title}</b>
                <span
                  className="hfn-ml-2 cursor-pointer transition-colors inline-flex items-center"
                  onClick={() => {
                    copyClassName(row.classList.title);
                  }}
                  title="Copy to clipboard"
                >
                  <HFNIcon name="copy" color="#6f6f6f" size={14} />
                </span>
              </p>
              {getFontDetail(row)}
              {row.md && getFontDetail(row.md as fontDetailsType, 'md')}
              {row.sm && getFontDetail(row.sm as fontDetailsType, 'sm')}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

Headings.parameters = {
  controls: {
    disable: true,
  },
};

const textVariantsTableData = [
  {
    textStyle: 'Sample Text',
    className: 'hfn-title-lg',
    description: (
      <div>
        Large sub-heading style used for section titles
        <br />
        or prominent sub-titles within a page to
        <br />
        structure content clearly.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-title-md',
    description: (
      <div>
        Medium sub-heading style used for smaller
        <br />
        section titles or supporting headings to
        <br />
        organize content hierarchy.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-display-1',
    description: (
      <div>
        Primary display text used within content areas
        <br />
        (paragraphs) to highlight key information
        <br />
        or important messages.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-display-2',
    description: (
      <div>
        Secondary display text used in body content
        <br />
        to emphasize important statements or
        <br />
        supporting highlights.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-display-3',
    description: (
      <div>
        Compact display text used within content
        <br />
        to draw attention to smaller but
        <br />
        meaningful information.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-display-4',
    description: (
      <div>
        Subtle display text used in content areas
        <br />
        for low emphasis highlights within
        <br />
        paragraphs or components.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-caption',
    description: (
      <div>
        Small text used for captions, helper text,
        <br />
        annotations, or additional context
        <br />
        within content.
      </div>
    ),
  },
  {
    textStyle: 'Sample Text',
    className: 'hfn-overline',
    description: (
      <div>
        Uppercase label text used above headings
        <br />
        or sections to indicate categories
        <br />
        or contextual grouping.
      </div>
    ),
  },
];

export const TextVariants = () => (
  <div>
    {dataTable(textVariantsTableData, 'Text Variants')}
    <h1 className="hfn-h4 hfn-mt-8">Text Classes</h1>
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
            className="flex justify-start items-center text-sm"
          >
            Class Name:&nbsp; <b>{row.classList.title}</b>
            <span
              className="hfn-ml-2 cursor-pointer transition-colors inline-flex items-center"
              onClick={() => {
                copyClassName(row.classList.title);
              }}
              title="Copy to clipboard"
            >
              <HFNIcon name="copy" color="#6f6f6f" size={14} />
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
