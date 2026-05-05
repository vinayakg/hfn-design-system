/* eslint-disable @typescript-eslint/no-explicit-any */
import { LazyParams } from './options';

export interface DataLoaderConfig {
  url: any;
  method: string | null;
  urlPath: string;
  payload: any;
}

export interface DataLoaderResult {
  totalRecords: number;
  data: any[];
  success: boolean;
}

export const loadTableData = async (
  config: DataLoaderConfig,
  lazyParams: LazyParams,
  additionalPayload?: any,
  signal?: AbortSignal
): Promise<DataLoaderResult> => {
  try {
    if (config.url && config.method) {
      const lazyEvent = {
        ...lazyParams,
        page: lazyParams.page,
      };

      let filterParams = '';
      Object.keys(lazyEvent.filters).forEach((key) => {
        if (lazyEvent.filters[key] && lazyEvent.filters[key].value) {
          filterParams += `&${key}=${lazyEvent.filters[key].value}`;
        }
      });

      const serviceParams = `?page=${lazyEvent.page || ''}&page_size=${lazyEvent.rows || ''}${
        filterParams || ''
      }`;

      const tableResponse = await config.url[config.method](
        { lazyEvent: lazyEvent, signal },
        config.urlPath || serviceParams,
        config.payload,
        additionalPayload
      );

      if (
        Array.isArray(tableResponse?.data?.results) &&
        !tableResponse.data.isError
      ) {
        return {
          totalRecords: parseInt(tableResponse.data.count),
          data: tableResponse.data.results,
          success: true,
        };
      } else {
        return {
          totalRecords: 0,
          data: [],
          success: true,
        };
      }
    }
    return {
      totalRecords: 0,
      data: [],
      success: false,
    };
  } catch {
    return {
      totalRecords: 0,
      data: [],
      success: false,
    };
  }
};
