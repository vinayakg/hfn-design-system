/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { ColumnConfig } from './options';

interface GridViewProps {
  data: any[] | null;
  columns: ColumnConfig[];
  enableActionColumn: boolean;
  actionBtnOptions: any[];
  loading: boolean;
  emptyMessage?: string;
  transformBodyTemplate: (rowData: any, column: ColumnConfig) => any;
  defaultBodyTemplate: (rowData: any, column: ColumnConfig) => any;
  actionColumnTemplate: (rowData: any) => React.ReactNode;
}

export const GridView: React.FC<GridViewProps> = ({
  data,
  columns,
  enableActionColumn,
  actionBtnOptions,
  loading,
  emptyMessage,
  transformBodyTemplate,
  defaultBodyTemplate,
  actionColumnTemplate,
}) => {
  if (loading) {
    return (
      <div className="py-12 text-center">
        <div
          className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-r-transparent"
          style={{ borderColor: '#003399' }}
        ></div>
        <p className="mt-2 text-sm text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500">
        {emptyMessage || 'No data are found.'}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {data.map((item, index) => (
        <div
          key={index}
          className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
        >
          <div className="space-y-3">
            {columns.map((column, colIndex) => {
              const displayValue = column.body
                ? column.body(item, {
                    field: column.field,
                    column: { props: column },
                  })
                : column.transformValue !== false
                  ? transformBodyTemplate(item, column)
                  : defaultBodyTemplate(item, column);

              return (
                <div key={colIndex} className="flex flex-col">
                  <span className="text-xs font-medium text-gray-500">
                    {column.header}
                  </span>
                  <span className="text-sm text-gray-900">
                    {displayValue || '-'}
                  </span>
                </div>
              );
            })}

            {enableActionColumn && actionBtnOptions.length > 0 && (
              <div className="mt-4 flex gap-2 border-t border-gray-100 pt-3">
                {actionColumnTemplate(item)}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default GridView;
