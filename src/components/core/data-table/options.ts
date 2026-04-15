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
 * SERVER-SIDE DATA FETCHING
 * ============================================================================
 *
 * For server-side data fetching with pagination, sorting, and filtering,
 * configure the DataTable with a service object and method.
 *
 * CONFIGURATION:
 * ```tsx
 * <HFNDataTable
 *   options={{
 *     url: userService,           // Your API service object
 *     method: 'getUsers',         // Method name to call
 *     tablePrimeConfig: {
 *       lazy: true                // Enable server-side mode (default: true)
 *     },
 *     lazyParams: {               // Initial request parameters
 *       first: 0,                 // Starting index (0-based)
 *       rows: 10,                 // Items per page
 *       page: 1,                  // Current page (1-based)
 *       filters: {},              // Initial filters
 *       sortField: undefined,     // Initial sort field
 *       sortOrder: undefined      // 1 = ascending, -1 = descending
 *     },
 *     columns: [
 *       { field: "name", header: "Name", sortable: true },
 *       { field: "email", header: "Email", sortable: true }
 *     ]
 *   }}
 *   payload={{ organizationId: '123' }}  // Additional payload for all requests
 *   onLoad={(data, success) => {
 *     if (success) {
 *       console.log('Data loaded:', data);
 *     }
 *   }}
 * />
 * ```
 *
 * ============================================================================
 * API REQUEST FORMAT
 * ============================================================================
 *
 * The DataTable will call: userService.getUsers(params)
 *
 * REQUEST PARAMETERS SENT TO YOUR API:
 * ```typescript
 * {
 *   // Pagination
 *   first: number;          // Starting index (0-based). Example: 0, 10, 20
 *   rows: number;           // Number of items per page. Example: 10
 *   page: number;           // Current page number (1-based). Example: 1, 2, 3
 *
 *   // Sorting (when user clicks sortable column header)
 *   sortField?: string;     // Field to sort by. Example: "name", "email"
 *   sortOrder?: number;     // 1 for ascending, -1 for descending
 *
 *   // Filtering (from column filters)
 *   filters?: {
 *     [fieldName: string]: {
 *       value: any;         // Filter value entered by user
 *       matchMode: string;  // "contains" | "equals" | "startsWith"
 *     }
 *   };
 *
 *   // Additional payload (from props.payload)
 *   ...additionalPayload    // Any extra data you passed
 * }
 * ```
 *
 * EXAMPLE REQUEST:
 * ```typescript
 * {
 *   first: 10,              // Start from item 10 (page 2)
 *   rows: 10,               // Show 10 items
 *   page: 2,                // Current page is 2
 *   sortField: "name",      // Sort by name field
 *   sortOrder: 1,           // Ascending order
 *   filters: {
 *     status: {
 *       value: "active",
 *       matchMode: "equals"
 *     },
 *     email: {
 *       value: "john",
 *       matchMode: "contains"
 *     }
 *   },
 *   organizationId: "123"   // From payload prop
 * }
 * ```
 *
 * ============================================================================
 * EXPECTED API RESPONSE FORMAT
 * ============================================================================
 *
 * Your API must return data in this structure:
 *
 * SUCCESS RESPONSE:
 * ```typescript
 * {
 *   success: true,          // REQUIRED: Indicates successful response
 *   data: [                 // REQUIRED: Array of data items for current page
 *     {
 *       id: 1,
 *       name: "John Doe",
 *       email: "john@example.com",
 *       status: "active",
 *       // ... other fields
 *     },
 *     {
 *       id: 2,
 *       name: "Jane Smith",
 *       email: "jane@example.com",
 *       status: "inactive",
 *       // ... other fields
 *     }
 *     // ... more items (up to 'rows' count)
 *   ],
 *   totalRecords: 150       // REQUIRED: Total number of records (all pages)
 * }
 * ```
 *
 * ERROR RESPONSE:
 * ```typescript
 * {
 *   success: false,
 *   data: [],
 *   totalRecords: 0,
 *   error?: string          // Optional error message
 * }
 * ```
 *
 * ============================================================================
 * EXAMPLE SERVICE IMPLEMENTATION
 * ============================================================================
 *
 * ```typescript
 * // userService.ts
 * export const userService = {
 *   async getUsers(params: any) {
 *     try {
 *       // Make API call to your backend
 *       const response = await fetch('/api/users', {
 *         method: 'POST',
 *         headers: { 'Content-Type': 'application/json' },
 *         body: JSON.stringify(params)
 *       });
 *
 *       const result = await response.json();
 *
 *       // Return in expected format
 *       return {
 *         success: true,
 *         data: result.users,           // Array of user objects
 *         totalRecords: result.total    // Total count for pagination
 *       };
 *     } catch (error) {
 *       return {
 *         success: false,
 *         data: [],
 *         totalRecords: 0,
 *         error: error.message
 *       };
 *     }
 *   }
 * };
 * ```
 *
 * ============================================================================
 * IMPORTANT NOTES
 * ============================================================================
 *
 * 1. **totalRecords is crucial**: This tells the DataTable how many total items
 *    exist across all pages, enabling correct pagination UI.
 *
 * 2. **first is 0-based**: If rows=10, then:
 *    - Page 1: first=0 (items 0-9)
 *    - Page 2: first=10 (items 10-19)
 *    - Page 3: first=20 (items 20-29)
 *
 * 3. **page is 1-based**: Page numbers start at 1 (not 0).
 *
 * 4. **data array length**: Should be at most 'rows' items. The last page
 *    may have fewer items.
 *
 * 5. **Sorting**: sortOrder uses 1 for ascending, -1 for descending (not strings).
 *
 * 6. **Filters are optional**: Only fields with active filters will be present.
 *
 * 7. **Success flag**: Always include 'success: true/false' in your response.
 *
 * 8. **Error handling**: If your API fails, return success: false with empty data.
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
export interface ActionOptions {
  moreMenu?: ActionBtnOption[];
  custom?: (rowData: any) => React.ReactNode;
}
/**
 * Toolbar Configuration Options
 * Controls the display and behavior of the data table toolbar
 */
export interface ToolBarBtnOptions {
  // Title Configuration
  title?: string | React.ReactNode;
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
    /**
     * Dynamic Bulk Action Items Configuration
     *
     * Configure custom actions for selected rows in the bulk actions dropdown.
     *
     * @example
     * // Example 1: Receive only IDs in callback
     * bulkActionItems: [
     *   {
     *     key: 'delete',
     *     label: 'Delete',
     *     icon: 'Trash2',
     *     action: 'delete',
     *     idField: 'id',  // Extract IDs from selected rows
     *     onClick: (selectedIds: number[]) => {
     *       console.log('Selected IDs:', selectedIds); // [1, 2, 3]
     *       deleteUsers(selectedIds);
     *     }
     *   }
     * ]
     *
     * @example
     * // Example 2: Receive full row objects in callback
     * bulkActionItems: [
     *   {
     *     key: 'export',
     *     label: 'Export Selected',
     *     icon: 'Download',
     *     action: 'custom',
     *     // No idField - receives full objects
     *     onClick: (selectedRows: any[]) => {
     *       console.log('Full rows:', selectedRows);
     *       exportToCSV(selectedRows);
     *     }
     *   }
     * ]
     */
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
      onClick?: (selections?: any) => void; // Callback receives either IDs (if idField is set) or full row objects
      idField?: string; // Optional: Field name to extract IDs (e.g., 'id', 'userId'). If provided, onClick receives array of IDs instead of full objects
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
  actionBtnOptions?: ActionOptions; // Object which has following parameter - moreMenu : Array of action buttons for each row and custom: function which returns React node (eg: {moreMenu: [], custom: () => {<></>}})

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
  actionColumnHeader?: string;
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
  staticData: undefined,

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
  actionBtnOptions: {},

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
