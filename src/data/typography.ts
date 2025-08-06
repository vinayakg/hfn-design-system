import type {
  TypographyTableColumn,
  TypographyTableHeadingRow,
} from 'types/global';

export const typographyHeadingData: TypographyTableHeadingRow[] = [
  {
    classList: { title: 'hfn-page-title-hero' },
    caption: 'Page Title Hero',
    title: 'Sample Text',
    token: '.hfn-page-title-hero',
    fontWeight: '700',
    fontSize: '64px',
    lineHeight: '120px',
  },
  {
    classList: { title: 'hfn-page-title' },
    caption: 'Page Title',
    title: 'Sample Text',
    token: '.hfn-page-title',
    fontWeight: '700',
    fontSize: '48px',
    lineHeight: '64px',
  },

  {
    classList: { title: 'hfn-h1' },
    caption: 'H1',
    title: 'Sample Text',
    token: '.hfn-h1',
    fontWeight: '700',
    fontSize: '64px',
    lineHeight: '80px',
  },
  {
    classList: { title: 'hfn-h2' },
    caption: 'H2',
    title: 'Sample Text',
    token: '.hfn-h2',
    fontWeight: '700',
    fontSize: '48px',
    lineHeight: '64px',
  },
  {
    classList: { title: 'hfn-h3' },
    caption: 'H3',
    title: 'Sample Text',
    token: '.hfn-h3',
    fontWeight: '700',
    fontSize: '32px',
    lineHeight: '48px',
  },
  {
    classList: { title: 'hfn-h4' },
    caption: 'H4',
    title: 'Sample Text',
    token: '.hfn-h4',
    fontWeight: '700',
    fontSize: '24px',
    lineHeight: '36px',
  },
  {
    classList: { title: 'hfn-h5' },
    caption: 'H5',
    title: 'Sample Text',
    token: '.hfn-h5',
    fontWeight: '700',
    fontSize: '20px',
    lineHeight: '30px',
  },
  {
    classList: { title: 'hfn-h6' },
    caption: 'H6',
    title: 'Sample Text',
    token: '.hfn-h6',
    fontWeight: '700',
    fontSize: '18px',
    lineHeight: '26px',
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
    classList: { title: 'subtitle1' },
    title: 'subtitle1',
    token: '.subtitle1',
    fontWeight: '600',
    fontSize: '16px',
    lineHeight: '24px',
  },
  {
    classList: { title: 'hfn-subtitle2' },
    title: 'subtitle2',
    token: '.hfn-subtitle2',
    fontWeight: '500',
    fontSize: '14px',
    lineHeight: '22px',
  },
  {
    classList: { title: 'hfn-body-lg' },
    title: 'Body text Large',
    token: '.hfn-body-lg',
    fontWeight: '400',
    fontSize: '16px',
    lineHeight: '24px',
  },
  {
    classList: { title: 'hfn-body-md' },
    title: 'Body text Medium',
    token: '.hfn-body-md',
    fontWeight: '400',
    fontSize: '14px',
    lineHeight: '22px',
  },
  {
    classList: { title: 'hfn-body-sm' },
    title: 'Body text Small',
    token: '.hfn-body-sm',
    fontWeight: '400',
    fontSize: '12px',
    lineHeight: '18px',
  },
  {
    classList: { title: 'hfn-caption-lg' },
    title: 'caption text Large',
    token: '.hfn-body-lg',
    fontWeight: '500',
    fontSize: '16px',
    lineHeight: '24px',
  },
  {
    classList: { title: 'hfn-caption-md' },
    title: 'caption text Medium',
    token: '.hfn-caption-md',
    fontWeight: '500',
    fontSize: '14px',
    lineHeight: '22px',
  },
  {
    classList: { title: 'hfn-caption-sm' },
    title: 'caption text Small',
    token: '.hfn-caption-sm',
    fontWeight: '500',
    fontSize: '12px',
    lineHeight: '18px',
  },
  {
    classList: { title: 'hfn-overline' },
    title: 'overline',
    token: '.hfn-overline',
    fontWeight: '600',
    fontSize: '12px',
    lineHeight: '18px',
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
