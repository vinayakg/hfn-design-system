/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * DataTable Component
 *
 * Advanced data table component with features like:
 * - Server-side pagination
 * - Sorting (client and server-side)
 * - Filtering with multiple filter types
 * - Grid and List views
 * - Row selection (single/multiple)
 * - Action buttons per row
 * - Bulk actions
 * - Export functionality
 * - Responsive design
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Toolbar, { ToolbarHandle } from './Toolbar';
import GridView from './GridView';
import ListView from './ListView';
import Pagination from './Pagination';
import ActionColumn from './ActionColumn';
import { loadTableData } from './DataLoader';
import {
  createTabChangeHandler,
  createSearchChangeHandler,
} from './TableHandlers';
import { optionsDefaultValue, DataTableOptions, ColumnConfig } from './options';

interface DataTableProps {
  options: DataTableOptions;
  payload?: any;
  onLoad?: (data: any, success: boolean) => void;
  onSelection?: (event: any) => void;
  onFilterApply?: (filters: Record<string, any>) => void;
  hideToolbar?: boolean;
  className?: string;
}

export const DataTable: React.FC<DataTableProps> = ({
  options: propOptions,
  payload: propPayload,
  onLoad,
  onSelection,
  onFilterApply,
  hideToolbar,
  className,
}) => {
  // Merge options with defaults
  const options = { ...optionsDefaultValue, ...propOptions };

  const toolBarRef = useRef<ToolbarHandle>(null);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isMounted = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const filterDebounceRef = useRef<NodeJS.Timeout | null>(null);

  // State
  const [state, setState] = useState({
    privilege: options.privilege,
    tablePrimeConfig: {
      ...options.tablePrimeConfig,
      className: options.responsive
        ? (options.tablePrimeConfig?.className || '') + ' responsive-datatable'
        : options.tablePrimeConfig?.className || '',
    },
    url: options.url,
    method: options.method || null,
    urlPath: options.urlPath || '',
    payload: options.payload,
    staticData: options.staticData || null,
    responsive: options.responsive || false,
    enableCardsView: options.enableCardsView || false,
    layout: options.enableCardsView
      ? options.layout ||
        (options.responsive
          ? typeof window !== 'undefined' && window.innerWidth < 768
            ? 'grid'
            : 'list'
          : 'list')
      : options.layout || 'list',
    columns: options.columns || [],
    pagination: options.pagination,
    enableActionColumn:
      options.enableActionColumn !== undefined
        ? options.enableActionColumn
        : true,
    actionBtnOptions: options.actionBtnOptions || {},
    loading: false,
    lazyParams: options.lazyParams || optionsDefaultValue.lazyParams!,
    first: options.lazyParams?.first || 0,
    rows: options.lazyParams?.rows || 10,
    currentPage: options.lazyParams?.page || 1,
    pageInputTooltip: 'Press "Enter" key to go to this page.',
    totalRecords: 0,
    data: null as any[] | null,
    globalFilter: null,
    toolBarBtnOptions: options.toolBarBtnOptions,
    selections: null as any[] | null,
    enableSelection: options.enableSelection || false,
    activeTab: options.toolBarBtnOptions?.tabs?.[0]?.value || '',
    searchValue: '',
    selectAllAcrossPages: false, // Track if all items across all pages are selected
  });

  const pageLevelClientSort = options.pageLevelClientSort || false;
  const _actionHeaderStyle = options.actionHeaderStyle;
  const _actionColumnHeader = options.actionColumnHeader || 'Actions';

  // Helper functions
  const getStateValues = useCallback(
    (stateNames?: string | string[]): any => {
      let currentStates: any = {};
      if (typeof stateNames === 'string')
        currentStates[stateNames] = state[stateNames as keyof typeof state];
      else if (Array.isArray(stateNames))
        stateNames.forEach((item) =>
          typeof item === 'string'
            ? (currentStates[item] = state[item as keyof typeof state])
            : null
        );
      else if (stateNames === undefined) currentStates = { ...state };

      return currentStates;
    },
    [state]
  );

  const lookup = useCallback((obj: any, key: string): any => {
    return key.split('.').reduce((o, k) => o && o[k], obj);
  }, []);

  const transformBodyTemplate = useCallback(
    (rowData: any, column: ColumnConfig) => {
      let data = lookup(rowData, column.field);

      // Handle objects - try to extract a display value
      if (data && typeof data === 'object' && !React.isValidElement(data)) {
        // Try common display property names
        data = data.name || data.label || data.value || JSON.stringify(data);
      }

      if (typeof data === 'string') {
        data = data.charAt(0).toUpperCase() + data.slice(1);
      }
      return data ?? '';
    },
    [lookup]
  );

  const defaultBodyTemplate = useCallback(
    (rowData: any, column: ColumnConfig) => {
      let data = lookup(rowData, column.field);

      // Handle objects - try to extract a display value
      if (data && typeof data === 'object' && !React.isValidElement(data)) {
        // Try common display property names
        data = data.name || data.label || data.value || JSON.stringify(data);
      }

      return data ?? '';
    },
    [lookup]
  );

  const actionColumnTemplate = useCallback(
    (rowData: any) => {
      return (
        <ActionColumn
          rowData={rowData}
          actionBtnOptions={state.actionBtnOptions}
        />
      );
    },
    [state.actionBtnOptions]
  );

  // Load data function
  const loadData = useCallback(
    async (additionalPayload?: any) => {
      // Abort any in-flight API request before starting a new one
      abortControllerRef.current?.abort();
      abortControllerRef.current = new AbortController();
      const { signal } = abortControllerRef.current;

      setState((prev) => ({ ...prev, loading: true }));

      // Check if static data is provided
      if (state.staticData && Array.isArray(state.staticData)) {
        // Handle static data with client-side pagination, sorting, and filtering
        let filteredData = [...state.staticData];

        // Apply search filter if searchValue exists
        if (state.searchValue) {
          const searchTerm = state.searchValue.toLowerCase();
          filteredData = filteredData.filter((item) => {
            return Object.values(item).some((value) =>
              String(value).toLowerCase().includes(searchTerm)
            );
          });
        }

        // Apply tab filter if activeTab exists and tabSelectionParam is set
        if (state.activeTab && state.toolBarBtnOptions?.tabSelectionParam) {
          const param = state.toolBarBtnOptions.tabSelectionParam;
          if (state.activeTab !== '') {
            filteredData = filteredData.filter(
              (item) => lookup(item, param) === state.activeTab
            );
          }
        }

        // Apply column filters
        if (state.lazyParams.filters) {
          Object.keys(state.lazyParams.filters).forEach((key) => {
            const filter = state.lazyParams.filters[key];
            if (filter && filter.value !== null && filter.value !== '') {
              filteredData = filteredData.filter((item) => {
                const itemValue = lookup(item, key);
                const filterValue = filter.value;

                switch (filter.matchMode) {
                  case 'contains':
                    return String(itemValue)
                      .toLowerCase()
                      .includes(String(filterValue).toLowerCase());
                  case 'equals':
                    return itemValue === filterValue;
                  case 'startsWith':
                    return String(itemValue)
                      .toLowerCase()
                      .startsWith(String(filterValue).toLowerCase());
                  default:
                    return true;
                }
              });
            }
          });
        }

        // Apply sorting
        if (state.lazyParams.sortField) {
          const sortField = state.lazyParams.sortField;
          filteredData.sort((a, b) => {
            const aValue = lookup(a, sortField!);
            const bValue = lookup(b, sortField!);

            if (state.lazyParams.sortOrder === 1) {
              return aValue > bValue ? 1 : -1;
            } else {
              return aValue < bValue ? 1 : -1;
            }
          });
        }

        // Apply pagination
        const totalRecords = filteredData.length;
        const startIndex = state.lazyParams.first;
        const endIndex = startIndex + state.lazyParams.rows;
        const paginatedData = filteredData.slice(startIndex, endIndex);

        setState((prev) => ({
          ...prev,
          totalRecords,
          data: paginatedData,
          loading: false,
        }));

        if (typeof onLoad === 'function') {
          onLoad(paginatedData, true);
        }
      } else {
        // Handle API data
        const result = await loadTableData(
          {
            url: state.url,
            method: state.method,
            urlPath: state.urlPath,
            payload: state.payload,
          },
          state.lazyParams,
          { ...propPayload, ...additionalPayload },
          signal
        );

        // Discard response if a newer request has already been fired
        if (signal.aborted) return;

        setState((prev) => ({
          ...prev,
          totalRecords: result.totalRecords,
          data: result.data,
          loading: false,
        }));

        if (result.success) {
          removeSelection();
        }

        if (typeof onLoad === 'function') {
          onLoad(result.data, result.success);
        }
      }
    },
    [state, propPayload, onLoad, lookup]
  );

  // Event handlers
  const onPageChange = useCallback(
    (event: { first: number; rows: number; page: number }) => {
      if (state.tablePrimeConfig.lazy || state.staticData) {
        setState((prev) => ({
          ...prev,
          loading: true,
          lazyParams: {
            ...prev.lazyParams,
            first: event.first,
            rows: event.rows,
            page: event.page + 1,
          },
          first: event.first,
          rows: event.rows,
          currentPage: event.page + 1,
        }));
        // Load data will be called by useEffect
      } else {
        setState((prev) => ({
          ...prev,
          first: event.first,
          rows: event.rows,
          currentPage: event.page + 1,
        }));
      }
    },
    [state.tablePrimeConfig.lazy, state.staticData]
  );

  const onSort = useCallback(
    (event: any) => {
      if (event.sortField) {
        const lazyParams = { ...state.lazyParams, ...event };
        if (pageLevelClientSort) {
          if (Array.isArray(state.data)) {
            if (event.sortOrder === 1) {
              setState((prev) => ({
                ...prev,
                lazyParams,
                data: prev.data!.sort((rowOne, rowTwo) => {
                  return (lookup(rowOne, event.sortField) || '') >
                    (lookup(rowTwo, event.sortField) || '')
                    ? 1
                    : -1;
                }),
              }));
            } else if (event.sortOrder === -1) {
              setState((prev) => ({
                ...prev,
                lazyParams,
                data: prev.data!.sort((rowOne, rowTwo) => {
                  return (lookup(rowOne, event.sortField) || '') >
                    (lookup(rowTwo, event.sortField) || '')
                    ? -1
                    : 1;
                }),
              }));
            } else {
              setState((prev) => ({ ...prev, loading: true, lazyParams }));
              // Load data will be called by useEffect
            }
          }
        } else {
          setState((prev) => ({ ...prev, loading: true, lazyParams }));
          // Load data will be called by useEffect
        }
      }
    },
    [state.lazyParams, state.data, pageLevelClientSort, lookup]
  );

  const onFilter = useCallback((event: any) => {
    const lazyParams = { ...event };
    lazyParams['first'] = 0;
    lazyParams['page'] = 1;
    setState((prev) => ({ ...prev, loading: true, lazyParams, first: 0 }));
    // Load data will be called by useEffect
  }, []);

  const _onSelectionChange = useCallback(
    (e: any) => {
      setState((prev) => ({
        ...prev,
        selections: e.value?.length !== 0 ? e.value : null,
      }));
      onSelection?.(e);
    },
    [onSelection]
  );

  const handleSelectAll = useCallback(
    (checked: boolean) => {
      if (checked) {
        // Select all rows across all pages
        if (state.staticData && Array.isArray(state.staticData)) {
          let allData = [...state.staticData];

          // Apply same filters as in loadData
          if (state.searchValue) {
            const searchTerm = state.searchValue.toLowerCase();
            allData = allData.filter((item) => {
              return Object.values(item).some((value) =>
                String(value).toLowerCase().includes(searchTerm)
              );
            });
          }

          if (state.activeTab && state.toolBarBtnOptions?.tabSelectionParam) {
            const param = state.toolBarBtnOptions.tabSelectionParam;
            if (state.activeTab !== '') {
              allData = allData.filter(
                (item) => lookup(item, param) === state.activeTab
              );
            }
          }

          if (state.lazyParams.filters) {
            Object.keys(state.lazyParams.filters).forEach((key) => {
              const filter = state.lazyParams.filters[key];
              if (filter && filter.value !== null && filter.value !== '') {
                allData = allData.filter((item) => {
                  const itemValue = lookup(item, key);
                  const filterValue = filter.value;

                  switch (filter.matchMode) {
                    case 'contains':
                      return String(itemValue)
                        .toLowerCase()
                        .includes(String(filterValue).toLowerCase());
                    case 'equals':
                      return itemValue === filterValue;
                    case 'startsWith':
                      return String(itemValue)
                        .toLowerCase()
                        .startsWith(String(filterValue).toLowerCase());
                    default:
                      return true;
                  }
                });
              }
            });
          }

          setState((prev) => ({
            ...prev,
            selections: allData,
            selectAllAcrossPages: true,
          }));
          onSelection?.({ value: allData });
        } else if (state.data && state.data.length > 0) {
          // Fallback to current page if no static data
          const allRows = state.data;
          setState((prev) => ({
            ...prev,
            selections: allRows,
            selectAllAcrossPages: false,
          }));
          onSelection?.({ value: allRows });
        }
      } else {
        // Deselect all
        setState((prev) => ({
          ...prev,
          selections: null,
          selectAllAcrossPages: false,
        }));
        onSelection?.({ value: [] });
      }
    },
    [
      state.data,
      state.staticData,
      state.searchValue,
      state.activeTab,
      state.toolBarBtnOptions,
      state.lazyParams.filters,
      lookup,
      onSelection,
    ]
  );

  const removeSelection = useCallback(() => {
    setState((prev) => ({ ...prev, selections: null }));
    toolBarRef.current?.resetStatus?.();
  }, []);

  const handleFilterElement = useCallback(
    (value: any, colName: string, type: string, column: ColumnConfig) => {
      const filterField = column.filterField || colName;
      setState((prev) => ({ ...prev, [colName]: value }));

      // Determine matchMode based on filter type
      let matchMode: string;
      switch (type) {
        case 'dropdown':
          matchMode = 'equals';
          break;
        case 'text':
        case 'autoComplete':
          matchMode = 'contains';
          break;
        case 'inputnumber':
          matchMode = 'equals';
          break;
        default:
          matchMode = 'contains';
      }

      const trimmedValue = typeof value === 'string' ? value.trim() : value;

      const applyFilter = () => {
        const filters = { ...state.lazyParams.filters };
        filters[filterField] = { value: trimmedValue, matchMode };
        onFilter({ ...state.lazyParams, filters });
      };

      // Debounce free-text inputs to avoid firing on every keystroke
      if (type === 'text' || type === 'autoComplete') {
        if (filterDebounceRef.current) clearTimeout(filterDebounceRef.current);
        filterDebounceRef.current = setTimeout(applyFilter, 400);
      } else {
        applyFilter();
      }
    },
    [state.lazyParams, onFilter]
  );

  const handleTableState = useCallback(
    (stateName: string, value: any) => {
      setState((prev) => ({ ...prev, [stateName]: value }));

      // If selection is being toggled off, clear selections
      if (stateName === 'enableSelection' && !value) {
        setState((prev) => ({ ...prev, selections: null }));
        onSelection?.({ value: [] });
      }
    },
    [onSelection]
  );

  const onTabChange = useCallback(
    (tabValue: string) => {
      const handler = createTabChangeHandler(
        state.toolBarBtnOptions,
        state.lazyParams,
        (updates) => setState((prev) => ({ ...prev, ...updates })),
        loadData
      );
      handler(tabValue);
    },
    [state.toolBarBtnOptions, state.lazyParams, loadData]
  );

  const onSearchChange = useCallback(
    (searchValue: string) => {
      const handler = createSearchChangeHandler(
        state.toolBarBtnOptions,
        state.lazyParams,
        (updates) => setState((prev) => ({ ...prev, ...updates })),
        loadData,
        searchTimeoutRef
      );
      handler(searchValue);
    },
    [state.toolBarBtnOptions, state.lazyParams, loadData]
  );

  const handleFilterApply = useCallback(
    (filters: Record<string, any>) => {
      // Convert filter values to the format expected by the API
      const apiFilters: Record<string, any> = {};

      Object.keys(filters).forEach((key) => {
        const value = filters[key];
        if (value && value !== '') {
          apiFilters[key] = { value, matchMode: 'contains' };
        }
      });

      // Update lazyParams with the new filters and reset to first page
      const newLazyParams = {
        ...state.lazyParams,
        first: 0,
        page: 1,
        filters: {
          ...state.lazyParams.filters,
          ...apiFilters,
        },
      };

      setState((prev) => ({
        ...prev,
        loading: true,
        lazyParams: newLazyParams,
        first: 0,
        currentPage: 1,
      }));

      // Call the parent's onFilterApply if provided
      onFilterApply?.(filters);
    },
    [state.lazyParams, onFilterApply]
  );

  // Effects
  useEffect(() => {
    loadData();

    const handleResize = () => {
      const { responsive, enableCardsView } = state;

      if (responsive && enableCardsView) {
        const isMobile = window.innerWidth < 768;
        const newLayout = isMobile ? 'grid' : 'list';

        if (state.layout !== newLayout) {
          setState((prev) => ({ ...prev, layout: newLayout }));
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
      if (filterDebounceRef.current) clearTimeout(filterDebounceRef.current);
      abortControllerRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount

  // Effect to update state when options prop changes (for feature toggles)
  useEffect(() => {
    const mergedOptions = { ...optionsDefaultValue, ...propOptions };
    setState((prev) => ({
      ...prev,
      toolBarBtnOptions: mergedOptions.toolBarBtnOptions,
      enableCardsView: mergedOptions.enableCardsView || false,
      layout: mergedOptions.enableCardsView
        ? mergedOptions.layout ||
          (mergedOptions.responsive
            ? typeof window !== 'undefined' && window.innerWidth < 768
              ? 'grid'
              : 'list'
            : 'list')
        : mergedOptions.layout || 'list',
    }));
  }, [propOptions]);

  // Effect to reload data when lazyParams change
  useEffect(() => {
    if (state.loading) {
      loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.lazyParams, state.first, state.rows, state.currentPage]);

  // Effect to reload data when activeTab or searchValue changes
  // isMounted skips the first execution — the mount effect already handles initial load
  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.activeTab, state.searchValue]);

  // Render functions
  const renderGridView = () => {
    const {
      data,
      columns,
      enableActionColumn,
      actionBtnOptions,
      loading,
      enableSelection,
      selections,
    } = state;

    // Get select all configuration from options
    const enableSelectAll =
      options.toolBarBtnOptions?.selection?.enableSelectAll !== false;

    return (
      <GridView
        data={data}
        columns={columns}
        enableActionColumn={enableActionColumn}
        actionBtnOptions={actionBtnOptions}
        loading={loading}
        emptyMessage={state.tablePrimeConfig.emptyMessage}
        transformBodyTemplate={transformBodyTemplate}
        defaultBodyTemplate={defaultBodyTemplate}
        actionColumnTemplate={actionColumnTemplate}
        enableSelection={enableSelection}
        selections={selections}
        onSelectionChange={_onSelectionChange}
        onSelectAll={handleSelectAll}
        enableSelectAll={enableSelectAll}
        actionColumnHeader={_actionColumnHeader}
      />
    );
  };

  const renderListView = () => {
    const {
      data,
      columns,
      enableActionColumn,
      actionBtnOptions,
      loading,
      lazyParams,
      enableSelection,
      selections,
    } = state;

    // Get select all configuration from options
    const enableSelectAll =
      options.toolBarBtnOptions?.selection?.enableSelectAll !== false;

    return (
      <ListView
        data={data}
        columns={columns}
        enableActionColumn={enableActionColumn}
        actionBtnOptions={actionBtnOptions}
        loading={loading}
        emptyMessage={state.tablePrimeConfig.emptyMessage}
        lazyParams={lazyParams}
        lookup={lookup}
        transformBodyTemplate={transformBodyTemplate}
        defaultBodyTemplate={defaultBodyTemplate}
        actionColumnTemplate={actionColumnTemplate}
        onSort={onSort}
        handleFilterElement={handleFilterElement}
        getStateValues={getStateValues}
        enableSelection={enableSelection}
        selections={selections}
        onSelectionChange={_onSelectionChange}
        onSelectAll={handleSelectAll}
        enableSelectAll={enableSelectAll}
        actionColumnHeader={_actionColumnHeader}
      />
    );
  };

  const renderPagination = () => {
    const { first, rows, totalRecords, currentPage, pagination } = state;

    return (
      <Pagination
        first={first}
        rows={rows}
        totalRecords={totalRecords}
        currentPage={currentPage}
        pagination={pagination}
        onPageChange={onPageChange}
      />
    );
  };

  return (
    <div className={`hfn-datatable ${className || ''}`}>
      {!hideToolbar && (
        <Toolbar
          ref={toolBarRef}
          tableColumns={state.columns}
          enableSelection={state.enableSelection}
          selections={state.selections}
          tableItems={state.data || []}
          toolBarOptions={state.toolBarBtnOptions}
          access={state.privilege}
          enableCardsView={state.enableCardsView}
          layout={state.layout}
          activeTab={state.activeTab}
          searchValue={state.searchValue}
          handleTableState={handleTableState}
          onTabChange={onTabChange}
          onSearchChange={onSearchChange}
          onFilterApply={handleFilterApply}
          filterModalConfig={options.filterModal}
          onSelectionToggle={(enabled) => {
            setState((prev) => ({
              ...prev,
              enableSelection: enabled,
              selections: enabled ? prev.selections : null,
            }));
            if (!enabled) {
              onSelection?.({ value: [] });
            }
          }}
          showSelectionToggle={true}
        />
      )}

      {state.layout === 'grid' ? renderGridView() : renderListView()}

      {renderPagination()}
    </div>
  );
};

export default DataTable;
