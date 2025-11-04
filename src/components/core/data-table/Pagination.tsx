/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { HFNButton } from '../button';
import { InputSelect, SelectOption } from '../select';

interface PaginationProps {
  first: number;
  rows: number;
  totalRecords: number;
  currentPage: number;
  pagination: any;
  onPageChange: (event: { first: number; rows: number; page: number }) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  first,
  rows,
  totalRecords,
  currentPage,
  pagination,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalRecords / rows);

  const rowOptions: SelectOption[] =
    pagination.rowsPerPageDropdown.dropdownOptions.map((opt: any) => ({
      label: String(opt.label),
      value: String(opt.value),
    }));

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-b-lg border border-t-0 border-gray-200 bg-white px-4 py-3">
      <div className="flex min-w-0 flex-shrink-0 items-center gap-2">
        <span className="whitespace-nowrap text-sm text-gray-700">
          Rows per page:
        </span>
        <InputSelect
          options={rowOptions}
          selected={rowOptions.find((opt) => opt.value === String(rows))}
          onChange={(selected) => {
            const val = Array.isArray(selected)
              ? selected[0]?.value
              : selected?.value;
            if (val) {
              onPageChange({ first: 0, rows: Number(val), page: 0 });
            }
          }}
          className="w-20 flex-shrink-0"
        />
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-700">
          Showing {first + 1} to {Math.min(first + rows, totalRecords)} of{' '}
          {totalRecords} entries
        </span>
      </div>

      <div className="flex items-center gap-2">
        <HFNButton
          variant="outline"
          size="md"
          onClick={() => {
            if (currentPage > 1) {
              const newPage = currentPage - 1;
              onPageChange({
                first: (newPage - 1) * rows,
                rows,
                page: newPage - 1,
              });
            }
          }}
          disabled={currentPage === 1}
        >
          Previous
        </HFNButton>

        <span className="text-sm text-gray-700">
          Page {currentPage} of {totalPages}
        </span>

        <HFNButton
          variant="outline"
          size="md"
          onClick={() => {
            if (currentPage < totalPages) {
              const newPage = currentPage + 1;
              onPageChange({
                first: (newPage - 1) * rows,
                rows,
                page: newPage - 1,
              });
            }
          }}
          disabled={currentPage === totalPages}
        >
          Next
        </HFNButton>
      </div>
    </div>
  );
};

export default Pagination;
