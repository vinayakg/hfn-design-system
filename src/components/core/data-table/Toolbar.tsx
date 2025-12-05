/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
} from 'react';
import { HFNButton } from '../button';
import { InputSelect, SelectOption } from '../select';
import { InputText } from '../input-text';
import FilterModal from './FilterModal';
import {
  List,
  Grid3x3,
  Plus,
  Download,
  Search,
  Filter,
  Trash2,
  FileText,
  FileSpreadsheet,
  ChevronDown,
  LucideIcon,
} from 'lucide-react';
import { ToolBarBtnOptions } from './options';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Icon mapping for dynamic rendering
const iconMap: Record<string, LucideIcon> = {
  Trash2,
  FileText,
  FileSpreadsheet,
  Download,
  Plus,
  Filter,
  Search,
  List,
  Grid3x3,
  ChevronDown,
};

interface ToolbarProps {
  tableRef?: any;
  tableColumns?: any[];
  enableSelection?: boolean;
  selections?: any[] | null;
  tableItems?: any[];
  toolBarOptions?: ToolBarBtnOptions;
  access?: any;
  enableCardsView?: boolean;
  layout?: 'list' | 'grid';
  activeTab?: string;
  searchValue?: string;
  handleTableState?: (stateName: string, value: any) => void;
  onTabChange?: (value: string) => void;
  onSearchChange?: (value: string) => void;
  onFilterApply?: (filters: Record<string, any>) => void;
  filterModalConfig?: any;
  onSelectionToggle?: (enabled: boolean) => void;
  showSelectionToggle?: boolean;
}

export interface ToolbarHandle {
  resetStatus: () => void;
  getSelections: () => { selections: any[] | null; status: string | null };
}

const Toolbar = forwardRef<ToolbarHandle, ToolbarProps>((props, ref) => {
  const {
    toolBarOptions,
    enableSelection,
    enableCardsView,
    layout,
    activeTab,
    searchValue,
    handleTableState,
    onTabChange,
    onSearchChange,
    onFilterApply,
    filterModalConfig,
    onSelectionToggle: _onSelectionToggle,
    showSelectionToggle: _showSelectionToggle = true,
  } = props;

  const csvRef = useRef<HTMLAnchorElement>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [data, setData] = useState<any[]>([]);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  useImperativeHandle(ref, () => ({
    resetStatus: () => {
      setStatus(null);
    },
    getSelections: () => ({
      selections: props.selections || null,
      status: status,
    }),
  }));

  const handleFilterClick = () => {
    setIsFilterModalOpen(true);
  };

  const handleFilterClose = () => {
    setIsFilterModalOpen(false);
  };

  const handleFilterApply = (filters: Record<string, any>) => {
    setIsFilterModalOpen(false);
    onFilterApply?.(filters);
  };

  const exportSelectionToCSV = () => {
    const reportBtnsOptions = toolBarOptions?.selection?.reportBtnsOptions;
    if (!reportBtnsOptions || !props.selections) return;

    let fileName = reportBtnsOptions.fileName;
    let reportData = props.selections || [];

    try {
      if (reportBtnsOptions.timestampSuffix) {
        const timestampSuffix = new Date().toISOString();
        if (timestampSuffix) {
          fileName += '_' + timestampSuffix;
        }
      }
      fileName += reportBtnsOptions.fileExtension;

      if (typeof reportBtnsOptions.generateReportData === 'function') {
        reportData = reportBtnsOptions.generateReportData(reportData);
      }

      setFileName(fileName);
      setData(reportData);

      setTimeout(() => {
        if (csvRef.current) {
          csvRef.current.click();
        }
      });
    } catch {
      setData([]);
    }
  };

  const convertToCSV = (data: any[], headers: any[]) => {
    if (!data || data.length === 0) return '';

    const headerRow = headers.map((h) => h.label).join(',');
    const rows = data.map((row) => {
      return headers
        .map((header) => {
          const value = row[header.key] || '';
          return `"${String(value).replace(/"/g, '""')}"`;
        })
        .join(',');
    });

    return [headerRow, ...rows].join('\n');
  };

  const downloadCSV = () => {
    const reportBtnsOptions = toolBarOptions?.selection?.reportBtnsOptions;
    if (!reportBtnsOptions || !data) return;

    const csv = convertToCSV(data, reportBtnsOptions.headers || []);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportSelectionToPDF = () => {
    const reportBtnsOptions = toolBarOptions?.selection?.reportBtnsOptions;
    if (!reportBtnsOptions || !props.selections) return;

    let fileName = reportBtnsOptions.fileName;
    let reportData = props.selections || [];

    try {
      if (reportBtnsOptions.timestampSuffix) {
        const timestampSuffix = new Date().toISOString();
        if (timestampSuffix) {
          fileName += '_' + timestampSuffix;
        }
      }
      fileName += '.pdf';

      if (typeof reportBtnsOptions.generateReportData === 'function') {
        reportData = reportBtnsOptions.generateReportData(reportData);
      }

      // Convert to CSV format for PDF (can be enhanced with actual PDF library like jsPDF)
      const csv = convertToCSV(reportData, reportBtnsOptions.headers || []);
      const blob = new Blob([csv], { type: 'application/pdf' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', fileName);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error exporting to PDF:', error);
    }
  };

  const exportSelectionToExcel = () => {
    const reportBtnsOptions = toolBarOptions?.selection?.reportBtnsOptions;
    if (!reportBtnsOptions || !props.selections) return;

    let fileName = reportBtnsOptions.fileName;
    let reportData = props.selections || [];

    try {
      if (reportBtnsOptions.timestampSuffix) {
        const timestampSuffix = new Date().toISOString();
        if (timestampSuffix) {
          fileName += '_' + timestampSuffix;
        }
      }
      fileName += '.xlsx';

      if (typeof reportBtnsOptions.generateReportData === 'function') {
        reportData = reportBtnsOptions.generateReportData(reportData);
      }

      // Convert to CSV format (Excel can open CSV files)
      // For true .xlsx format, consider using a library like xlsx or exceljs
      const csv = convertToCSV(reportData, reportBtnsOptions.headers || []);
      const blob = new Blob([csv], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', fileName.replace('.xlsx', '.csv'));
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error exporting to Excel:', error);
    }
  };

  const renderTabs = () => {
    // Check visibility flag
    if (toolBarOptions?.showTabs === false) return null;
    if (!toolBarOptions?.tabs || toolBarOptions.tabs.length === 0) return null;

    return (
      <div className="flex flex-wrap items-center gap-1">
        {toolBarOptions.tabs.map((tab) => (
          <button
            key={tab.value}
            className={`border-b-2 px-2 py-2 text-sm font-medium transition-colors cursor-pointer sm:px-4 ${
              activeTab === tab.value
                ? 'border-blue-600 font-bold text-[#212529]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            style={{
              borderBottomColor:
                activeTab === tab.value ? '#003399' : 'transparent',
              borderBottomWidth: activeTab === tab.value ? '2px' : '0px',
              backgroundColor: 'transparent',
              outline: 'none',
            }}
            onClick={() => onTabChange?.(tab.value)}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="ml-1 text-xs opacity-75 sm:ml-2">
                ({tab.count})
              </span>
            )}
          </button>
        ))}
      </div>
    );
  };

  const renderSearchAndFilters = () => {
    const showLayoutToggle = toolBarOptions?.showLayoutToggle !== false;
    const showSearch = toolBarOptions?.showSearch !== false;
    const showFilter = toolBarOptions?.showFilter !== false;
    const showActionButtons = toolBarOptions?.showActionButtons !== false;

    return (
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 sm:flex-wrap">
        {/* Layout Switch */}
        {showLayoutToggle && enableCardsView && (
          <div className="inline-flex items-center overflow-hidden rounded-md bg-gray-100 w-full sm:w-auto">
            <button
              className={`flex h-9 flex-1 sm:w-9 items-center cursor-pointer justify-center rounded-l-md transition-colors ${
                layout === 'grid'
                  ? 'hfn-bg-blue-P300 text-white'
                  : 'bg-white hfn-text-blue-P400 border border-[#e4e4e4]'
              }`}
              onClick={() => handleTableState?.('layout', 'grid')}
            >
              <Grid3x3 className="h-4 w-4" />
            </button>
            <button
              className={`flex h-9 flex-1 sm:w-9 items-center cursor-pointer justify-center rounded-r-md transition-colors ${
                layout === 'list'
                  ? 'hfn-bg-blue-P300 text-white'
                  : 'bg-white hfn-text-blue-P400 border border-[#e4e4e4]'
              }`}
              onClick={() => handleTableState?.('layout', 'list')}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Search Box - Full width on mobile */}
        {showSearch && toolBarOptions?.enableSearch && (
          <div className="w-full sm:w-auto sm:max-w-[130px]">
            <InputText
              name="search"
              inputType="text"
              placeholder={
                toolBarOptions.searchPlaceholder || 'Search users...'
              }
              value={searchValue || ''}
              onChange={(value) => onSearchChange?.(value)}
              leading={<Search className="h-4 w-4 text-gray-400" />}
              className="w-full text-sm"
            />
          </div>
        )}

        {/* Filter Button - Full width on mobile */}
        {showFilter && toolBarOptions?.enableFilter && (
          <HFNButton
            variant="outline"
            onClick={handleFilterClick}
            className="w-full sm:w-auto"
          >
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </HFNButton>
        )}

        {/* Bulk Actions - Full width on mobile */}
        {enableSelection &&
          props.selections &&
          props.selections.length > 0 &&
          toolBarOptions?.selection?.enableBulkActions !== false && (
            <div className="flex items-center gap-2 relative w-full sm:w-auto">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <HFNButton variant="outline" className="w-full sm:w-auto">
                    {toolBarOptions?.selection?.bulkActionsButtonLabel ||
                      'Bulk Actions'}{' '}
                    ({props.selections?.length || 0})
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </HFNButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-48 z-[9999] bg-white border-gray-200 shadow-lg"
                  sideOffset={8}
                >
                  {/* Dynamic Bulk Action Items */}
                  {toolBarOptions?.selection?.bulkActionItems?.map((item) => {
                    const IconComponent = iconMap[item.icon];

                    const handleClick = () => {
                      // Extract IDs if idField is specified, otherwise pass full objects
                      const callbackData = item.idField
                        ? props.selections?.map(
                            (row: any) => row[item.idField!]
                          )
                        : props.selections;

                      switch (item.action) {
                        case 'delete':
                          if (item.onClick) {
                            item.onClick(callbackData);
                          } else {
                            toolBarOptions.selection?.deleteBtnsOptions?.onClick(
                              {
                                selections: props.selections,
                                status: null,
                              }
                            );
                          }
                          break;
                        case 'export-pdf':
                          if (item.onClick) {
                            item.onClick(callbackData);
                          } else {
                            exportSelectionToPDF();
                          }
                          break;
                        case 'export-excel':
                          if (item.onClick) {
                            item.onClick(callbackData);
                          } else {
                            exportSelectionToExcel();
                          }
                          break;
                        case 'export-csv':
                          if (item.onClick) {
                            item.onClick(callbackData);
                          } else {
                            exportSelectionToCSV();
                          }
                          break;
                        case 'custom':
                          if (item.onClick) {
                            item.onClick(callbackData);
                          }
                          break;
                        default:
                          break;
                      }
                    };

                    return (
                      <DropdownMenuItem
                        key={item.key}
                        onClick={handleClick}
                        className="cursor-pointer focus:bg-gray-100 !bg-white hover:!bg-gray-100"
                        onSelect={(e) => e.preventDefault()}
                      >
                        {IconComponent && (
                          <IconComponent className="mr-2 h-4 w-4" />
                        )}
                        {item.label}
                      </DropdownMenuItem>
                    );
                  })}

                  {/* Legacy Support: Fallback to old configuration if bulkActionItems not provided */}
                  {!toolBarOptions?.selection?.bulkActionItems && (
                    <>
                      {/* Delete */}
                      {toolBarOptions?.selection?.enableDelete && (
                        <DropdownMenuItem
                          onClick={() => {
                            toolBarOptions.selection?.deleteBtnsOptions?.onClick(
                              {
                                selections: props.selections,
                                status: null,
                              }
                            );
                          }}
                          className="cursor-pointer focus:bg-gray-100 !bg-white hover:!bg-gray-100"
                          onSelect={(e) => e.preventDefault()}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          {toolBarOptions?.selection?.deleteLabel || 'Delete'}
                        </DropdownMenuItem>
                      )}

                      {/* Export Options */}
                      {toolBarOptions?.selection?.enableReport && (
                        <>
                          {/* PDF Export */}
                          {toolBarOptions?.selection?.exportFormats
                            ?.enablePDF !== false && (
                            <DropdownMenuItem
                              onClick={() => exportSelectionToPDF()}
                              className="cursor-pointer focus:bg-gray-100 !bg-white hover:!bg-gray-100"
                              onSelect={(e) => e.preventDefault()}
                            >
                              <FileText className="mr-2 h-4 w-4" />
                              {toolBarOptions?.selection?.exportFormats
                                ?.pdfLabel || 'Download PDF'}
                            </DropdownMenuItem>
                          )}
                          {/* Excel Export */}
                          {toolBarOptions?.selection?.exportFormats
                            ?.enableExcel !== false && (
                            <DropdownMenuItem
                              onClick={() => exportSelectionToExcel()}
                              className="cursor-pointer focus:bg-gray-100 !bg-white hover:!bg-gray-100"
                              onSelect={(e) => e.preventDefault()}
                            >
                              <FileSpreadsheet className="mr-2 h-4 w-4" />
                              {toolBarOptions?.selection?.exportFormats
                                ?.excelLabel || 'Download Excel'}
                            </DropdownMenuItem>
                          )}
                          {/* CSV Export */}
                          {toolBarOptions?.selection?.exportFormats
                            ?.enableCSV !== false && (
                            <DropdownMenuItem
                              onClick={() => exportSelectionToCSV()}
                              className="cursor-pointer focus:bg-gray-100 !bg-white hover:!bg-gray-100"
                              onSelect={(e) => e.preventDefault()}
                            >
                              <Download className="mr-2 h-4 w-4" />
                              {toolBarOptions?.selection?.exportFormats
                                ?.csvLabel || 'Download CSV'}
                            </DropdownMenuItem>
                          )}
                        </>
                      )}
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
              <a ref={csvRef} className="hidden" onClick={downloadCSV} />
            </div>
          )}

        {/* Right Buttons - Full width on mobile */}
        {showActionButtons &&
          toolBarOptions?.rightBtnsOptions?.map((item, index) => {
            let rightBtnCheck = item.visibility;

            if (
              rightBtnCheck === true &&
              typeof item.visibilityCheck === 'function'
            ) {
              rightBtnCheck = item.visibilityCheck();
            }

            if (rightBtnCheck) {
              return (
                <HFNButton
                  key={index}
                  onClick={() => item.onClick({} as any)}
                  className="w-full sm:w-auto"
                >
                  {item.icon === 'pi pi-plus' && (
                    <Plus className="mr-2 h-4 w-4" />
                  )}
                  {item.label}
                </HFNButton>
              );
            }
            return null;
          })}
      </div>
    );
  };

  if (!toolBarOptions) return null;

  const defaultOption: SelectOption[] = [{ label: '', value: '' }];
  const updateCheck = toolBarOptions.selection?.enableUpdate;
  const deleteCheck = toolBarOptions.selection?.enableDelete;

  const showTitle = toolBarOptions.showTitle !== false;
  const showTabs = toolBarOptions.showTabs !== false;
  const hasTitle = showTitle && !!toolBarOptions.title;
  const hasTabs =
    showTabs && !!(toolBarOptions.tabs && toolBarOptions.tabs.length > 0);
  const hasBulkActions =
    enableSelection && toolBarOptions.selection?.enableBulkEdit;

  const titleOnSeparateRow = hasTitle && hasTabs;

  return (
    <div className="rounded-t-lg border border-[#e4e4e4] bg-white">
      {/* Row 1: Title (only when tabs are also shown) */}
      {titleOnSeparateRow && (
        <div className="border-b border-[#e4e4e4] px-4 py-3">
          <h4 className="text-lg font-semibold text-[#212529]">
            {toolBarOptions.title}
          </h4>
        </div>
      )}

      {/* Row 2: Title (when tabs hidden) OR Tabs + Controls */}
      <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Title (when tabs hidden) OR Tabs OR Bulk Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Show title in tabs position when tabs are hidden */}
          {!titleOnSeparateRow && hasTitle && (
            <h4 className="text-lg font-semibold text-[#212529]">
              {toolBarOptions.title}
            </h4>
          )}

          {/* Show tabs when visible */}
          {hasTabs && renderTabs()}

          {hasBulkActions && (
            <div className="bulk-edit-wrapper flex flex-wrap items-center gap-3">
              <h3 className={toolBarOptions.selection?.titleClassNames}>
                {toolBarOptions.selection?.title}
              </h3>

              <div className="bulk-edit-btn-wrapper flex flex-wrap items-center gap-2">
                {updateCheck && props.selections && (
                  <div className="bulk-edit-update flex items-center gap-2">
                    <InputSelect
                      options={defaultOption}
                      selected={defaultOption.find(
                        (opt) => opt.value === status
                      )}
                      onChange={(selected) => {
                        const val = Array.isArray(selected)
                          ? selected[0]?.value
                          : selected?.value;
                        setStatus(val || '');
                      }}
                      placeholder={toolBarOptions.selection?.field?.placeholder}
                      className={toolBarOptions.selection?.field?.classNames}
                    />
                    <HFNButton
                      disabled={
                        !props.selections || !props.selections.length || !status
                      }
                      onClick={() => {
                        toolBarOptions.selection?.updateBtnsOptions?.onClick({
                          selections: props.selections,
                          status,
                        });
                      }}
                    >
                      {toolBarOptions.selection?.updateBtnsOptions?.label}
                    </HFNButton>
                  </div>
                )}
                {deleteCheck && props.selections && (
                  <HFNButton
                    variant="outline"
                    color="error"
                    disabled={
                      !props.selections || !props.selections.length || !!status
                    }
                    onClick={() => {
                      toolBarOptions.selection?.deleteBtnsOptions?.onClick({
                        selections: props.selections,
                        status,
                      });
                    }}
                  >
                    {toolBarOptions.selection?.deleteBtnsOptions?.label}
                  </HFNButton>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right: Search, Filter, Layout, Buttons */}
        {renderSearchAndFilters()}
      </div>

      {/* Filter Modal */}
      {filterModalConfig && (
        <FilterModal
          config={{
            ...filterModalConfig,
            onApply: handleFilterApply,
            onClose: handleFilterClose,
          }}
          isOpen={isFilterModalOpen}
        />
      )}
    </div>
  );
});

Toolbar.displayName = 'Toolbar';

export default Toolbar;
