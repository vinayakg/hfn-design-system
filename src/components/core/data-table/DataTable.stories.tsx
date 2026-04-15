/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import type { Meta } from '@storybook/react';
import { HFNDataTable } from './index';
import { Eye, Move } from 'lucide-react';
import { HFNIcon } from '../icon';

// import DataTableDocs from './DataTable.docs.mdx';

/**
 * HFN DataTable Component
 *
 * A powerful, feature-rich data table component supporting both client-side
 * and server-side data management with extensive customization options.
 *
 * Check the Controls panel below for comprehensive documentation organized by sections:
 * - Feature Toggles: Interactive controls to enable/disable features
 * - Default Options: Default configuration values for all features
 * - Component Props: Top-level props documentation
 * - Bulk Actions: Configuration guide for bulk action dropdown
 * - Usage Examples: Client-side and server-side examples
 */

// Static data for demo
const generateUsers = (count: number = 50) => {
  const statuses = ['active', 'inactive', 'pending'];
  const roles = ['Admin', 'User', 'Manager', 'Guest'];
  const departments = ['Engineering', 'Sales', 'Marketing', 'Support'];

  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    role: roles[Math.floor(Math.random() * roles.length)],
    department: departments[Math.floor(Math.random() * departments.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    phone: `+1 (555) ${String(Math.floor(Math.random() * 900) + 100).padStart(3, '0')}-${String(Math.floor(Math.random() * 9000) + 1000).padStart(4, '0')}`,
    joinDate: new Date(
      2020 + Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28) + 1
    )
      .toISOString()
      .split('T')[0],
  }));
};

// Generate static data once at module level to ensure consistency
const staticData = generateUsers(50);

// Wrapper component for Demo with feature toggles
const DemoWrapper = ({
  showTabs = true,
  actionButtons = true,
  showSearch = true,
  columnFilters = true,
  showFilter = true,
  layoutToggle = true,
  customColumns = false,
  hideToolbar = false,
  enableSelection = false,
}: {
  showTabs?: boolean;
  actionButtons?: boolean;
  showSearch?: boolean;
  columnFilters?: boolean;
  showFilter?: boolean;
  layoutToggle?: boolean;
  customColumns?: boolean;
  hideToolbar?: boolean;
  enableSelection?: boolean;
}) => {
  const columns = React.useMemo(() => {
    // Base columns
    const baseColumns: any[] = [
      { field: 'id', header: 'ID', sortable: true },
      { field: 'name', header: 'Name', sortable: true },
      { field: 'email', header: 'Email', sortable: true },
    ];

    // Add role column with optional custom rendering
    if (customColumns) {
      baseColumns.push({
        field: 'role',
        header: 'Role',
        sortable: true,
        body: (rowData: any) => {
          const roleColors: Record<string, string> = {
            Admin: 'text-purple-600 font-semibold',
            Manager: 'text-blue-600 font-semibold',
            User: 'text-gray-600',
            Guest: 'text-gray-400',
          };
          return (
            <span className={roleColors[rowData.role] || 'text-gray-600'}>
              {rowData.role}
            </span>
          );
        },
      });
    } else {
      baseColumns.push({
        field: 'role',
        header: 'Role',
        sortable: true,
        ...(columnFilters && {
          filterElementOptions: {
            type: 'Dropdown' as const,
            primeFieldProps: {
              options: [
                { label: 'Admin', value: 'Admin' },
                { label: 'User', value: 'User' },
                { label: 'Manager', value: 'Manager' },
                { label: 'Guest', value: 'Guest' },
              ],
            },
          },
        }),
      });
    }

    // Add department
    if (!hideToolbar) {
      baseColumns.push({
        field: 'department',
        header: 'Department',
        sortable: true,
      });
    }

    // Add status column with optional custom rendering
    if (customColumns) {
      baseColumns.push({
        field: 'status',
        header: 'Status',
        sortable: true,
        body: (rowData: any) => {
          const statusColors: Record<string, string> = {
            active: 'bg-green-100 text-green-800',
            inactive: 'bg-red-100 text-red-800',
            pending: 'bg-yellow-100 text-yellow-800',
          };
          return (
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[rowData.status] || 'bg-gray-100 text-gray-800'}`}
            >
              {rowData.status.charAt(0).toUpperCase() + rowData.status.slice(1)}
            </span>
          );
        },
      });
    } else {
      baseColumns.push({
        field: 'status',
        header: 'Status',
        sortable: true,
        ...(columnFilters && {
          filterElementOptions: {
            type: 'Dropdown' as const,
            primeFieldProps: {
              options: [
                { label: 'Active', value: 'active' },
                { label: 'Inactive', value: 'inactive' },
                { label: 'Pending', value: 'pending' },
              ],
            },
          },
        }),
      });
    }

    // Add additional columns for full view
    if (!hideToolbar) {
      baseColumns.push({ field: 'phone', header: 'Phone' });
      baseColumns.push({
        field: 'joinDate',
        header: 'Join Date',
        sortable: true,
      });
    }

    // Add name filter if needed
    if (columnFilters && !customColumns) {
      const nameColIndex = baseColumns.findIndex((col) => col.field === 'name');
      if (nameColIndex !== -1) {
        baseColumns[nameColIndex] = {
          ...baseColumns[nameColIndex],
          filterElementOptions: {
            type: 'Input' as const,
            primeFieldProps: { placeholder: 'Filter by name...' },
          },
        };
      }
    }

    return baseColumns;
  }, [columnFilters, customColumns, hideToolbar]);

  const actionBtnOptions = React.useMemo(() => {
    if (!actionButtons) return {};
    return {
      moreMenu: [
        {
          label: 'View',
          icon: <Eye className="h-4 w-4" />,
          onClick: () => {},
          visibility: true,
        },
        {
          label: 'Move',
          icon: <Move className="h-4 w-4" />,
          onClick: () => {},
          visibility: true,
        },
      ],
      custom: () => (
        <div className="flex gap-4">
          <span className="cursor-pointer" onClick={() => {}}>
            <HFNIcon color="#000000" name="edit" size={14} />
          </span>
          <span className="cursor-pointer" onClick={() => {}}>
            <HFNIcon color="#e61f1fff" name="trash-2" size={14} />
          </span>
        </div>
      ),
    };
  }, [actionButtons]);

  // Only change key when structure changes (columns, actions, toolbar visibility)
  // Don't change key for features that DataTable handles internally (tabs, search, filters)
  const key = React.useMemo(
    () =>
      `${actionButtons}-${columnFilters}-${customColumns}-${hideToolbar}-${enableSelection}`,
    [actionButtons, columnFilters, customColumns, hideToolbar, enableSelection]
  );

  // Use slice to ensure a fresh array reference that won't cause stale filter issues
  const tableData = React.useMemo(() => [...staticData], []);

  return (
    <HFNDataTable
      key={key}
      hideToolbar={hideToolbar}
      options={{
        staticData: tableData,
        responsive: true,
        enableCardsView: layoutToggle,
        layout: 'list',
        columns,
        enableActionColumn: actionButtons,
        actionBtnOptions,
        enableSelection,
        actionColumnHeader: 'Actions',
        toolBarBtnOptions: {
          title: 'User Management',
          showTabs,
          tabs: showTabs
            ? [
                { label: 'All', value: '', count: tableData.length },
                {
                  label: 'Active',
                  value: 'active',
                  count: tableData.filter((u) => u.status === 'active').length,
                },
                {
                  label: 'Inactive',
                  value: 'inactive',
                  count: tableData.filter((u) => u.status === 'inactive')
                    .length,
                },
                {
                  label: 'Pending',
                  value: 'pending',
                  count: tableData.filter((u) => u.status === 'pending').length,
                },
              ]
            : undefined,
          tabSelectionParam: showTabs ? 'status' : undefined,
          enableSearch: showSearch,
          searchPlaceholder: 'Search users...',
          enableFilter: showFilter,
          showLayoutToggle: layoutToggle,
          rightBtnsOptions: [
            {
              type: 'create',
              label: 'Add User',
              icon: 'pi pi-plus',
              classNames: 'primary',
              visibility: true,
              onClick: () => alert('Add new user'),
            },
          ],
          ...(enableSelection && {
            selection: {
              title: 'Bulk Actions',
              enableBulkEdit: false,
              enableUpdate: false,
              enableDelete: true,
              enableReport: true,
              // Select All Feature Configuration
              enableSelectAll: true, // Enable/disable select all checkbox
              // Bulk Actions Button Configuration
              enableBulkActions: true, // Show/hide bulk actions dropdown button
              bulkActionsButtonLabel: 'Bulk Actions', // Custom label for bulk actions button
              // Dynamic Bulk Action Items
              bulkActionItems: [
                {
                  key: 'delete',
                  label: 'Delete',
                  icon: 'Trash2',
                  action: 'delete' as const,
                  idField: 'id', // Extract only IDs
                  onClick: (selectedIds: number[]) => {
                    console.log('Selected IDs:', selectedIds);
                    if (
                      confirm(
                        `Are you sure you want to delete ${selectedIds?.length || 0} item(s)?`
                      )
                    ) {
                      alert(
                        `Deleted items with IDs: ${selectedIds?.join(', ')}`
                      );
                    }
                  },
                },
                {
                  key: 'pdf',
                  label: 'Download PDF',
                  icon: 'FileText',
                  action: 'export-pdf' as const,
                },
                {
                  key: 'excel',
                  label: 'Download Excel',
                  icon: 'FileSpreadsheet',
                  action: 'export-excel' as const,
                },
                {
                  key: 'csv',
                  label: 'Download CSV',
                  icon: 'Download',
                  action: 'export-csv' as const,
                },
              ],
              deleteBtnsOptions: {
                type: 'delete',
                label: 'Delete',
                onClick: (data: any) => {
                  if (
                    confirm(
                      `Are you sure you want to delete ${data.selections?.length || 0} item(s)?`
                    )
                  ) {
                    alert(`Deleted ${data.selections?.length || 0} item(s)`);
                  }
                },
              },
              reportBtnsOptions: {
                label: 'Export',
                fileName: 'users_export',
                timestampSuffix: 'auto',
                fileExtension: '.csv',
                headers: columns.map((col) => ({
                  label: col.header,
                  key: col.field,
                })),
                generateReportData: (data: any[]) => data,
              },
            },
          }),
        },
        filterModal: showFilter
          ? {
              title: 'Advanced Filters',
              layout: { rows: 2, columns: 4 },
              fields: [
                {
                  key: 'name',
                  label: 'Name',
                  type: 'text' as const,
                  placeholder: 'Enter name...',
                },
                {
                  key: 'email',
                  label: 'Email',
                  type: 'text' as const,
                  placeholder: 'Enter email...',
                },
                {
                  key: 'role',
                  label: 'Role',
                  type: 'select' as const,
                  options: [
                    { label: 'Admin', value: 'Admin' },
                    { label: 'User', value: 'User' },
                    { label: 'Manager', value: 'Manager' },
                    { label: 'Guest', value: 'Guest' },
                  ],
                },
                {
                  key: 'department',
                  label: 'Department',
                  type: 'select' as const,
                  options: [
                    { label: 'Engineering', value: 'Engineering' },
                    { label: 'Sales', value: 'Sales' },
                    { label: 'Marketing', value: 'Marketing' },
                    { label: 'Support', value: 'Support' },
                  ],
                },
                {
                  key: 'status',
                  label: 'Status',
                  type: 'select' as const,
                  options: [
                    { label: 'Active', value: 'active' },
                    { label: 'Inactive', value: 'inactive' },
                    { label: 'Pending', value: 'pending' },
                  ],
                },
              ],
            }
          : undefined,
      }}
    />
  );
};

const meta: Meta<typeof HFNDataTable> = {
  title: 'Components/DataTable',
  component: HFNDataTable,
  tags: ['autodocs'],
  parameters: {
    // docs: {
    //   page: DataTableDocs,
    // },
    layout: 'padded',
  },
  argTypes: {
    // Main props
    options: {
      control: 'object',
      description:
        'Complete DataTable configuration object. See documentation for all available options.',
    },
    payload: {
      control: 'object',
      description: 'Additional payload for API calls',
    },
    onLoad: {
      action: 'loaded',
      description: 'Callback when data is loaded',
    },
    onSelection: {
      action: 'selection-changed',
      description: 'Callback when rows are selected',
    },
    onFilterApply: {
      action: 'filter-applied',
      description: 'Callback when filters are applied',
    },
    hideToolbar: {
      control: 'boolean',
      description: 'Hide the toolbar',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },

    // Nested options properties - Using dot notation to expose nested properties
    // Data Source
    'options.staticData': {
      control: 'object',
      description: 'Static data array for client-side rendering',
      table: { category: 'Data Source' },
    },
    'options.url': {
      control: 'object',
      description: 'Service object for API calls',
      table: { category: 'Data Source' },
    },
    'options.method': {
      control: 'text',
      description: 'Method name to call on the service object',
      table: { category: 'Data Source' },
    },
    'options.urlPath': {
      control: 'text',
      description: 'Custom URL path',
      table: { category: 'Data Source' },
    },
    'options.payload': {
      control: 'object',
      description: 'Additional payload for API requests',
      table: { category: 'Data Source' },
    },

    // Layout & Responsive
    'options.responsive': {
      control: 'boolean',
      description: 'Enable responsive table behavior',
      table: { category: 'Layout' },
    },
    'options.enableCardsView': {
      control: 'boolean',
      description: 'Enable grid/card view toggle',
      table: { category: 'Layout' },
    },
    'options.layout': {
      control: { type: 'inline-radio' },
      options: ['list', 'grid'],
      description: 'Initial layout mode',
      table: { category: 'Layout' },
    },
    'options.pageLevelClientSort': {
      control: 'boolean',
      description: 'Enable client-side sorting at page level',
      table: { category: 'Layout' },
    },

    // Columns
    'options.columns': {
      control: 'object',
      description: 'Array of column configurations',
      table: { category: 'Columns' },
    },
    'options.enableActionColumn': {
      control: 'boolean',
      description: 'Show/hide the actions column',
      table: { category: 'Action Column' },
    },
    'options.actionColumnHeader': {
      control: 'string',
      description: 'Dynamic Action column header',
      table: { category: 'Action Column' },
    },
    'options.actionBtnOptions': {
      control: 'object',
      description:
        'Object which has following parameter - moreMenu : Array of action buttons for each row and custom: function which returns React node (eg: {moreMenu: [], custom: () => {<></>}})',
      table: { category: 'Action Column' },
    },

    // Selection
    'options.enableSelection': {
      control: 'boolean',
      description: 'Enable row selection feature',
      table: { category: 'Selection' },
    },
    'options.selectionMode': {
      control: { type: 'inline-radio' },
      options: ['single', 'multiple'],
      description: 'Selection mode',
      table: { category: 'Selection' },
    },

    // Toolbar - Title
    'options.toolBarBtnOptions.title': {
      control: 'text',
      description: 'Toolbar title text',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.showTitle': {
      control: 'boolean',
      description: 'Show/hide title section',
      table: { category: 'Toolbar' },
    },

    // Toolbar - Tabs
    'options.toolBarBtnOptions.tabs': {
      control: 'object',
      description: 'Tabs for filtering data',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.showTabs': {
      control: 'boolean',
      description: 'Show/hide tabs section',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.tabSelectionParam': {
      control: 'text',
      description: 'Parameter key for tab filtering (e.g., "status")',
      table: { category: 'Toolbar' },
    },

    // Toolbar - Search
    'options.toolBarBtnOptions.enableSearch': {
      control: 'boolean',
      description: 'Enable the search functionality',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.showSearch': {
      control: 'boolean',
      description: 'Show/hide the search box',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.searchPlaceholder': {
      control: 'text',
      description: 'Placeholder text for search input',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.searchParam': {
      control: 'text',
      description: 'Parameter key for search',
      table: { category: 'Toolbar' },
    },

    // Toolbar - Filter
    'options.toolBarBtnOptions.enableFilter': {
      control: 'boolean',
      description: 'Enable the filter button',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.showFilter': {
      control: 'boolean',
      description: 'Show/hide the filter button',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.showLayoutToggle': {
      control: 'boolean',
      description: 'Show/hide grid/list layout toggle buttons',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.showActionButtons': {
      control: 'boolean',
      description: 'Show/hide right-side action buttons',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.rightBtnsOptions': {
      control: 'object',
      description: 'Right-side action buttons configuration',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.selection': {
      control: 'object',
      description: 'Selection and bulk actions configuration',
      table: { category: 'Toolbar' },
    },

    // Pagination
    'options.pagination': {
      control: 'object',
      description: 'Pagination display options',
      table: { category: 'Pagination' },
    },
    'options.pagination.rowsPerPageDropdown.isRowPerPage': {
      control: 'boolean',
      description: 'Show/hide rows per page dropdown',
      table: { category: 'Pagination' },
    },
    'options.pagination.rowsPerPageDropdown.dropdownOptions': {
      control: 'object',
      description: 'Available rows per page options',
      table: { category: 'Pagination' },
    },
    'options.pagination.currentPageReport.isPageResult': {
      control: 'boolean',
      description: 'Show/hide current page report text',
      table: { category: 'Pagination' },
    },

    // Lazy Loading
    'options.lazyParams': {
      control: 'object',
      description: 'Initial lazy loading parameters',
      table: { category: 'Lazy Loading' },
    },
    'options.lazyParams.first': {
      control: 'number',
      description: 'Index of first record (0-based)',
      table: { category: 'Lazy Loading' },
    },
    'options.lazyParams.rows': {
      control: 'number',
      description: 'Number of rows per page',
      table: { category: 'Lazy Loading' },
    },
    'options.lazyParams.page': {
      control: 'number',
      description: 'Current page number (1-based)',
      table: { category: 'Lazy Loading' },
    },
    'options.lazyParams.sortField': {
      control: 'text',
      description: 'Field to sort by',
      table: { category: 'Lazy Loading' },
    },
    'options.lazyParams.sortOrder': {
      control: { type: 'inline-radio' },
      options: [-1, 1],
      description: 'Sort order: 1 for ascending, -1 for descending',
      table: { category: 'Lazy Loading' },
    },

    // Table Config
    'options.tablePrimeConfig.emptyMessage': {
      control: 'text',
      description: 'Message displayed when table is empty',
      table: { category: 'Table Config' },
    },
    'options.tablePrimeConfig.lazy': {
      control: 'boolean',
      description: 'Enable lazy loading for server-side operations',
      table: { category: 'Table Config' },
    },
    'options.tablePrimeConfig.className': {
      control: 'text',
      description: 'Additional CSS classes for the table',
      table: { category: 'Table Config' },
    },
    'options.tablePrimeConfig.enableSelection': {
      control: 'boolean',
      description: 'Enable row selection in PrimeReact table',
      table: { category: 'Table Config' },
    },

    // Filter Modal
    'options.filterModal': {
      control: 'object',
      description: 'Filter modal configuration',
      table: { category: 'Filter Modal' },
    },
    'options.filterModal.title': {
      control: 'text',
      description: 'Modal title text',
      table: { category: 'Filter Modal' },
    },
    'options.filterModal.layout': {
      control: 'object',
      description: 'Layout configuration for filter form',
      table: { category: 'Filter Modal' },
    },
    'options.filterModal.fields': {
      control: 'object',
      description: 'Array of filter field configurations',
      table: { category: 'Filter Modal' },
    },

    // Privilege
    'options.privilege': {
      control: 'object',
      description: 'Access control configuration',
      table: { category: 'Access Control' },
    },
    'options.privilege.isActive': {
      control: 'boolean',
      description: 'Enable/disable privilege checking',
      table: { category: 'Access Control' },
    },
    'options.privilege.moduleName.module': {
      control: 'text',
      description: 'Module name to check privileges for',
      table: { category: 'Access Control' },
    },
    'options.privilege.moduleName.access': {
      control: 'object',
      description: 'Array of required access permissions',
      table: { category: 'Access Control' },
    },
  } as any, // Type assertion needed for dot notation in argTypes keys
};

export default meta;

/**
 * Interactive demo with all features available via controls.
 * Toggle features on/off to see how they work together.
 */
export const Demo = {
  render: (args: any) => <DemoWrapper {...args} />,
  argTypes: {
    showTabs: {
      control: 'boolean',
      description: 'Show tabs for filtering',
      table: { category: 'Feature Toggles' },
    },
    actionButtons: {
      control: 'boolean',
      description: 'Enable action buttons',
      table: { category: 'Feature Toggles' },
    },
    showSearch: {
      control: 'boolean',
      description: 'Show search box',
      table: { category: 'Feature Toggles' },
    },
    columnFilters: {
      control: 'boolean',
      description: 'Enable column filters',
      table: { category: 'Feature Toggles' },
    },
    showFilter: {
      control: 'boolean',
      description: 'Show filter button',
      table: { category: 'Feature Toggles' },
    },
    layoutToggle: {
      control: 'boolean',
      description: 'Show layout toggle button',
      table: { category: 'Feature Toggles' },
    },
    customColumns: {
      control: 'boolean',
      description: 'Use custom column rendering with styled badges',
      table: { category: 'Feature Toggles' },
    },
    hideToolbar: {
      control: 'boolean',
      description: 'Hide toolbar completely (minimal mode)',
      table: { category: 'Feature Toggles' },
    },
    enableSelection: {
      control: 'boolean',
      description: 'Enable row selection with checkboxes and bulk actions',
      table: { category: 'Feature Toggles' },
    },

    // ===== DEFAULT OPTIONS DOCUMENTATION =====
    _defaultOptions_accessControl: {
      table: {
        category: 'Default Options - Access Control',
        disable: true,
      },
      description: `
privilege.isActive: false
privilege.moduleName.module: ''
privilege.moduleName.access: []
      `.trim(),
    },
    _defaultOptions_tableConfig: {
      table: {
        category: 'Default Options - Table Configuration',
        disable: true,
      },
      description: `
tablePrimeConfig.emptyMessage: 'No data are found.'
tablePrimeConfig.lazy: true
tablePrimeConfig.className: ''
tablePrimeConfig.enableSelection: false
      `.trim(),
    },
    _defaultOptions_dataSource: {
      table: {
        category: 'Default Options - Data Source',
        disable: true,
      },
      description: `
url: null
method: null
urlPath: ''
payload: null
staticData: undefined
      `.trim(),
    },
    _defaultOptions_lazyLoading: {
      table: {
        category: 'Default Options - Lazy Loading',
        disable: true,
      },
      description: `
lazyParams.first: 0
lazyParams.rows: 10
lazyParams.page: 1
lazyParams.filters: {}
lazyParams.sortField: undefined
lazyParams.sortOrder: undefined
      `.trim(),
    },
    _defaultOptions_layout: {
      table: {
        category: 'Default Options - Layout & Responsive',
        disable: true,
      },
      description: `
responsive: false
pageLevelClientSort: false
enableCardsView: false
layout: 'list' (desktop), 'grid' (mobile <768px)
      `.trim(),
    },
    _defaultOptions_pagination: {
      table: {
        category: 'Default Options - Pagination',
        disable: true,
      },
      description: `
pagination.prevPageLink.isPrevPageLink: true
pagination.nextPageLink.isNextPageLink: true
pagination.pageLinks.isPageLinks: true
pagination.rowsPerPageDropdown.isRowPerPage: true
pagination.rowsPerPageDropdown.dropdownOptions: [10, 20, 50, 100, 200]
pagination.currentPageReport.isPageResult: true
pagination.currentPageReport.shortResult: false
pagination.currentPageReport.isPageNavigator: false
      `.trim(),
    },
    _defaultOptions_actionColumn: {
      table: {
        category: 'Default Options - Action Column',
        disable: true,
      },
      description: `
enableActionColumn: true
actionHeaderStyle: { minWidth: '100px' }
actionColumnHeader: 'Actionsfsadfasdfas'
actionBtnOptions: []
      `.trim(),
    },
    _defaultOptions_toolbar: {
      table: {
        category: 'Default Options - Toolbar',
        disable: true,
      },
      description: `
toolBarBtnOptions.showTitle: true
toolBarBtnOptions.showTabs: true
toolBarBtnOptions.showLayoutToggle: true
toolBarBtnOptions.showSearch: true
toolBarBtnOptions.showFilter: true
toolBarBtnOptions.showActionButtons: true
toolBarBtnOptions.enableSearch: true
toolBarBtnOptions.enableFilter: true
toolBarBtnOptions.searchPlaceholder: 'Search...'
toolBarBtnOptions.tabSelectionParam: undefined
toolBarBtnOptions.searchParam: undefined
      `.trim(),
    },
    _defaultOptions_selection: {
      table: {
        category: 'Default Options - Selection',
        disable: true,
      },
      description: `
enableSelection: false
selectionMode: 'multiple'
filterModal: undefined
      `.trim(),
    },

    // ===== COMPONENT PROPS DOCUMENTATION =====
    _componentProps: {
      table: {
        category: 'Component Props (Top-level)',
        disable: true,
      },
      description: `
options: DataTableOptions (required) - Main configuration object
payload?: any - Additional payload for API calls
onLoad?: (data: any, success: boolean) => void - Callback when data loads
onSelection?: (event: any) => void - Callback when selection changes
onFilterApply?: (filters: Record<string, any>) => void - Callback when filters applied
hideToolbar?: boolean - Hide the entire toolbar (default: false)
className?: string - Additional CSS classes for the component wrapper
      `.trim(),
    },

    // ===== BULK ACTIONS DOCUMENTATION =====
    _bulkActions_structure: {
      table: {
        category: 'Bulk Actions Configuration',
        disable: true,
      },
      description: `
STRUCTURE:
bulkActionItems: [
  {
    key: 'delete',              // Unique identifier
    label: 'Delete',            // Display label
    icon: 'Trash2',             // Icon name
    action: 'delete',           // Action type
    onClick?: (selections) => void,  // Optional custom handler
    idField?: 'id'              // Optional: Extract only IDs (e.g., 'id', 'userId')
  }
]

CALLBACK BEHAVIOR:
- If idField is NOT specified: onClick receives array of full row objects
  Example: onClick: (rows) => console.log(rows) // [{id: 1, name: 'User 1', ...}, ...]
  
- If idField IS specified: onClick receives array of IDs only
  Example: onClick: (ids) => console.log(ids) // [1, 2, 3, ...]
  
EXAMPLE WITH IDs:
{
  key: 'delete',
  label: 'Delete',
  icon: 'Trash2',
  action: 'delete',
  idField: 'id',  // Extract IDs from selected rows
  onClick: (selectedIds: number[]) => {
    console.log('Selected IDs:', selectedIds); // [1, 2, 3]
    deleteUsers(selectedIds);
  }
}

EXAMPLE WITH FULL OBJECTS:
{
  key: 'export',
  label: 'Export',
  icon: 'Download',
  action: 'custom',
  // No idField specified
  onClick: (selectedRows: any[]) => {
    console.log('Full rows:', selectedRows); // [{id: 1, name: '...'}, ...]
    exportData(selectedRows);
  }
}

AVAILABLE ICONS:
Trash2, FileText, FileSpreadsheet, Download, Plus, Filter, Search, List, Grid3x3, ChevronDown

AVAILABLE ACTIONS:
'delete' | 'export-pdf' | 'export-excel' | 'export-csv' | 'custom'
      `.trim(),
    },

    // ===== USAGE EXAMPLES DOCUMENTATION =====
    _usage_clientSide: {
      table: {
        category: 'Usage Examples - Client-Side',
        disable: true,
      },
      description: `
<HFNDataTable
  options={{
    staticData: myData,
    columns: [
      { field: "name", header: "Name", sortable: true },
      { field: "email", header: "Email" }
    ],
    toolBarBtnOptions: {
      title: "Users",
      enableSearch: true
    }
  }}
/>
      `.trim(),
    },
    _usage_serverSide: {
      table: {
        category: 'Usage Examples - Server-Side',
        disable: true,
      },
      description: `
<HFNDataTable
  options={{
    url: userService,
    method: 'getUsers',
    tablePrimeConfig: { lazy: true },
    columns: [...],
    lazyParams: {
      first: 0,
      rows: 10,
      page: 1,
      filters: {}
    }
  }}
  payload={{ organizationId: '123' }}
  onLoad={(data, success) => console.log(data)}
/>
      `.trim(),
    },
  },
  args: {
    showTabs: true,
    actionButtons: true,
    showSearch: true,
    columnFilters: true,
    showFilter: true,
    layoutToggle: true,
    customColumns: false,
    hideToolbar: false,
    enableSelection: false,
  },
};
