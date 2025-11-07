/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * ============================================================================
 * DataTable Options Configuration
 * ============================================================================
 *
 * This file contains all configuration interfaces and default values for the
 * HFN DataTable component. These options can be overridden when instantiating.
 *
 * ============================================================================
 * FEATURES OVERVIEW
 * ============================================================================
 *
 * DATA MANAGEMENT:
 * - Static data (client-side) or API data (server-side) support
 * - Client-side and server-side pagination
 * - Client-side and server-side sorting
 * - Client-side and server-side filtering
 * - Lazy loading with customizable parameters
 *
 * VIEWS & LAYOUTS:
 * - List view (table) and Grid view (cards)
 * - Responsive behavior (auto-switch to grid on mobile)
 * - Toggle between views with layout switch buttons
 *
 * TOOLBAR FEATURES:
 * - Customizable title
 * - Tabs with counts for filtering
 * - Global search functionality
 * - Advanced filter modal
 * - Layout toggle (grid/list)
 * - Custom action buttons (e.g., Add User)
 *
 * COLUMNS:
 * - Sortable columns
 * - Column filters (dropdown, input, autocomplete)
 * - Custom cell rendering with body templates
 * - Value transformation
 * - Custom header styles
 *
 * ROW ACTIONS:
 * - Action column with multiple buttons per row
 * - Custom icons and labels
 * - Conditional visibility
 * - Conditional disabled state
 * - Different button variants
 *
 * ROW SELECTION:
 * - Single or multiple selection
 * - Select all functionality
 * - Bulk actions dropdown (dynamic configuration)
 * - Bulk delete
 * - Bulk export (PDF, Excel, CSV)
 * - Custom bulk actions
 *
 * PAGINATION:
 * - Customizable rows per page
 * - Page navigation controls
 * - Current page report
 * - Jump to page input
 *
 * ADVANCED FILTERING:
 * - Modal-based advanced filters
 * - Multiple field types (text, select, date, number)
 * - Grid layout configuration
 * - Required field validation
 *
 * STYLING & CUSTOMIZATION:
 * - Custom CSS classes
 * - Custom inline styles
 * - Themed components
 * - Border colors matching design system
 *
 * ============================================================================
 * COMPONENT PROPS (NOT IN OPTIONS)
 * ============================================================================
 *
 * The DataTable component accepts these top-level props:
 *
 * - options: DataTableOptions (required) - Main configuration object
 * - payload?: any - Additional payload for API calls
 * - onLoad?: (data: any, success: boolean) => void - Callback when data loads
 * - onSelection?: (event: any) => void - Callback when selection changes
 * - onFilterApply?: (filters: Record<string, any>) => void - Callback when filters applied
 * - hideToolbar?: boolean - Hide the entire toolbar (default: false)
 * - className?: string - Additional CSS classes for the component wrapper
 *
 * ============================================================================
 * BASIC USAGE
 * ============================================================================
 *
 * ```tsx
 * <HFNDataTable
 *   options={{
 *     staticData: myData,
 *     columns: [
 *       { field: "name", header: "Name", sortable: true },
 *       { field: "email", header: "Email", sortable: true }
 *     ],
 *     toolBarBtnOptions: {
 *       title: "User Management",
 *       tabs: [
 *         { label: "All", value: "", count: 50 },
 *         { label: "Active", value: "active", count: 19 }
 *       ],
 *       tabSelectionParam: "status",
 *       enableSearch: true,
 *       searchPlaceholder: "Search users..."
 *     },
 *     enableCardsView: true,
 *     enableSelection: true
 *   }}
 *   onLoad={(data, success) => console.log('Loaded:', data)}
 *   onSelection={(event) => console.log('Selected:', event.value)}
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
    bulkActionsButtonLabel?: string; // Label for bulk actions button (default: "Bulk Actions")
    // Dynamic Bulk Action Items Configuration
    bulkActionItems?: Array<{
      key: string; // Unique identifier (e.g., 'delete', 'pdf', 'excel', 'csv')
      label: string; // Display label for the action
      icon: string; // Icon name (e.g., 'Trash2', 'FileText', 'FileSpreadsheet', 'Download')
      action:
        | 'delete'
        | 'export-pdf'
        | 'export-excel'
        | 'export-csv'
        | 'custom'; // Action type
      onClick?: (selections?: any) => void; // Optional custom click handler
    }>;
    // Legacy Export Format Configuration (deprecated - use bulkActionItems instead)
    exportFormats?: {
      enablePDF?: boolean; // Show/hide PDF export option (default: true)
      enableExcel?: boolean; // Show/hide Excel export option (default: true)
      enableCSV?: boolean; // Show/hide CSV export option (default: true)
      pdfLabel?: string; // Label for PDF export option (default: "Download PDF")
      excelLabel?: string; // Label for Excel export option (default: "Download Excel")
      csvLabel?: string; // Label for CSV export option (default: "Download CSV")
    };
    deleteLabel?: string; // Label for delete option (default: "Delete")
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
  // ============================================================================
  // ACCESS CONTROL
  // ============================================================================
  privilege?: {
    isActive: boolean; // Enable/disable privilege checking (default: false)
    moduleName: {
      module: string; // Module name to check privileges for
      access: string[]; // Array of required access permissions
    };
  };

  // ============================================================================
  // TABLE CONFIGURATION
  // ============================================================================
  tablePrimeConfig?: {
    emptyMessage?: string; // Message to display when no data is available (default: "No data are found.")
    lazy?: boolean; // Enable server-side pagination/filtering/sorting (default: true)
    className?: string; // Additional CSS classes for the table
    enableSelection?: boolean; // Enable row selection in PrimeReact table
  };

  // ============================================================================
  // DATA SOURCE CONFIGURATION
  // ============================================================================
  url?: any; // Service object for API calls
  method?: string | null; // Method name to call on the service object
  staticData?: any[]; // Static data array for client-side rendering (default: null)
  urlPath?: string; // Custom URL path (alternative to query string generation) (default: '')
  payload?: any; // Additional payload to send with API requests (default: null)

  // ============================================================================
  // PAGINATION & FILTERING
  // ============================================================================
  lazyParams?: LazyParams; // Initial lazy loading parameters (default: { first: 0, rows: 10, page: 1, filters: {} })

  // ============================================================================
  // LAYOUT & RESPONSIVE
  // ============================================================================
  responsive?: boolean; // Enable responsive table behavior (default: false)
  pageLevelClientSort?: boolean; // Enable client-side sorting at page level (default: false)
  enableCardsView?: boolean; // Enable grid/card view toggle (default: false)
  layout?: 'list' | 'grid'; // Initial layout mode (default: 'list' for desktop, 'grid' for mobile)

  // ============================================================================
  // COLUMNS CONFIGURATION
  // ============================================================================
  columns?: ColumnConfig[]; // Array of column configurations (default: [])

  // ============================================================================
  // PAGINATION CONFIGURATION
  // ============================================================================
  pagination?: PaginationConfig; // Pagination display options (see PaginationConfig for defaults)

  // ============================================================================
  // ACTION COLUMN CONFIGURATION
  // ============================================================================
  enableActionColumn?: boolean; // Show/hide the actions column (default: true)
  actionHeaderStyle?: React.CSSProperties; // Custom styles for action column header (default: { minWidth: '100px' })
  actionBtnOptions?: ActionBtnOption[]; // Array of action buttons for each row (default: [])

  // ============================================================================
  // TOOLBAR CONFIGURATION
  // ============================================================================
  toolBarBtnOptions?: ToolBarBtnOptions; // Toolbar display and behavior options (see ToolBarBtnOptions for details)

  // ============================================================================
  // SELECTION CONFIGURATION
  // ============================================================================
  enableSelection?: boolean; // Enable row selection feature (default: false)
  selectionMode?: 'single' | 'multiple'; // Selection mode (currently supports multiple) (default: 'multiple')

  // ============================================================================
  // FILTER MODAL CONFIGURATION
  // ============================================================================
  filterModal?: {
    title?: string; // Modal title (default: "Advanced Filters")
    layout: {
      rows: number; // Number of rows in filter form grid
      columns: number; // Number of columns in filter form grid
    };
    fields: Array<{
      key: string; // Field key (matches data property name)
      label: string; // Display label for the field
      type: 'text' | 'select' | 'date' | 'number'; // Input type
      placeholder?: string; // Placeholder text
      options?: Array<{ label: string; value: string }>; // Options for select type
      required?: boolean; // Whether field is required (default: false)
      defaultValue?: any; // Default value for the field
    }>;
  };
}

/**
 * ============================================================================
 * DEFAULT VALUES
 * ============================================================================
 * Default configuration values for the DataTable component.
 * These values are used when options are not explicitly provided.
 */
export const optionsDefaultValue: DataTableOptions = {
  // Access Control Defaults
  privilege: {
    isActive: false,
    moduleName: {
      module: '',
      access: [],
    },
  },

  // Table Configuration Defaults
  tablePrimeConfig: {
    emptyMessage: 'No data are found.',
    lazy: true,
    className: '',
    enableSelection: false,
  },

  // Data Source Defaults
  url: null,
  method: null,
  urlPath: '',
  payload: null,
  staticData: null,

  // Lazy Loading Defaults
  lazyParams: {
    first: 0,
    rows: 10,
    page: 1,
    filters: {},
    sortField: undefined,
    sortOrder: undefined,
  },

  // Layout & Responsive Defaults
  responsive: false,
  pageLevelClientSort: false,
  enableCardsView: false,
  layout:
    typeof window !== 'undefined' && window.screen.width > 767
      ? 'list'
      : 'grid',

  // Columns Defaults
  columns: [],

  // Pagination Defaults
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

  // Action Column Defaults
  enableActionColumn: true,
  actionHeaderStyle: { minWidth: '100px' },
  actionBtnOptions: [],

  // Toolbar Defaults
  toolBarBtnOptions: {
    showTitle: true,
    showTabs: true,
    showLayoutToggle: true,
    showSearch: true,
    showFilter: true,
    showActionButtons: true,
    enableSearch: true,
    enableFilter: true,
    searchPlaceholder: 'Search...',
    tabSelectionParam: undefined,
    searchParam: undefined,
  },

  // Selection Defaults
  enableSelection: false,
  selectionMode: 'multiple',

  // Filter Modal Defaults
  filterModal: undefined,
};
