/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { InputSelect, SelectOption } from '../select';
import { InputText } from '../input-text';
import { ColumnConfig } from './options';

interface FilterElementProps {
  column: ColumnConfig;
  filterValue: any;
  onFilterChange: (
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
}

export const FilterElement: React.FC<FilterElementProps> = ({
  column,
  filterValue,
  onFilterChange,
}) => {
  if (!column.filterElementOptions) return null;

  const { type, primeFieldProps } = column.filterElementOptions;

  switch (type) {
    case 'Dropdown': {
      const options = primeFieldProps?.options || [];
      const selectOptions: SelectOption[] = [
        { label: 'All', value: '__all__' },
        ...options.map((opt: any) => ({
          label: opt.label,
          value: opt.value || '__empty__',
        })),
      ];

      return (
        <InputSelect
          options={selectOptions}
          selected={selectOptions.find(
            (opt) => opt.value === (filterValue || '__all__')
          )}
          onChange={(selected) => {
            const val = Array.isArray(selected)
              ? selected[0]?.value
              : selected?.value;
            const filterValue = val === '__all__' ? '' : val;
            onFilterChange(filterValue, column.field, 'dropdown', column);
          }}
          placeholder="All"
          className="w-full"
        />
      );
    }

    case 'Input':
      return (
        <InputText
          name={column.field}
          inputType="text"
          value={filterValue || ''}
          onChange={(value) => {
            onFilterChange(value, column.field, 'text', column);
          }}
          placeholder={primeFieldProps?.placeholder || 'Filter...'}
          className="w-full"
        />
      );

    case 'IntegerFilter':
      return (
        <InputText
          name={column.field}
          inputType="number"
          value={filterValue || ''}
          onChange={(value) => {
            onFilterChange(value, column.field, 'inputnumber', column);
          }}
          placeholder="Filter..."
          className="w-full"
        />
      );

    case 'AutoComplete':
      // For now, we'll use a simple text input for AutoComplete
      // In production, this would use a proper autocomplete component
      return (
        <InputText
          name={column.field}
          inputType="text"
          value={filterValue || ''}
          onChange={(value) => {
            onFilterChange(value, column.field, 'autoComplete', column);
          }}
          placeholder="Search..."
          className="w-full"
        />
      );

    default:
      return null;
  }
};

export default FilterElement;
