// src/components/core/select/index.tsx
import * as React from 'react';
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from '@/components/ui/command';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import { Check, ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HFNIcon, IconName } from '../icon';
import { useFetchOptions, UseFetchOptionsProps } from '@/hooks/useFetchOptions';

export interface SelectOption {
  value: string;
  label: string;
  icon?: IconName;
}

export interface InputSelectProps {
  /** Either supply a static list... */
  options?: SelectOption[];
  /** ...or supply fetchProps, but not both. */
  fetchProps?: UseFetchOptionsProps;

  /** controlled selected value(s) */
  selected?: SelectOption | SelectOption[] | null;
  /** callback when selection changes */
  onChange?: (selected: SelectOption | SelectOption[]) => void;
  /** uncontrolled default */
  defaultValue?: SelectOption | SelectOption[];
  /** true = allow picking multiple */
  multiple?: boolean;

  placeholder?: string;
  /** only used for static options */
  loading?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  className?: string;
  error?: boolean;
  searchIsAvailable?: boolean;
  optionLabelPattern?: string;
}

export const InputSelect: React.FC<InputSelectProps> = ({
  options = [],
  fetchProps,
  selected,
  onChange,
  multiple = false,
  placeholder = 'Select option',
  loading: staticLoading = false,
  disabled = false,
  readonly = false,
  className,
  error = false,
  searchIsAvailable = false,
  optionLabelPattern,
}) => {
  const valueArr: SelectOption[] = React.useMemo(() => {
    if (!onChange) return [];

    if (multiple) {
      return Array.isArray(selected) ? selected : selected ? [selected] : [];
    }

    return selected ? [selected as SelectOption] : [];
  }, [selected, multiple]);

  // helper to fire onChange / update internal
  const triggerChange = React.useCallback(
    (next: SelectOption[]) => {
      if (!onChange) return;

      if (multiple) {
        onChange(next);
      } else {
        const first: SelectOption | undefined = next[0];
        onChange(first ?? undefined);
      }
    },
    [onChange, multiple]
  );

  //
  // Popover + search + fetch
  //
  const [open, setOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');
  React.useEffect(() => {
    if (!open) setSearchValue('');
  }, [open]);

  const {
    options: fetchedOptions,
    loading: fetchLoading,
    error: fetchError,
  } = useFetchOptions(fetchProps || { baseUrl: '' });

  const isDynamic = !!fetchProps;
  const finalLoading = isDynamic ? fetchLoading : staticLoading;

  const finalOptions: SelectOption[] = React.useMemo(
    () => (isDynamic ? (fetchedOptions as SelectOption[]) : options),
    [isDynamic, fetchedOptions, options]
  );

  const filteredOptions = React.useMemo(() => {
    if (!searchValue) return finalOptions;
    return finalOptions.filter((opt) =>
      opt.label.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [finalOptions, searchValue]);

  //
  // 3) selecting items
  //
  const selectOption = (opt: SelectOption) => {
    if (multiple) {
      // toggle in array
      let next: SelectOption[];
      if (valueArr.some((v) => v.value === opt.value)) {
        next = valueArr.filter((v) => v.value !== opt.value);
      } else {
        next = [...valueArr, opt];
      }
      triggerChange(next);
      // keep popover open for multi
    } else {
      // single selection: replace and close
      triggerChange([opt]);
      setOpen(false);
    }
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
  const hasOnlyLabelAndValue = (obj) => {
    const keys = Object.keys(obj);
    return (
      keys.length === 2 && keys.includes('label') && keys.includes('value')
    );
  };
  const generateLabelFromPattern = (
    item: SelectOption,
    pattern: string
  ): string => {
    if (!pattern) return item.label;
    const isOnlyLabelValue = hasOnlyLabelAndValue(item);
    if (isOnlyLabelValue) return item?.label || '';
    return pattern
      .replace(/{(.*?)}/g, (_, key) => {
        const value = getValueByPath(item, key.trim());
        return value ?? '';
      })
      .replace(/,\s*,/g, ',')
      .replace(/(^,|,$)/g, '')
      .trim();
  };
  //
  // 4) render
  //
  return (
    <div className="w-full">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          disabled={disabled || readonly}
          className={cn(
            'w-full trigger-wrapper text-[#333] text-sm min-h-[40px] min-w-[60px] rounded-[8px] border border-[var(--color-border)] bg-white px-2 py-2 !text-base text-[#4C4748] cursor-pointer',
            error ? 'border-red-500' : 'border-[var(--color-border)]',
            className
          )}
        >
          <div
            className={cn(
              'w-full flex justify-between items-center rounded cursor-pointer',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            {valueArr.length > 0 ? (
              multiple ? (
                // render pills for multiple
                <div className="flex flex-wrap gap-1">
                  {valueArr.map((v) => (
                    <span
                      key={v.value}
                      className="inline-flex items-center px-2 py-0.5 bg-[#efefef] rounded text-sm"
                    >
                      {v.icon && (
                        <HFNIcon
                          name={v.icon}
                          size={12}
                          color="currentColor"
                          className="mr-1"
                        />
                      )}
                      <span className="mr-1 cursor-default">
                        {generateLabelFromPattern(v, optionLabelPattern)}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          selectOption(v); // toggles it off
                        }}
                        className="text-gray-500 hover:text-gray-800 cursor-pointer"
                        aria-label={`Remove ${v.label}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                // single: just the label + optional icon
                <div className="flex items-center gap-2 min-w-0">
                  {valueArr[0].icon && (
                    <HFNIcon
                      name={valueArr[0].icon}
                      size={16}
                      color="currentColor"
                    />
                  )}
                  <span className="selectedValue truncate">
                    {generateLabelFromPattern(valueArr[0], optionLabelPattern)}
                  </span>
                </div>
              )
            ) : (
              <span className="text-gray-400">{placeholder}</span>
            )}

            {finalLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : open ? (
              <ChevronUp className="h-4 w-4 opacity-50" />
            ) : (
              <ChevronDown className="h-4 w-4 opacity-50" />
            )}
          </div>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          side="bottom"
          className="w-full max-w-none p-0 !text-base bg-white rounded-b-md overflow-hidden shadow-lg border-[var(--color-border)]"
          style={{ minWidth: 'var(--radix-popover-trigger-width)' }}
        >
          <Command>
            {searchIsAvailable && (
              <CommandInput
                placeholder="Search..."
                value={searchValue}
                onValueChange={setSearchValue}
                className="border-0 px-3 py-2"
              />
            )}
            <CommandList>
              {filteredOptions.length === 0 && !finalLoading && (
                <CommandEmpty>
                  {fetchError ? 'Error loading options' : 'No results found.'}
                </CommandEmpty>
              )}
              <CommandGroup>
                {filteredOptions.map((opt) => {
                  const isSelected = valueArr.some(
                    (v) => v.value === opt.value
                  );
                  return (
                    <CommandItem
                      key={opt.value}
                      onSelect={() => selectOption(opt)}
                      className="hover:bg-gray-50 flex items-center px-3 py-2 cursor-pointer hoverStyles"
                    >
                      {opt.icon && (
                        <HFNIcon
                          name={opt.icon}
                          size={24}
                          color="currentColor"
                          className="mr-2"
                        />
                      )}
                      <span>
                        {generateLabelFromPattern(opt, optionLabelPattern)}
                      </span>
                      <Check
                        className={cn(
                          'ml-auto h-4 w-4 transition-opacity',
                          isSelected ? 'opacity-100' : 'opacity-0'
                        )}
                      />
                    </CommandItem>
                  );
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

InputSelect.displayName = 'HFNSelect';
