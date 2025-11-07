/* eslint-disable @typescript-eslint/no-explicit-any */
import { LazyParams } from './options';

export const createTabChangeHandler = (
  toolBarBtnOptions: any,
  currentLazyParams: LazyParams,
  setState: (updates: any) => void,
  _loadData: () => void
) => {
  return (tabValue: string) => {
    setState({
      activeTab: tabValue,
      loading: true,
      lazyParams: {
        ...currentLazyParams,
        first: 0,
        page: 1,
      },
      first: 0,
      currentPage: 1,
    });
  };
};

export const createSearchChangeHandler = (
  toolBarBtnOptions: any,
  currentLazyParams: LazyParams,
  setState: (updates: any) => void,
  _loadData: () => void,
  searchTimeoutRef: React.MutableRefObject<NodeJS.Timeout | null>
) => {
  return (searchValue: string) => {
    setState({ searchValue });

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      setState({
        loading: true,
        lazyParams: {
          ...currentLazyParams,
          first: 0,
          page: 1,
        },
        first: 0,
        currentPage: 1,
      });
    }, 500);
  };
};
