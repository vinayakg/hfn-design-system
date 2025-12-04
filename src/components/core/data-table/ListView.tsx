/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { ColumnConfig } from './options';
import FilterElement from './FilterElement';
import { Checkbox } from '../checkbox';

interface ListViewProps {
  data: any[] | null;
  columns: ColumnConfig[];
  enableActionColumn: boolean;
  actionBtnOptions: any[];
  loading: boolean;
  emptyMessage?: string;
  lazyParams: any;
  lookup: (obj: any, key: string) => any;
  transformBodyTemplate: (rowData: any, column: ColumnConfig) => any;
  defaultBodyTemplate: (rowData: any, column: ColumnConfig) => any;
  actionColumnTemplate: (rowData: any) => React.ReactNode;
  onSort: (event: any) => void;
  handleFilterElement: (
    value: any,
    colName: string,
    type: string,
    column: ColumnConfig
  ) => void;
  loadACOptions?: (
    inputValue: string,
    callback: (
      options: Array<{ label: string; value: string; [key: string]: any }>
    ) => void,
    service: any,
    method: string,
    labelField: string,
    valueField: string
  ) => void;
  getStateValues: (stateNames?: string | string[]) => any;
  enableSelection?: boolean;
  selections?: any[] | null;
  onSelectionChange?: (event: { value: any[] }) => void;
  onSelectAll?: (checked: boolean) => void;
  enableSelectAll?: boolean;
}

export const ListView: React.FC<ListViewProps> = ({
  data,
  columns,
  enableActionColumn,
  actionBtnOptions,
  loading,
  emptyMessage,
  lazyParams,
  transformBodyTemplate,
  defaultBodyTemplate,
  actionColumnTemplate,
  onSort,
  handleFilterElement,
  loadACOptions,
  getStateValues,
  enableSelection = false,
  selections = null,
  onSelectionChange,
  onSelectAll,
  enableSelectAll = true,
}) => {
  const actions = enableActionColumn
    ? actionBtnOptions.map((option) => ({
        label: option.label,
        icon: option.icon,
        onClick: (row: any) => option.onClick(null, row),
        className: option.className,
      }))
    : [];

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

  // Handle select all
  const handleSelectAll = (checked: boolean) => {
    if (!onSelectAll) return;
    onSelectAll(checked);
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

  return (
    <div className="overflow-hidden border-x border-b border-[#eff2f5] bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#eff2f5]">
          <thead style={{ backgroundColor: '#00a3ff05' }}>
            <tr>
              {enableSelection && (
                <th className="px-6 py-3 text-left" style={{ width: '50px' }}>
                  {enableSelectAll && (
                    <div className="flex items-center">
                      <Checkbox
                        checked={
                          someSelected
                            ? ('indeterminate' as any)
                            : allSelected || false
                        }
                        onCheckedChange={(checked) => {
                          handleSelectAll(checked === true);
                        }}
                      />
                    </div>
                  )}
                </th>
              )}
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left"
                  style={{
                    color: '#454950',
                    fontFamily: 'Public Sans',
                    fontSize: '14px',
                    fontStyle: 'normal',
                    fontWeight: '600',
                    lineHeight: '15px',
                    ...column.headerStyle,
                  }}
                >
                  {column.sortable ? (
                    <button
                      className="flex items-center gap-1 hover:opacity-80"
                      style={{
                        color: '#454950',
                        fontFamily: 'Public Sans',
                        fontSize: '14px',
                        fontStyle: 'normal',
                        fontWeight: '600',
                        lineHeight: '15px',
                      }}
                      onClick={() => {
                        const currentSort =
                          lazyParams.sortField === column.field;
                        const newOrder =
                          currentSort && lazyParams.sortOrder === 1 ? -1 : 1;
                        onSort({
                          sortField: column.field,
                          sortOrder: newOrder,
                        });
                      }}
                    >
                      {column.header}
                      <div className="flex flex-col">
                        <ChevronUp
                          className={`-mb-1 h-3 w-3 ${
                            lazyParams.sortField === column.field &&
                            lazyParams.sortOrder === 1
                              ? 'text-blue-600'
                              : 'text-gray-400'
                          }`}
                        />
                        <ChevronDown
                          className={`h-3 w-3 ${
                            lazyParams.sortField === column.field &&
                            lazyParams.sortOrder === -1
                              ? 'text-blue-600'
                              : 'text-gray-400'
                          }`}
                        />
                      </div>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
              {enableActionColumn && actions.length > 0 && (
                <th className="px-6 py-3 text-left text-sm font-bold text-[#212529]"></th>
              )}
            </tr>
            {/* Filter Row - only render if at least one column has filters */}
            {columns.some((col) => col.filterElementOptions) && (
              <tr className="bg-white">
                {enableSelection && <th className="px-6 py-2"></th>}
                {columns.map((column, index) => (
                  <td key={index} className="px-6 py-2">
                    {column.filterElementOptions && (
                      <FilterElement
                        column={column}
                        filterValue={getStateValues(column.field)[column.field]}
                        onFilterChange={handleFilterElement}
                        loadACOptions={loadACOptions}
                      />
                    )}
                  </td>
                ))}
                {enableActionColumn && actions.length > 0 && (
                  <th className="px-6 py-2"></th>
                )}
              </tr>
            )}
          </thead>
          <tbody className="divide-y divide-[#eff2f5] bg-white">
            {loading ? (
              <tr>
                <td
                  colSpan={
                    (enableSelection ? 1 : 0) +
                    columns.length +
                    (enableActionColumn && actions.length > 0 ? 1 : 0)
                  }
                  className="px-6 py-12 text-center text-gray-500"
                >
                  <div className="flex flex-col items-center justify-center">
                    <div
                      className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-r-transparent"
                      style={{ borderColor: '#003399' }}
                    ></div>
                    <p className="mt-2 text-sm text-gray-500">Loading...</p>
                  </div>
                </td>
              </tr>
            ) : !data || data.length === 0 ? (
              <tr>
                <td
                  colSpan={
                    (enableSelection ? 1 : 0) +
                    columns.length +
                    (enableActionColumn && actions.length > 0 ? 1 : 0)
                  }
                  className="px-6 py-12 text-center text-gray-500"
                >
                  {emptyMessage || 'No data are found.'}
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-[#00a3ff05]">
                  {enableSelection && (
                    <td className="whitespace-nowrap px-6 py-4">
                      <Checkbox
                        checked={isRowSelected(row)}
                        onCheckedChange={(checked) =>
                          handleRowSelection(row, checked === true)
                        }
                      />
                    </td>
                  )}
                  {columns.map((column, colIndex) => {
                    const displayValue = column.body
                      ? column.body(row, {
                          field: column.field,
                          column: { props: column },
                        })
                      : column.transformValue !== false
                        ? transformBodyTemplate(row, column)
                        : defaultBodyTemplate(row, column);

                    return (
                      <td
                        key={colIndex}
                        className="whitespace-nowrap px-6 py-4 text-sm text-[#212529]"
                        style={column.style}
                      >
                        {displayValue || '-'}
                      </td>
                    );
                  })}
                  {enableActionColumn && actions.length > 0 && (
                    <td className="whitespace-nowrap px-6 py-4 text-sm">
                      {actionColumnTemplate(row)}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListView;
