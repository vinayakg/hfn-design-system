/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import type { Meta } from '@storybook/react';
import { HFNDataTable } from './index';
import { Eye, Move } from 'lucide-react';
import { HFNIcon } from '../icon';

// ============================================================================
// Data Generation
// ============================================================================

const STATUSES = ['active', 'inactive', 'pending'] as const;
const ROLES = ['Admin', 'User', 'Manager', 'Guest'] as const;
const DEPARTMENTS = ['Engineering', 'Sales', 'Marketing', 'Support'] as const;

type UserStatus = (typeof STATUSES)[number];
type UserRole = (typeof ROLES)[number];

interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  status: UserStatus;
  phone: string;
  joinDate: string;
}

const pick = <T,>(arr: readonly T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

const generateUsers = (count: number): User[] =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    role: pick(ROLES),
    department: pick(DEPARTMENTS),
    status: pick(STATUSES),
    phone: `+1 (555) ${String(Math.floor(Math.random() * 900) + 100).padStart(3, '0')}-${String(Math.floor(Math.random() * 9000) + 1000).padStart(4, '0')}`,
    joinDate: new Date(
      2020 + Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28) + 1
    )
      .toISOString()
      .split('T')[0],
  }));

// Fixed dataset generated once at module level
const STATIC_USERS = generateUsers(50);

// ============================================================================
// Shared Option Sets
// ============================================================================

const ROLE_OPTIONS = ROLES.map((r) => ({ label: r, value: r }));
const STATUS_OPTIONS = STATUSES.map((s) => ({
  label: s.charAt(0).toUpperCase() + s.slice(1),
  value: s,
}));
const DEPARTMENT_OPTIONS = DEPARTMENTS.map((d) => ({ label: d, value: d }));

const ROLE_COLORS: Record<UserRole, string> = {
  Admin: 'text-purple-600 font-semibold',
  Manager: 'text-blue-600 font-semibold',
  User: 'text-gray-600',
  Guest: 'text-gray-400',
};

const STATUS_COLORS: Record<UserStatus, string> = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-red-100 text-red-800',
  pending: 'bg-yellow-100 text-yellow-800',
};

// ============================================================================
// DemoWrapper — client-side demo with feature toggles
// ============================================================================

interface DemoWrapperProps {
  showTabs?: boolean;
  actionButtons?: boolean;
  showSearch?: boolean;
  columnFilters?: boolean;
  showFilter?: boolean;
  layoutToggle?: boolean;
  customColumns?: boolean;
  hideToolbar?: boolean;
  enableSelection?: boolean;
}

const DemoWrapper: React.FC<DemoWrapperProps> = ({
  showTabs = true,
  actionButtons = true,
  showSearch = true,
  columnFilters = true,
  showFilter = true,
  layoutToggle = true,
  customColumns = false,
  hideToolbar = false,
  enableSelection = false,
}) => {
  const tableData = React.useMemo(() => [...STATIC_USERS], []);

  const columns = React.useMemo(() => {
    const nameFilterOpts =
      columnFilters && !customColumns
        ? {
            filterElementOptions: {
              type: 'Input' as const,
              primeFieldProps: { placeholder: 'Filter by name...' },
            },
          }
        : {};

    const roleCol = customColumns
      ? {
          field: 'role',
          header: 'Role',
          sortable: true,
          body: (row: any) => (
            <span
              className={ROLE_COLORS[row.role as UserRole] || 'text-gray-600'}
            >
              {row.role}
            </span>
          ),
        }
      : {
          field: 'role',
          header: 'Role',
          sortable: true,
          ...(columnFilters && {
            filterElementOptions: {
              type: 'Dropdown' as const,
              primeFieldProps: { options: ROLE_OPTIONS },
            },
          }),
        };

    const statusCol = customColumns
      ? {
          field: 'status',
          header: 'Status',
          sortable: true,
          body: (row: any) => (
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[row.status as UserStatus] || 'bg-gray-100 text-gray-800'}`}
            >
              {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
            </span>
          ),
        }
      : {
          field: 'status',
          header: 'Status',
          sortable: true,
          ...(columnFilters && {
            filterElementOptions: {
              type: 'Dropdown' as const,
              primeFieldProps: { options: STATUS_OPTIONS },
            },
          }),
        };

    return [
      { field: 'id', header: 'ID', sortable: true },
      { field: 'name', header: 'Name', sortable: true, ...nameFilterOpts },
      { field: 'email', header: 'Email', sortable: true },
      roleCol,
      ...(!hideToolbar
        ? [{ field: 'department', header: 'Department', sortable: true }]
        : []),
      statusCol,
      ...(!hideToolbar
        ? [
            { field: 'phone', header: 'Phone' },
            { field: 'joinDate', header: 'Join Date', sortable: true },
          ]
        : []),
    ];
  }, [columnFilters, customColumns, hideToolbar]);

  const actionBtnOptions = React.useMemo(
    () =>
      actionButtons
        ? {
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
          }
        : {},
    [actionButtons]
  );

  const tabs = React.useMemo(
    () => [
      { label: 'All', value: '', count: tableData.length },
      {
        label: 'Active',
        value: 'active',
        count: tableData.filter((u) => u.status === 'active').length,
      },
      {
        label: 'Inactive',
        value: 'inactive',
        count: tableData.filter((u) => u.status === 'inactive').length,
      },
      {
        label: 'Pending',
        value: 'pending',
        count: tableData.filter((u) => u.status === 'pending').length,
      },
    ],
    [tableData]
  );

  const key = `${actionButtons}-${columnFilters}-${customColumns}-${hideToolbar}-${enableSelection}`;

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
          tabs: showTabs ? tabs : undefined,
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
              enableSelectAll: true,
              enableBulkActions: true,
              bulkActionsButtonLabel: 'Bulk Actions',
              bulkActionItems: [
                {
                  key: 'delete',
                  label: 'Delete',
                  icon: 'Trash2',
                  action: 'delete' as const,
                  idField: 'id',
                  onClick: (selectedIds: number[]) => {
                    if (
                      confirm(`Delete ${selectedIds?.length || 0} item(s)?`)
                    ) {
                      alert(`Deleted IDs: ${selectedIds?.join(', ')}`);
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
                    confirm(`Delete ${data.selections?.length || 0} item(s)?`)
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
                  key: (col as any).field,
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
                  options: ROLE_OPTIONS,
                },
                {
                  key: 'department',
                  label: 'Department',
                  type: 'select' as const,
                  options: DEPARTMENT_OPTIONS,
                },
                {
                  key: 'status',
                  label: 'Status',
                  type: 'select' as const,
                  options: STATUS_OPTIONS,
                },
              ],
            }
          : undefined,
      }}
    />
  );
};

// ============================================================================
// Skills API Service — calls https://profile.srcm.net/api/v2/skills/
//
// API envelope: { count, next, previous, results: [...] }
// Skill fields: id | name | code | skill_type | complete_name | parent
//
// Supported server-side features:
//   ✓ Pagination  (?page=N&page_size=N)
//   ✓ Sorting     (?ordering=field or ?ordering=-field)
//   ✓ Column filters (field=value query params)
// ============================================================================

// Replace these with real values — do NOT commit live tokens to source control
const SKILLS_API_TOKEN = '';
const SKILLS_API_CLIENT_ID = '';
const SKILLS_API_URL = '';

const skillsApiService = {
  async getSkills({
    lazyEvent,
    signal,
  }: {
    lazyEvent: any;
    signal?: AbortSignal;
  }) {
    const params = new URLSearchParams({
      page: String(lazyEvent?.page ?? 1),
      page_size: String(lazyEvent?.rows ?? 10),
    });

    // Map column filters → query params
    if (lazyEvent?.filters) {
      for (const [field, filter] of Object.entries(lazyEvent.filters) as [
        string,
        any,
      ][]) {
        const val = filter?.value;
        if (val !== null && val !== undefined && val !== '') {
          params.set(field, val);
        }
      }
    }

    // DRF ordering param
    if (lazyEvent?.sortField) {
      params.set(
        'ordering',
        lazyEvent.sortOrder === -1
          ? `-${lazyEvent.sortField}`
          : lazyEvent.sortField
      );
    }

    try {
      const res = await fetch(`${SKILLS_API_URL}?${params}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${SKILLS_API_TOKEN}`,
          'x-client-id': SKILLS_API_CLIENT_ID,
        },
        signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      return {
        data: {
          results: json.results ?? [],
          count: json.count ?? 0,
          isError: false,
        },
      };
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return { data: { results: [], count: 0, isError: false } };
      }
      return { data: { results: [], count: 0, isError: true } };
    }
  },
};

// ============================================================================
// SkillsApiDemoWrapper — live API demo using profile.srcm.net
// ============================================================================

const SkillsApiDemoWrapper: React.FC = () => {
  const [apiLog, setApiLog] = React.useState<string[]>([]);

  const columns = React.useMemo(
    () => [
      { field: 'id', header: 'ID', sortable: true },
      {
        field: 'name',
        header: 'Name',
        sortable: true,
        filterElementOptions: {
          type: 'Input' as const,
          primeFieldProps: { placeholder: 'Filter name...' },
        },
      },
      {
        field: 'code',
        header: 'Code',
        sortable: true,
        filterElementOptions: {
          type: 'Input' as const,
          primeFieldProps: { placeholder: 'Filter code...' },
        },
      },
      {
        field: 'skill_type',
        header: 'Skill Type',
        sortable: true,
        body: (row: any) => (
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
            {row.skill_type}
          </span>
        ),
      },
      {
        field: 'complete_name',
        header: 'Complete Name',
        sortable: true,
      },
      {
        field: 'parent',
        header: 'Parent',
        body: (row: any) =>
          row.parent != null ? (
            <span className="text-sm text-slate-600">{row.parent}</span>
          ) : (
            <span className="text-xs italic text-slate-400">—</span>
          ),
      },
    ],
    []
  );

  const handleLoad = React.useCallback((data: any[], success: boolean) => {
    const entry = `[${new Date().toLocaleTimeString()}] ${success ? '✓' : '✗'} ${data?.length ?? 0} rows`;
    setApiLog((prev) => [entry, ...prev].slice(0, 5));
  }, []);

  return (
    <div className="space-y-3">
      {/* API Activity Log */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          API Activity Log (last 5 calls)
        </p>
        {apiLog.length === 0 ? (
          <p className="text-xs italic text-slate-400">
            Waiting for first call…
          </p>
        ) : (
          <ul className="space-y-0.5">
            {apiLog.map((entry, i) => (
              <li key={i} className="font-mono text-xs text-slate-700">
                {entry}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Info banner */}
      <div className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-800">
        <strong>Live API:</strong>{' '}
        <code className="font-mono">
          https://profile.srcm.net/api/v2/skills/
        </code>{' '}
        — 29 total records. Pagination, column filters, and sorting are handled
        server-side.
      </div>

      <HFNDataTable
        options={{
          url: skillsApiService,
          method: 'getSkills',
          tablePrimeConfig: { lazy: true },
          responsive: true,
          enableCardsView: true,
          layout: 'list',
          columns,
          enableActionColumn: true,
          actionBtnOptions: {
            moreMenu: [
              {
                label: 'View',
                icon: <Eye className="h-4 w-4" />,
                onClick: (_e: any, row: any) =>
                  alert(`Viewing skill: ${row.name}`),
                visibility: true,
              },
            ],
          },
          actionColumnHeader: 'Actions',
          lazyParams: { first: 0, rows: 10, page: 1, filters: {} },
          toolBarBtnOptions: {
            title: 'Skills Directory',
            showTabs: false,
            enableSearch: false,
            enableFilter: true,
            showLayoutToggle: true,
            rightBtnsOptions: [
              {
                type: 'create',
                label: 'Add Skill',
                icon: 'pi pi-plus',
                classNames: 'primary',
                visibility: true,
                onClick: () => alert('Add new skill'),
              },
            ],
          },
          filterModal: {
            title: 'Filter Skills',
            layout: { rows: 1, columns: 3 },
            fields: [
              {
                key: 'name',
                label: 'Name',
                type: 'text' as const,
                placeholder: 'Enter name...',
              },
              // { key: 'code', label: 'Code', type: 'text' as const, placeholder: 'Enter code...' },
              // { key: 'skill_type', label: 'Skill Type', type: 'text' as const, placeholder: 'e.g. skill' },
            ],
          },
        }}
        onLoad={handleLoad}
      />
    </div>
  );
};

// ============================================================================
// Meta
// ============================================================================

const meta: Meta<typeof HFNDataTable> = {
  title: 'Components/DataTable',
  component: HFNDataTable,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    options: {
      control: 'object',
      description: 'Complete DataTable configuration object.',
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

    // Layout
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

    // Action Column
    'options.enableActionColumn': {
      control: 'boolean',
      description: 'Show/hide the actions column',
      table: { category: 'Action Column' },
    },
    'options.actionColumnHeader': {
      control: 'string',
      description: 'Action column header label',
      table: { category: 'Action Column' },
    },
    'options.actionBtnOptions': {
      control: 'object',
      description:
        '{ moreMenu: ActionBtnOption[], custom: (row) => ReactNode }',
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

    // Toolbar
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
      description: 'Parameter key for tab filtering (e.g. "status")',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.enableSearch': {
      control: 'boolean',
      description: 'Enable search functionality',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.showSearch': {
      control: 'boolean',
      description: 'Show/hide the search box',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.searchPlaceholder': {
      control: 'text',
      description: 'Placeholder for search input',
      table: { category: 'Toolbar' },
    },
    'options.toolBarBtnOptions.searchParam': {
      control: 'text',
      description: 'Parameter key for search',
      table: { category: 'Toolbar' },
    },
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
      description: 'Show/hide grid/list layout toggle',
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
      description: 'Sort order: 1 asc, -1 desc',
      table: { category: 'Lazy Loading' },
    },

    // Table Config
    'options.tablePrimeConfig.emptyMessage': {
      control: 'text',
      description: 'Message when table is empty',
      table: { category: 'Table Config' },
    },
    'options.tablePrimeConfig.lazy': {
      control: 'boolean',
      description: 'Enable lazy loading (server-side)',
      table: { category: 'Table Config' },
    },
    'options.tablePrimeConfig.className': {
      control: 'text',
      description: 'CSS classes for the table',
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
      description: 'Modal title',
      table: { category: 'Filter Modal' },
    },
    'options.filterModal.layout': {
      control: 'object',
      description: 'Grid layout for filter form',
      table: { category: 'Filter Modal' },
    },
    'options.filterModal.fields': {
      control: 'object',
      description: 'Filter field configurations',
      table: { category: 'Filter Modal' },
    },

    // Access Control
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
      description: 'Module name for privilege check',
      table: { category: 'Access Control' },
    },
    'options.privilege.moduleName.access': {
      control: 'object',
      description: 'Required access permissions',
      table: { category: 'Access Control' },
    },

    // Default Options documentation
    _defaultOptions_dataSource: {
      table: { category: 'Default Options — Data Source', disable: true },
      description:
        'url: null | method: null | urlPath: "" | payload: null | staticData: undefined',
    },
    _defaultOptions_lazyLoading: {
      table: { category: 'Default Options — Lazy Loading', disable: true },
      description:
        'first: 0 | rows: 10 | page: 1 | filters: {} | sortField: undefined | sortOrder: undefined',
    },
    _defaultOptions_layout: {
      table: { category: 'Default Options — Layout', disable: true },
      description:
        'responsive: false | pageLevelClientSort: false | enableCardsView: false | layout: "list" (desktop) / "grid" (mobile)',
    },
    _defaultOptions_pagination: {
      table: { category: 'Default Options — Pagination', disable: true },
      description:
        'prevPageLink: true | nextPageLink: true | pageLinks: true | rowsPerPage: [10,20,50,100,200] | pageResult: true',
    },
    _defaultOptions_actionColumn: {
      table: { category: 'Default Options — Action Column', disable: true },
      description:
        'enableActionColumn: true | actionColumnHeader: "Actions" | actionHeaderStyle: { minWidth: "100px" }',
    },
    _defaultOptions_toolbar: {
      table: { category: 'Default Options — Toolbar', disable: true },
      description:
        'showTitle: true | showTabs: true | showLayoutToggle: true | showSearch: true | showFilter: true | showActionButtons: true | enableSearch: true | enableFilter: true | searchPlaceholder: "Search..."',
    },
    _defaultOptions_selection: {
      table: { category: 'Default Options — Selection', disable: true },
      description:
        'enableSelection: false | selectionMode: "multiple" | filterModal: undefined',
    },

    // Bulk Actions documentation
    _bulkActions_guide: {
      table: { category: 'Bulk Actions Guide', disable: true },
      description: `
bulkActionItems: [
  {
    key: 'delete',           // unique key
    label: 'Delete',         // display label
    icon: 'Trash2',          // lucide icon name
    action: 'delete',        // 'delete' | 'export-pdf' | 'export-excel' | 'export-csv' | 'custom'
    idField: 'id',           // optional: extracts IDs instead of full objects
    onClick: (ids) => void   // receives ids[] (if idField set) or row[] (if not)
  }
]
Available icons: Trash2, FileText, FileSpreadsheet, Download, Plus, Filter, Search, List, Grid3x3, ChevronDown
      `.trim(),
    },

    // Usage examples documentation
    _usage_clientSide: {
      table: { category: 'Usage — Client-Side', disable: true },
      description: `
<HFNDataTable
  options={{
    staticData: myData,
    columns: [{ field: "name", header: "Name", sortable: true }],
    toolBarBtnOptions: { title: "Users", enableSearch: true }
  }}
/>
      `.trim(),
    },
    _usage_serverSide: {
      table: { category: 'Usage — Server-Side', disable: true },
      description: `
// Service must return: { data: { results: [...], count: N, isError: false } }
// Service receives:    ({ lazyEvent }, urlPath, payload, additionalPayload)

<HFNDataTable
  options={{
    url: userService,
    method: 'getUsers',
    tablePrimeConfig: { lazy: true },
    columns: [...],
    lazyParams: { first: 0, rows: 10, page: 1, filters: {} }
  }}
  onLoad={(data, success) => console.log(data)}
/>
      `.trim(),
    },
  } as any,
};

export default meta;

// ============================================================================
// Stories
// ============================================================================

/**
 * Interactive client-side demo with feature toggles in the Controls panel.
 * All 50 records are loaded up front and filtered/sorted/paginated in the browser.
 */
/**
 * Interactive client-side demo with feature toggles in the Controls panel.
 * All 50 records are loaded up front and filtered/sorted/paginated in the browser.
 */
export const Demo = {
  render: (args: any) => <DemoWrapper {...args} />,
  argTypes: {
    showTabs: {
      control: 'boolean',
      description: 'Show status tabs',
      table: { category: 'Feature Toggles' },
    },
    actionButtons: {
      control: 'boolean',
      description: 'Enable row action buttons',
      table: { category: 'Feature Toggles' },
    },
    showSearch: {
      control: 'boolean',
      description: 'Show global search box',
      table: { category: 'Feature Toggles' },
    },
    columnFilters: {
      control: 'boolean',
      description: 'Enable per-column filter inputs',
      table: { category: 'Feature Toggles' },
    },
    showFilter: {
      control: 'boolean',
      description: 'Show advanced filter button',
      table: { category: 'Feature Toggles' },
    },
    layoutToggle: {
      control: 'boolean',
      description: 'Show list / grid layout toggle',
      table: { category: 'Feature Toggles' },
    },
    customColumns: {
      control: 'boolean',
      description: 'Use styled badge renderers for Role and Status',
      table: { category: 'Feature Toggles' },
    },
    hideToolbar: {
      control: 'boolean',
      description: 'Hide the entire toolbar (minimal mode)',
      table: { category: 'Feature Toggles' },
    },
    enableSelection: {
      control: 'boolean',
      description: 'Enable row checkboxes and bulk actions',
      table: { category: 'Feature Toggles' },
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

/**
 * Live demo against the real `https://profile.srcm.net/api/v2/skills/` API.
 *
 * The `skillsApiService` wraps the DRF paginated envelope
 * (`count` + `results`) into the format `DataLoader` expects
 * (`data.results` + `data.count`).
 *
 * Features demonstrated:
 * - Live pagination across 29 real records
 * - Server-side sorting via `?ordering=field`
 * - Column filters (Name / Code) mapped directly to query params
 * - Filter modal for Name / Code / Skill Type
 * - Grid / List layout toggle
 */
export const SkillsApiDemo = {
  render: () => <SkillsApiDemoWrapper />,
  parameters: {
    controls: { disable: true },
  },
};
