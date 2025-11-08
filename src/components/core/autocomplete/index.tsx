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
}

export interface AutocompleteProps {
  className?: string;

  /**
   * If multiple = false (default), pass a single SelectOption|null.
   * If multiple = true, pass an array of SelectOption (can be empty).
   */
  selected?: SelectOption | SelectOption[] | null;

  /**
   * Called with the new value:
   * - single mode: SelectOption|null
   * - multiple mode: SelectOption[]
   */
  onChange?: (val: SelectOption | SelectOption[] | null) => void;

  /** delegate props for your fetch hook (except searchTerm) */
  fetchProps: Omit<UseFetchOptionsProps, 'searchTerm'>;

  placeholder?: string;
  /** allow clearing of all selections */
  allowClear?: boolean;
  /** disable the whole control */
  disabled?: boolean;
  /** enable multi-select mode */
  readonly?: boolean;
  multiple?: boolean;
  invalid?: boolean;
}

export const Autocomplete: FC<AutocompleteProps> = ({
  className,
  selected = null,
  onChange,
  fetchProps,
  placeholder = 'Select option...',
  allowClear = false,
  disabled = false,
  readonly = false,
  multiple = false,
  invalid = false,
}) => {
  const isMulti = multiple === true;
  const isControlled = selected !== undefined && typeof onChange === 'function';
  const inputRef = useRef<HTMLInputElement>(null);

  //
  // LOCAL STATE
  //
  const [localSingle, setLocalSingle] = useState<SelectOption | null>(
    !isMulti ? (selected as SelectOption) || null : null
  );
  const [localMulti, setLocalMulti] = useState<SelectOption[]>(
    isMulti ? (selected as SelectOption[]) || [] : []
  );

  const singleValue: SelectOption | null =
    isControlled && !isMulti ? (selected as SelectOption) || null : localSingle;
  const multiValue: SelectOption[] =
    isControlled && isMulti ? (selected as SelectOption[]) || [] : localMulti;

  //
  // POPOVER & SEARCH
  //
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');

  useDebounce(
    () => {
      setDebouncedTerm(searchTerm);
    },
    500,
    [searchTerm]
  );

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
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

  // HANDLERS
  const clearAll = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onChange) onChange(isMulti ? [] : null);
    if (isMulti) {
      setLocalMulti([]);
    } else {
      setLocalSingle(null);
    }
    setSearchTerm('');
    setDebouncedTerm('');
  };

  const selectSingle = (opt: SelectOption) => {
    if (onChange) onChange(opt);
    if (!isControlled) setLocalSingle(opt);
    setSearchTerm('');
    setDebouncedTerm('');
    setOpen(false);
  };

  const selectMulti = (opt: SelectOption) => {
    const next = [...multiValue, opt];
    if (onChange) onChange(next);
    if (!isControlled) setLocalMulti(next);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const removeMulti = (opt: SelectOption) => {
    const next = multiValue.filter((o) => o.value !== opt.value);
    if (onChange) onChange(next);
    if (!isControlled) setLocalMulti(next);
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
            'w-full flex flex-wrap items-center gap-1 border rounded-md px-2 py-1 bg-white min-h-[2.5rem]',
            invalid && 'border border-red-500',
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
                  className="flex items-center text-sm bg-gray-100 rounded px-2 py-0.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {opt.label}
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
                'truncate',
                singleValue ? 'text-black' : 'text-gray-400'
              )}
            >
              {singleValue ? singleValue.label : placeholder}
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
          className="w-full max-w-none p-0 bg-white rounded-md shadow-md"
          style={{ minWidth: 'var(--radix-popover-trigger-width)' }}
        >
          <Command>
            <CommandInput
              placeholder="Search..."
              value={searchTerm}
              onValueChange={setSearchTerm}
              className="border-0 px-3 py-2"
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
                    ? options.filter(
                        (opt) =>
                          !multiValue.some((sel) => sel.value === opt.value)
                      )
                    : options
                  ).map((opt) => (
                    <CommandItem
                      key={opt.value}
                      onSelect={() =>
                        isMulti ? selectMulti(opt) : selectSingle(opt)
                      }
                      className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-100"
                    >
                      {opt.label}
                    </CommandItem>
                  ))}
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
