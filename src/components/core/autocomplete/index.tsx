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

  const removeMulti = (opt: SelectOption) => {
    const next = multiValue.filter((o) => o.value !== opt.value);
    onChange(next);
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
          className="w-full max-w-none p-0 bg-white rounded-md shadow-md border-[var(--color-border)]"
          style={{ minWidth: 'var(--radix-popover-trigger-width)' }}
        >
          <Command>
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
