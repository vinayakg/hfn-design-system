import type {
  TypographyTableColumn,
  TypographyTableHeadingRow,
} from 'types/global';

export interface TypographyRow {
  token: string;
  title: string; // just for defaults in the demo
  fontWeight: number;
  fontSize: string;
  lineHeight: string;
  classList: { title: string };
}

export const typographyHeadingData: TypographyTableHeadingRow[] = [
  {
    classList: { title: 'hfn-h1' },
    caption: 'H1',
    title: 'Sample Text',
    token: '.hfn-h1',
    fontWeight: 700,
    fontSize: '64px',
    lineHeight: '80px',
    md: { fontSize: '44px', lineHeight: '60px', fontWeight: 700 },
    sm: { fontSize: '24px', lineHeight: '34px', fontWeight: 700 },
  },
  {
    classList: { title: 'hfn-h2' },
    caption: 'H2',
    title: 'Sample Text',
    token: '.hfn-h2',
    fontWeight: 700,
    fontSize: '48px',
    lineHeight: '64px',
    md: { fontSize: '34px', lineHeight: '46px', fontWeight: 600 },
    sm: { fontSize: '22px', lineHeight: '30px', fontWeight: 600 },
  },
  {
    classList: { title: 'hfn-h3' },
    caption: 'H3',
    title: 'Sample Text',
    token: '.hfn-h3',
    fontWeight: 700,
    fontSize: '32px',
    lineHeight: '48px',
    md: { fontSize: '24px', lineHeight: '34px', fontWeight: 600 },
    sm: { fontSize: '18px', lineHeight: '24px', fontWeight: 600 },
  },
  {
    classList: { title: 'hfn-h4' },
    caption: 'H4',
    title: 'Sample Text',
    token: '.hfn-h4',
    fontWeight: 700,
    fontSize: '24px',
    lineHeight: '36px',
    md: { fontSize: '20px', lineHeight: '24px', fontWeight: 600 },
    sm: { fontSize: '20px', lineHeight: '24px', fontWeight: 600 },
  },
  {
    classList: { title: 'hfn-h5' },
    caption: 'H5',
    title: 'Sample Text',
    token: '.hfn-h5',
    fontWeight: 700,
    fontSize: '20px',
    lineHeight: '30px',
    md: { fontSize: '18px', lineHeight: '24px', fontWeight: 600 },
    sm: { fontSize: '18px', lineHeight: '24px', fontWeight: 600 },
  },
  {
    classList: { title: 'hfn-h6' },
    caption: 'H6',
    title: 'Sample Text',
    token: '.hfn-h6',
    fontWeight: 700,
    fontSize: '18px',
    lineHeight: '26px',
    md: { fontSize: '16px', lineHeight: '24px', fontWeight: 600 },
    sm: { fontSize: '16px', lineHeight: '24px', fontWeight: 600 },
  },
];

export const typographyHeadingColumns: TypographyTableColumn<TypographyTableHeadingRow>[] =
  [
    { accessor: 'caption', label: 'Html Tag' },
    { accessor: 'title', label: 'Preview' },
    { accessor: 'token', label: 'Token' },
    { accessor: 'fontWeight', label: 'Font weight' },
    { accessor: 'fontSize', label: 'Font size' },
    { accessor: 'lineHeight', label: 'Line height' },
  ];

export const typographyTextData: TypographyTableHeadingRow[] = [
  {
    classList: { title: 'hfn-subtitle1' },
    title: 'Sample Text',
    token: '.hfn-subtitle1',
    fontWeight: 600,
    fontSize: '16px',
    lineHeight: '24px',
    md: { fontSize: '16px', lineHeight: '24px', fontWeight: 600 },
    sm: { fontSize: '16px', lineHeight: '24px', fontWeight: 600 },
  },
  {
    classList: { title: 'hfn-subtitle2' },
    title: 'Sample Text',
    token: '.hfn-subtitle2',
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '22px',
    md: { fontSize: '14px', lineHeight: '22px', fontWeight: 400 },
    sm: { fontSize: '14px', lineHeight: '22px', fontWeight: 400 },
  },
  {
    classList: { title: 'hfn-body1' },
    title: 'Sample Text',
    token: '.hfn-body1',
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '24px',
    md: { fontSize: '16px', lineHeight: '24px', fontWeight: 400 },
    sm: { fontSize: '16px', lineHeight: '24px', fontWeight: 400 },
  },
  {
    classList: { title: 'hfn-body1-bold' },
    title: 'Sample Text',
    token: '.hfn-body1-bold',
    fontWeight: 600,
    fontSize: '16px',
    lineHeight: '24px',
    md: { fontSize: '16px', lineHeight: '24px', fontWeight: 400 },
    sm: { fontSize: '16px', lineHeight: '24px', fontWeight: 400 },
  },
  {
    classList: { title: 'hfn-body2' },
    title: 'Sample Text',
    token: '.hfn-body2',
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '24px',
    md: { fontSize: '14px', lineHeight: '24px', fontWeight: 400 },
    sm: { fontSize: '14px', lineHeight: '24px', fontWeight: 400 },
  },

  {
    classList: { title: 'hfn-body2-bold' },
    title: 'Sample Text',
    token: '.hfn-body2-bold',
    fontWeight: 600,
    fontSize: '14px',
    lineHeight: '24px',
    md: { fontSize: '14px', lineHeight: '24px', fontWeight: 400 },
    sm: { fontSize: '14px', lineHeight: '24px', fontWeight: 400 },
  },
  {
    classList: { title: 'hfn-caption' },
    title: 'Sample Text',
    token: '.hfn-caption',
    fontWeight: 500,
    fontSize: '12px',
    lineHeight: '24px',
    md: { fontSize: '12px', lineHeight: '24px', fontWeight: 400 },
    sm: { fontSize: '12px', lineHeight: '24px', fontWeight: 400 },
  },
  {
    classList: { title: 'hfn-overline' },
    title: 'Sample Text',
    token: '.hfn-overline',
    fontWeight: 600,
    fontSize: '12px',
    lineHeight: '18px',
    md: { fontSize: '12px', lineHeight: '18px', fontWeight: 400 },
    sm: { fontSize: '12px', lineHeight: '64px', fontWeight: 400 },
  },
];

export const typographyTextColumns: TypographyTableColumn<TypographyTableHeadingRow>[] =
  [
    { accessor: 'title', label: 'Preview' },
    { accessor: 'token', label: 'Token' },
    { accessor: 'fontWeight', label: 'Font weight' },
    { accessor: 'fontSize', label: 'Font size' },
    { accessor: 'lineHeight', label: 'Line height' },
  ];
