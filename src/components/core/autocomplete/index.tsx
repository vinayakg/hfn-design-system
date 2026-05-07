import React, { FC, useState, useEffect, useRef, MouseEvent } from 'react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandInput,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ChevronUp, ChevronDown, Loader2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import useDebounce from '@/hooks/useDebounce';
import { useFetchOptions, UseFetchOptionsProps } from '@/hooks/useFetchOptions';

export interface SelectOption {
  value: string;
  label: string;
  icon?: string;
  complete_name?: string;
  name?: string;
}

export interface AutocompleteProps {
  className?: string;

  /** fully controlled value */
  selected: SelectOption | SelectOption[] | null;

  /** must be provided */
  onChange: (val: SelectOption | SelectOption[] | null) => void;

  fetchProps: Omit<UseFetchOptionsProps, 'searchTerm'>;

  placeholder?: string;
  allowClear?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  multiple?: boolean;
  invalid?: boolean;
  onSearch?: (term: string) => void;
  optionLabelPattern?: string;
  shouldFilter?: boolean;
}

export const Autocomplete: FC<AutocompleteProps> = ({
  className,
  selected,
  onChange,
  onSearch,
  fetchProps,
  placeholder = 'Select option...',
  allowClear = false,
  disabled = false,
  readonly = false,
  multiple = false,
  invalid = false,
  optionLabelPattern,
  shouldFilter = true,
}) => {
  const isMulti = multiple === true;
  const inputRef = useRef<HTMLInputElement>(null);

  //
  // UI STATES (allowed internally)
  //
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');

  useDebounce(() => setDebouncedTerm(searchTerm), 500, [searchTerm]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    } else {
      setSearchTerm('');
      setDebouncedTerm('');
    }
  }, [open]);

  const shouldFetch = debouncedTerm.length >= 3;
  const { options, loading, error } = useFetchOptions({
    ...fetchProps,
    searchTerm: debouncedTerm,
    enabled: shouldFetch,
  });

  //
  // CONTROLLED VALUE
  //
  const singleValue = !isMulti ? (selected as SelectOption | null) : null;
  const multiValue = isMulti ? (selected as SelectOption[]) || [] : [];

  //
  // HANDLERS
  //
  const clearAll = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onChange(isMulti ? [] : null);
    setSearchTerm('');
    setDebouncedTerm('');
  };

  const selectSingle = (opt: SelectOption) => {
    onChange(opt);
    setOpen(false);
    setSearchTerm('');
  };

  const selectMulti = (opt: SelectOption) => {
    const next = [...multiValue, opt];
    onChange(next);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const getOptionValue = (opt: SelectOption) =>
    opt?.complete_name && opt?.name ? opt.name : opt.value;

  const removeMulti = (opt: SelectOption) => {
    const optValue = getOptionValue(opt);
    const next = multiValue.filter((o) => getOptionValue(o) !== optValue);
    onChange(next);
  };

  const getValueByPath = (
    obj: SelectOption,
    path: string
  ): string | undefined => {
    return path?.split('.')?.reduce<unknown>((acc, key) => {
      if (acc && typeof acc === 'object') {
        return (acc as Record<string, unknown>)[key];
      }
      return undefined;
    }, obj) as string | undefined;
  };

  const generateLabelFromPattern = (
    item: SelectOption,
    pattern: string
  ): string => {
    if (!pattern) return item.label;
    return pattern
      .replace(/{(.*?)}/g, (_, key) => {
        const value = getValueByPath(item, key.trim());
        return value ?? '';
      })
      .replace(/,\s*,/g, ',')
      .replace(/(^,|,$)/g, '')
      .trim();
  };

  const getCityOption = (option) => {
    if (!option) return '';
    const completeName = option?.complete_name
      ? option.complete_name
          ?.split('/')
          .reverse()
          .slice(1)
          .map((str) => str.trim())
      : [];
    return (
      <div className="flex flex-col">
        <div>{option?.name}</div>
        <div>
          <p>{completeName?.join(', ')}</p>
        </div>
      </div>
    );
  };

  const hasOnlyLabelAndValue = (obj) => {
    const keys = Object.keys(obj);
    return (
      keys.length === 2 && keys.includes('label') && keys.includes('value')
    );
  };

  const getSingleLabel = (value) => {
    if (!value) return '';
    if (value?.complete_name && value?.name && !optionLabelPattern) {
      const completeName = value?.complete_name
        ? value.complete_name
            ?.split('/')
            .reverse()
            .slice(1)
            .map((str) => str.trim())
        : [];
      return `${value?.name}, ${completeName?.join(', ')}`;
    } else if (optionLabelPattern) {
      const isOnlyLabelValue = hasOnlyLabelAndValue(value);
      if (isOnlyLabelValue) return value?.label || '';
      return generateLabelFromPattern(value, optionLabelPattern);
    } else {
      return value?.label || '';
    }
  };

  //
  // RENDER
  //
  return (
    <div className={cn('w-full', className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          disabled={disabled || readonly}
          className={cn(
            'w-full flex flex-wrap items-center gap-1 border border-[var(--color-border)] rounded-md px-2 py-1 bg-white min-h-[2.5rem]',
            invalid ? 'border-red-500' : 'border border-[var(--color-border)]',
            disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
          )}
        >
          {isMulti ? (
            <>
              {multiValue.length === 0 && (
                <span className="text-gray-400 truncate">{placeholder}</span>
              )}
              {multiValue.map((opt) => (
                <span
                  key={opt.value}
                  className="flex items-center text-sm bg-[#efefef] rounded px-2 py-0.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {getSingleLabel(opt)}
                  <X
                    className="ml-1 w-3 h-3 cursor-pointer"
                    onClick={() => removeMulti(opt)}
                  />
                </span>
              ))}
            </>
          ) : (
            <span
              className={cn(
                'flex-1 min-w-0 text-left truncate',
                singleValue ? 'text-black' : 'text-gray-400'
              )}
            >
              {singleValue ? getSingleLabel(singleValue) : placeholder}
            </span>
          )}

          <div className="ml-auto flex items-center gap-1">
            {allowClear &&
              ((isMulti && multiValue.length > 0) ||
                (!isMulti && singleValue)) && (
                <X
                  className="w-4 h-4 opacity-70 hover:opacity-100 cursor-pointer"
                  onClick={clearAll}
                />
              )}
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin opacity-50" />
            ) : open ? (
              <ChevronUp className="w-4 h-4 opacity-50" />
            ) : (
              <ChevronDown className="w-4 h-4 opacity-50" />
            )}
          </div>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          side="bottom"
          className="w-full max-w-none p-0 bg-white rounded-md shadow-md border-[var(--color-border)]"
          style={{ minWidth: 'var(--radix-popover-trigger-width)' }}
        >
          <Command shouldFilter={shouldFilter}>
            <CommandInput
              placeholder="Search..."
              value={searchTerm}
              onValueChange={(value) => {
                setSearchTerm(value);
                onSearch?.(value);
              }}
              className="border-0 px-3 py-2"
              ref={inputRef}
            />

            <CommandList>
              {!loading && searchTerm.length > 0 && searchTerm.length < 3 && (
                <CommandEmpty>
                  Please type at least 3 characters to search.
                </CommandEmpty>
              )}
              {!loading && shouldFetch && options.length === 0 && (
                <CommandEmpty>{error || 'No results found.'}</CommandEmpty>
              )}

              {shouldFetch && (
                <CommandGroup>
                  {(isMulti
                    ? options.filter((opt) => {
                        const optValue =
                          fetchProps?.labelType === 'city'
                            ? opt?.name
                            : opt?.value;

                        return !multiValue.some((sel) => {
                          const selValue =
                            fetchProps?.labelType === 'city'
                              ? sel?.name
                              : sel?.value;
                          return selValue === optValue;
                        });
                      })
                    : options
                  ).map((opt) => {
                    const isCity = fetchProps?.labelType === 'city';

                    const key = isCity ? opt.name : opt.value;
                    const value = isCity
                      ? opt?.complete_name || opt?.name
                      : opt?.label;

                    return (
                      <CommandItem
                        key={key}
                        value={value}
                        onSelect={() =>
                          isMulti ? selectMulti(opt) : selectSingle(opt)
                        }
                        className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-50"
                      >
                        {isCity
                          ? getCityOption(opt)
                          : optionLabelPattern
                            ? generateLabelFromPattern(opt, optionLabelPattern)
                            : (opt?.label ?? '')}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

Autocomplete.displayName = 'HFNAutocomplete';
