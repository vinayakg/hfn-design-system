// src/hooks/useFetchOptions.ts
import { useState, useEffect, useRef } from 'react';
import { fetchData } from '@/lib/utils';

export interface SelectOption {
  name?: string;
  complete_name?: string;
  label: string;
  value: string;
}

export interface UseFetchOptionsProps {
  baseUrl: string;
  queryParam?: string; // default: "q"
  searchTerm?: string; // user input
  debounceMs?: number; // default: 400
  headers?: Record<string, string>;
  dataPath?: string; // e.g. "results" or "data.items"
  optionLabelKey?: string; // e.g. "name"
  optionValueKey?: string; // e.g. "id"
  transform?: (data: unknown) => SelectOption[];
  enabled?: boolean; // default: true
  labelType?: string;
}

/** Safely drill into `obj` by a dot‐separated `path`. */
function getAtPath(obj: unknown, path: string): unknown {
  const keys = path.split('.');
  let current: unknown = obj;

  for (const key of keys) {
    if (current !== null && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return undefined;
    }
  }

  return current;
}

export function useFetchOptions({
  baseUrl,
  queryParam = 'q',
  searchTerm = '',
  debounceMs = 400,
  headers,
  dataPath,
  optionLabelKey,
  optionValueKey,
  transform,
  enabled = true,
}: UseFetchOptionsProps): {
  options: SelectOption[];
  loading: boolean;
  error: string | null;
} {
  const [options, setOptions] = useState<SelectOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [debouncedTerm, setDebouncedTerm] = useState(searchTerm);

  const abortRef = useRef<AbortController | null>(null);
  const lastUrlRef = useRef<string>('');

  // Debounce the search term
  useEffect(() => {
    const handle = setTimeout(() => setDebouncedTerm(searchTerm), debounceMs);
    return () => clearTimeout(handle);
  }, [searchTerm, debounceMs]);

  useEffect(() => {
    if (!baseUrl || !enabled) return;

    const fetchOptions = async () => {
      const trimSearchTerm = debouncedTerm ? debouncedTerm?.trim() : '';

      let url = baseUrl;
      if (trimSearchTerm) {
        const sep = baseUrl.includes('?') ? '&' : '?';
        url = `${baseUrl}${sep}${queryParam}=${encodeURIComponent(trimSearchTerm)}`;
      }

      // avoid duplicate in-flight calls
      if (lastUrlRef.current === url && loading) return;
      lastUrlRef.current = url;

      // cancel any pending
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setError(null);

      try {
        const raw = await fetchData<unknown>(url, {
          headers,
          signal: controller.signal,
        });

        // optionally dive into a nested data path
        const list = dataPath ? getAtPath(raw, dataPath) : raw;

        let mapped: SelectOption[] = [];

        // 1) user‐provided transform
        if (transform) {
          mapped = transform(list);

          // 2) keys + array of objects
        } else if (optionLabelKey && optionValueKey && Array.isArray(list)) {
          const arr = list as Array<Record<string, unknown>>;
          mapped = arr.map((item) => {
            const labelVal = item[optionLabelKey];
            const valueVal = item[optionValueKey];
            return {
              label: labelVal != null ? String(labelVal) : '',
              value: valueVal != null ? String(valueVal) : '',
              ...item,
            };
          });

          // 3) assume it's already SelectOption[]
        } else {
          mapped = Array.isArray(list) ? (list as SelectOption[]) : [];
        }

        setOptions(mapped);
      } catch (err) {
        // ignore aborts
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // otherwise surface a normal Error
        const msg =
          err instanceof Error ? err.message : 'Failed to fetch options';
        setError(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchOptions();

    return () => {
      abortRef.current?.abort();
    };
  }, [
    baseUrl,
    debouncedTerm,
    queryParam,
    dataPath,
    optionLabelKey,
    optionValueKey,
    transform,
    enabled,
    JSON.stringify(headers),
  ]);

  return { options, loading, error };
}
