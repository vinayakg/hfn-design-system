/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * ============================================================================
 * DataTable Options Configuration
 * ============================================================================
 *
 * This file contains all configuration interfaces and default values for the
 * DataTable component. These options can be overridden when instantiating.
 *
 * BASIC USAGE:
 * ```tsx
 * <HFNDataTable
 *   options={{
 *     staticData: myData,
 *     columns: [
 *       { field: "name", header: "Name", sortable: true },
 *       { field: "email", header: "Email" }
 *     ],
 *     toolBarBtnOptions: {
 *       title: "All Users",
 *       tabs: [
 *         { label: "All", value: "" },
 *         { label: "Active", value: "active" }
 *       ],
 *       enableSearch: true
 *     }
 *   }}
 * />
 * ```
 *
 * ============================================================================
 */

import * as React from 'react';

/**
 * Filter Element Options
 * Defines the configuration for column filters
 */
export interface FilterElementOptions {
  type: 'Dropdown' | 'Input' | 'IntegerFilter' | 'AutoComplete';
  fieldProps?: {
    optionLabel?: string;
    optionValue?: string;
    [key: string]: any;
  };
  primeFieldProps?: {
    options?: Array<{ label: string; value: any }>;
    placeholder?: string;
    [key: string]: any;
  };
  service?: any; // For AutoComplete - service object
  method?: string; // For AutoComplete - method name to call
}

/**
 * Column Configuration
 * Defines the structure and behavior of table columns
 */
export interface ColumnConfig {
  field: string;
  header: string;
  sortable?: boolean;
  body?: (rowData: any, column: any) => React.ReactNode;
  transformValue?: boolean;
  showOriginalValue?: boolean;
  filterElementOptions?: FilterElementOptions;
  headerStyle?: React.CSSProperties;
  style?: React.CSSProperties;
  filterField?: string;
}

/**
 * Lazy Loading Parameters
 * Controls pagination, sorting, and filtering for server-side operations
 */
export interface LazyParams {
  first: number; // Index of first record (0-based)
  rows: number; // Number of rows per page
  page: number; // Current page number (1-based)
  filters: Record<string, any>; // Filter values by field name
  sortField?: string; // Field to sort by
  sortOrder?: number; // Sort order: 1 for ascending, -1 for descending
}

/**
 * Pagination Display Configuration
 * Controls which pagination elements are shown and their behavior
 */
export interface PaginationConfig {
  prevPageLink: {
    isPrevPageLink: boolean;
    classNames: string;
  };
  nextPageLink: {
    isNextPageLink: boolean;
    classNames: string;
  };
  pageLinks: {
    isPageLinks: boolean;
    classNames: string;
  };
  rowsPerPageDropdown: {
    isRowPerPage: boolean;
    dropdownOptions: Array<{ label: number; value: number }>;
    classNames: string;
  };
  currentPageReport: {
    isPageResult: boolean;
    shortResult: boolean;
    isPageNavigator: boolean;
    classNames: string;
  };
}

/**
 * Action Button Configuration
 * Defines action buttons that appear in the action column for each row
 */
export interface ActionBtnOption {
  label?: string; // Button label text
  icon?: React.ReactNode; // Icon component to display
  className?: string; // Additional CSS classes
  onClick: (event: any, rowData: any) => void; // Click handler - receives event and row data
  visibility?: boolean | ((rowData: any) => boolean); // Show/hide button based on condition
  visibilityCheck?: (rowData: any) => boolean; // Additional visibility check function
  disabilityCheck?: (rowData: any) => boolean; // Function to determine if button should be disabled
  disabled?: boolean; // Directly set disabled state
  variant?: 'default' | 'outline' | 'ghost' | 'link'; // Button variant
  size?: 'default' | 'sm' | 'lg' | 'icon'; // Button size
}

/**
 * Toolbar Configuration Options
 * Controls the display and behavior of the data table toolbar
 */
export interface ToolBarBtnOptions {
  // Title Configuration
  title?: string;
  showTitle?: boolean; // Default: true. Controls visibility of the title section

  // Tabs Configuration
  tabs?: Array<{
    label: string;
    value: string; // Tab value (can be empty string for "All")
    count?: number; // Optional badge count
  }>;
  showTabs?: boolean; // Default: true. Controls visibility of the tabs section
  tabSelectionParam?: string; // Parameter key for tab filtering (e.g., "status")

  // Layout Toggle Configuration
  showLayoutToggle?: boolean; // Default: true. Controls visibility of grid/list layout toggle buttons

  // Search Configuration
  enableSearch?: boolean; // Enables the search functionality
  showSearch?: boolean; // Default: true. Controls visibility of the search box
  searchPlaceholder?: string; // Placeholder text for search input (default: "Search")
  searchParam?: string; // Parameter key for search (e.g., "search" or "q")

  // Filter Configuration
  enableFilter?: boolean; // Enables the filter button
  showFilter?: boolean; // Default: true. Controls visibility of the filter button
  onFilterClick?: () => void; // Callback when filter button is clicked

  // Action Buttons Configuration
  showActionButtons?: boolean; // Default: true. Controls visibility of right-side action buttons

  // Selection & Bulk Actions Configuration
  selection?: {
    title: string;
    enableBulkEdit: boolean;
    enableUpdate: boolean;
    enableDelete: boolean;
    enableReport: boolean;
    // Select All Feature Configuration
    enableSelectAll?: boolean; // Enable/disable select all checkbox (default: true)
    // Bulk Actions Button Configuration
    enableBulkActions?: boolean; // Show/hide bulk actions dropdown button (default: true)
    bulkActionsButtonLabel?: string; // Label for bulk actions button (default: "Actions")
    // Export Format Configuration
    exportFormats?: {
      enablePDF?: boolean; // Show/hide PDF export option (default: true)
      enableExcel?: boolean; // Show/hide Excel export option (default: true)
      enableCSV?: boolean; // Show/hide CSV export option (default: true)
    };
    titleClassNames?: string;
    field?: {
      classNames?: string;
      options?: string[];
      label?: string;
      placeholder?: string;
    };
    updateBtnsOptions?: {
      type: string;
      label: string;
      icon?: string;
      classNames?: string;
      onClick: (selections: any) => void;
    };
    deleteBtnsOptions?: {
      type: string;
      label: string;
      icon?: string;
      classNames?: string;
      onClick: (selections: any) => void;
    };
    reportBtnsOptions?: {
      label: string;
      icon?: string;
      classNames?: string;
      headers?: any;
      fileName: string;
      timestampSuffix?: string;
      fileExtension: string;
      generateReportData?: any;
      onClick?: () => void;
    };
  };

  // Right Side Action Buttons
  rightBtnsOptions?: Array<{
    type: string;
    label: string;
    icon?: string;
    title?: string;
    classNames: string;
    visibility: boolean;
    visibilityCheck?: () => boolean;
    onClick: (event: any) => void;
  }>;
}

/**
 * Main DataTable Options
 * Complete configuration interface for the DataTable component
 */
export interface DataTableOptions {
  // Access Control
  privilege?: {
    isActive: boolean;
    moduleName: {
      module: string;
      access: string[];
    };
  };

  // Table Configuration
  tablePrimeConfig?: {
    emptyMessage?: string; // Message to display when no data is available
    lazy?: boolean; // Enable server-side pagination/filtering/sorting
    className?: string; // Additional CSS classes for the table
    enableSelection?: boolean; // Enable row selection
  };

  // Data Source Configuration
  url?: any; // Service object for API calls
  method?: string | null; // Method name to call on the service object
  staticData?: any[]; // Static data array for client-side rendering
  urlPath?: string; // Custom URL path (alternative to query string generation)
  payload?: any; // Additional payload to send with API requests

  // Pagination & Filtering
  lazyParams?: LazyParams; // Initial lazy loading parameters

  // Layout & Responsive
  responsive?: boolean; // Enable responsive table behavior
  pageLevelClientSort?: boolean; // Enable client-side sorting
  enableCardsView?: boolean; // Enable grid/card view toggle
  layout?: 'list' | 'grid'; // Initial layout mode

  // Columns Configuration
  columns?: ColumnConfig[]; // Array of column configurations

  // Pagination Configuration
  pagination?: PaginationConfig; // Pagination display options

  // Action Column Configuration
  enableActionColumn?: boolean; // Show/hide the actions column
  actionHeaderStyle?: React.CSSProperties; // Custom styles for action column header
  actionBtnOptions?: ActionBtnOption[]; // Array of action buttons for each row

  // Toolbar Configuration
  toolBarBtnOptions?: ToolBarBtnOptions; // Toolbar display and behavior options

  // Selection Configuration
  enableSelection?: boolean; // Enable row selection feature
  selectionMode?: 'single' | 'multiple'; // Selection mode (currently supports multiple)

  // Filter Modal Configuration
  filterModal?: {
    title?: string;
    layout: {
      rows: number;
      columns: number;
    };
    fields: Array<{
      key: string;
      label: string;
      type: 'text' | 'select' | 'date' | 'number';
      placeholder?: string;
      options?: Array<{ label: string; value: string }>;
      required?: boolean;
      defaultValue?: any;
    }>;
  };
}

export const optionsDefaultValue: DataTableOptions = {
  privilege: {
    isActive: false,
    moduleName: {
      module: '',
      access: [],
    },
  },

  tablePrimeConfig: {
    emptyMessage: 'No data are found.',
    lazy: true,
  },

  url: null,

  method: null,

  urlPath: '',

  payload: null,

  lazyParams: {
    first: 0,
    rows: 10,
    page: 1,
    filters: {},
  },

  responsive: false,

  pageLevelClientSort: false,

  layout:
    typeof window !== 'undefined' && window.screen.width > 767
      ? 'list'
      : 'grid',

  columns: [],

  pagination: {
    prevPageLink: {
      isPrevPageLink: true,
      classNames: '',
    },

    nextPageLink: {
      isNextPageLink: true,
      classNames: '',
    },

    pageLinks: {
      isPageLinks: true,
      classNames: '',
    },

    rowsPerPageDropdown: {
      isRowPerPage: true,
      dropdownOptions: [
        { label: 10, value: 10 },
        { label: 20, value: 20 },
        { label: 50, value: 50 },
        { label: 100, value: 100 },
        { label: 200, value: 200 },
      ],
      classNames: '',
    },

    currentPageReport: {
      isPageResult: true,
      shortResult: false,
      isPageNavigator: false,
      classNames: '',
    },
  },

  enableActionColumn: true,

  actionHeaderStyle: { minWidth: '100px' },

  actionBtnOptions: [],

  toolBarBtnOptions: {
    showTitle: true,
    showTabs: true,
    showLayoutToggle: true,
    showSearch: true,
    showFilter: true,
    showActionButtons: true,
  },

  enableSelection: false,
};
