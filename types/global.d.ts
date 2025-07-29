export type TypographyTableColumn<T> = {
  accessor: keyof T;
  label: string;
};

export type TypographyTableHeadingRow = {
  classList: { title: string };
  caption?: string;
  title: string;
  token: string;
  fontWeight: string;
  fontSize: string;
  lineHeight: string;
};
