import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table'; // Adjust if needed

type Column<T> = {
  accessor: keyof T;
  label: string;
};

type TableProps<T extends { classList?: Record<string, string> }> = {
  columns: Column<T>[];
  data: T[];
};

export function TypographyTable<
  T extends { classList?: Record<string, string> },
>({ columns, data }: TableProps<T>) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={String(column.accessor)}>{column.label}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {columns.map((column) => {
              // now TS knows row.classList is Record<string,string> | undefined
              const cls =
                row.classList && column.accessor === 'title'
                  ? row.classList[column.accessor as string] // safe
                  : '';

              return (
                <TableCell key={String(column.accessor)} className={cls}>
                  {String(row[column.accessor] ?? '-')}
                </TableCell>
              );
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
