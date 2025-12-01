export type TypographyTableColumn<T> = {
  accessor: keyof T;
  label: string;
};

export interface TypographyBreakpoint {
  fontSize: string;
  lineHeight: string;
  fontWeight: number;
}

export type TypographyTableHeadingRow = {
  classList: { title: string };
  caption?: string;
  caption?: string;
  title?: string;
  token: string;
  fontWeight: number;
  fontSize: string;
  lineHeight: string;
  md?: TypographyBreakpoint;
  sm?: TypographyBreakpoint;
};
