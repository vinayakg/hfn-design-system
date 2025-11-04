/* eslint-disable @typescript-eslint/no-explicit-any */
import { LazyParams } from './options';

export const createTabChangeHandler = (
  toolBarBtnOptions: any,
  currentLazyParams: LazyParams,
  setState: (updates: any) => void,
  loadData: () => void
) => {
  return (tabValue: string) => {
    const tabParam = toolBarBtnOptions?.tabSelectionParam;

    if (!tabParam) {
      setState({ activeTab: tabValue });
      return;
    }

    const newLazyParams = {
      ...currentLazyParams,
      first: 0,
      page: 1,
      filters: {
        ...currentLazyParams.filters,
        [tabParam]: { value: tabValue || null, matchMode: 'equals' },
      },
    };

    setState({
      activeTab: tabValue,
      loading: true,
      lazyParams: newLazyParams,
      first: 0,
      currentPage: 1,
    });

    // Call loadData after a brief delay to allow state to update
    setTimeout(loadData, 0);
  };
};

export const createSearchChangeHandler = (
  toolBarBtnOptions: any,
  currentLazyParams: LazyParams,
  setState: (updates: any) => void,
  loadData: () => void,
  searchTimeoutRef: React.MutableRefObject<NodeJS.Timeout | null>
) => {
  return (searchValue: string) => {
    const searchParam = toolBarBtnOptions?.searchParam;

    setState({ searchValue });

    if (!searchParam) {
      return;
    }

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      const newLazyParams = {
        ...currentLazyParams,
        first: 0,
        page: 1,
        filters: {
          ...currentLazyParams.filters,
          [searchParam]: { value: searchValue || null, matchMode: 'contains' },
        },
      };

      setState({
        loading: true,
        lazyParams: newLazyParams,
        first: 0,
        currentPage: 1,
      });

      // Call loadData after a brief delay to allow state to update
      setTimeout(loadData, 0);
    }, 500);
  };
};
