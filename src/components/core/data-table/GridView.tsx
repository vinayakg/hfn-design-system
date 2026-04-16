/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { ActionOptions, ColumnConfig } from './options';
import { Checkbox } from '../checkbox';

interface GridViewProps {
  data: any[] | null;
  columns: ColumnConfig[];
  enableActionColumn: boolean;
  actionBtnOptions: ActionOptions;
  loading: boolean;
  emptyMessage?: string;
  transformBodyTemplate: (rowData: any, column: ColumnConfig) => any;
  defaultBodyTemplate: (rowData: any, column: ColumnConfig) => any;
  actionColumnTemplate: (rowData: any) => React.ReactNode;
  enableSelection?: boolean;
  selections?: any[] | null;
  onSelectionChange?: (event: { value: any[] }) => void;
  onSelectAll?: (checked: boolean) => void;
  enableSelectAll?: boolean;
  actionColumnHeader?: string;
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
  enableSelection = false,
  selections = null,
  onSelectionChange,
  onSelectAll,
  enableSelectAll = true,
  actionColumnHeader = 'Actions',
}) => {
  // Handle individual row selection
  const handleRowSelection = (row: any, checked: boolean) => {
    if (!onSelectionChange) return;

    const currentSelections = selections || [];
    let newSelections: any[];

    if (checked) {
      // Add row to selection
      newSelections = [...currentSelections, row];
    } else {
      // Remove row from selection
      newSelections = currentSelections.filter((selected) => {
        // Try to match by ID first, then by full object comparison
        if (selected.id !== undefined && row.id !== undefined) {
          return selected.id !== row.id;
        }
        return JSON.stringify(selected) !== JSON.stringify(row);
      });
    }

    onSelectionChange({ value: newSelections });
  };

  // Check if a specific row is selected
  const isRowSelected = (row: any): boolean => {
    if (!selections || selections.length === 0) return false;
    return selections.some((selected) => {
      if (selected.id !== undefined && row.id !== undefined) {
        return selected.id === row.id;
      }
      return JSON.stringify(selected) === JSON.stringify(row);
    });
  };

  // Check if all rows are selected
  const allSelected =
    enableSelection &&
    data &&
    data.length > 0 &&
    selections &&
    selections.length === data.length &&
    data.every((row) =>
      selections.some(
        (selected) =>
          JSON.stringify(selected) === JSON.stringify(row) ||
          (selected.id !== undefined &&
            row.id !== undefined &&
            selected.id === row.id)
      )
    );

  // Check if some (but not all) rows are selected
  const someSelected =
    enableSelection && selections && selections.length > 0 && !allSelected;

  // Handle select all
  const handleSelectAll = (checked: boolean) => {
    if (!onSelectAll) return;
    onSelectAll(checked);
  };
  if (loading) {
    return (
      <div className="border-x border-b border-[#e4e4e4] bg-white py-12 text-center">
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
      <div className="border-x border-b border-[#e4e4e4] bg-white py-12 text-center text-gray-500">
        {emptyMessage || 'No data are found.'}
      </div>
    );
  }

  return (
    <div className="border-x border-b border-[#e4e4e4] bg-white p-4">
      {/* Select All Checkbox Header */}
      {enableSelection && enableSelectAll && (
        <div className="mb-4 flex items-center justify-end gap-2 px-1 sm:justify-start">
          <Checkbox
            checked={
              someSelected ? ('indeterminate' as any) : allSelected || false
            }
            onCheckedChange={(checked) => {
              handleSelectAll(checked === true);
            }}
          />
          <span className="text-sm text-gray-700">Select All</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.map((item, index) => (
          <div
            key={index}
            className="rounded-lg border border-[#e4e4e4] bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="space-y-3">
              {enableSelection && (
                <div className="flex justify-end border-b border-gray-100 pb-2">
                  <Checkbox
                    checked={isRowSelected(item)}
                    onCheckedChange={(checked) =>
                      handleRowSelection(item, checked === true)
                    }
                  />
                </div>
              )}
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
                  <div key={colIndex} className="flex">
                    <span className="text-sm font-semibold text-gray-500">
                      {column.header}:
                    </span>
                    <span className="text-sm text-[#212529] hfn-pl-2">
                      {displayValue || '-'}
                    </span>
                  </div>
                );
              })}

              {enableActionColumn && (
                <td className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3">
                  <p className="text-left font-publicSans text-sm not-italic font-semibold leading-[15px]">
                    {actionColumnHeader}:
                  </p>{' '}
                  {actionBtnOptions && actionColumnTemplate(item)}
                </td>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GridView;
