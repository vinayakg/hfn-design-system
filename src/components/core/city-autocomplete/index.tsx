'use client';

import React, { useState, useEffect, useCallback } from 'react';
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
import { ChevronDown, ChevronUp, Loader2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import useDebounce from '@/hooks/useDebounce';

export interface City {
  id: string | number;
  name: string;
  state?: string;
  country?: string;
  complete_name?: string;
}

export interface CityAutocompleteProps {
  name?: string;
  className?: string;
  label?: string;
  required?: boolean;
  defaultCountry?: string;
  defaultValue?: City | null;
  onChange?: (val: City) => void;
  value?: City | null;
  dataFetchUrl: string; // e.g. "/api"
  allowClear: boolean;
}

export const CityAutocomplete: React.FC<CityAutocompleteProps> = ({
  className,
  defaultCountry,
  defaultValue,
  value = null,
  onChange,
  dataFetchUrl,
  allowClear = false,
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const displayCity = useCallback((city: City) => {
    const parts = city.complete_name
      ? city.complete_name.split('/').reverse().slice(1)
      : [];
    const suffix = parts.length > 0 ? parts.join(', ') : '';
    return `${city.name}${suffix ? `, ${suffix}` : ''}`;
  }, []);

  const clearSelection = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSearchTerm('');
    setCities([]);
    onChange?.({ id: '', name: '' });
  };

  // sync when `value` changes
  useEffect(() => {
    if (!value) {
      setSearchTerm('');
      return;
    }

    if (value.name && !value.id) {
      setSearchTerm(value.name);
      return;
    }

    if (value.id && (!value.complete_name || !value.state)) {
      setLoading(true);
      fetch(`${dataFetchUrl}/cities/id/${value.id}.json`)
        .then((r) => r.json())
        .then((fullCity: City) => {
          if (fullCity && onChange) {
            onChange(fullCity);
          } else {
            setSearchTerm(displayCity(value));
          }
        })
        .catch(() => {
          setSearchTerm(displayCity(value));
        })
        .finally(() => {
          setLoading(false);
        });
      return;
    }

    setSearchTerm(displayCity(value));
  }, [value, dataFetchUrl, onChange, displayCity]);

  // fetch defaultValue on mount
  useEffect(() => {
    if (defaultValue?.id) {
      fetch(`${dataFetchUrl}/cities/id/${defaultValue.id}.json`)
        .then((r) => r.json())
        .then((fullCity: City) => {
          if (fullCity && onChange) {
            onChange(fullCity);
            setSearchTerm(displayCity(fullCity));
          }
        });
    }
  }, [defaultValue, dataFetchUrl, onChange, displayCity]);

  // debounced city search
  useDebounce(
    async () => {
      if (searchTerm.length < 3) {
        setCities([]);
        return;
      }
      setLoading(true);
      const prefix = searchTerm.slice(0, 3).toLowerCase();
      const countrySegment = defaultCountry ? `${defaultCountry}/` : '';
      try {
        const resp = await fetch(
          `${dataFetchUrl}/cities/${countrySegment}${prefix}.json`
        );
        const data: City[] = await resp.json();
        setCities(data || []);

        if (value?.name && !value.id && data.length) {
          const exact = data.find(
            (c) => c.name.toLowerCase() === value.name.toLowerCase()
          );
          if (exact) {
            onChange?.(exact);
            setSearchTerm(displayCity(exact));
            setCities([]);
          }
        }
      } catch {
        setCities([]);
      } finally {
        setLoading(false);
      }
    },
    500,
    [searchTerm, value, defaultCountry, dataFetchUrl, onChange, displayCity]
  );

  const handleSelect = useCallback(
    (city: City) => {
      onChange?.(city);
      setSearchTerm(displayCity(city));
      setOpen(false);
      setCities([]);
    },
    [onChange, displayCity]
  );

  const renderOption = (city: City) => {
    const parts = city.complete_name
      ? city.complete_name.split('/').reverse().slice(1)
      : [];
    const suffix = parts.length > 0 ? parts.join(', ') : '';
    return (
      <div className="block" data-testid="option-name">
        <div className="font-medium text-primary text-[var(--theme-color-primary)]">
          {city.name}
        </div>
        <div className="text-gray-600">{suffix}</div>
      </div>
    );
  };

  // reset searchTerm when popover opens/closes
  useEffect(() => {
    setSearchTerm('');
  }, [open]);

  return (
    <div className={className}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="w-full trigger-wrapper">
          <div
            className={cn(
              'w-full justify-between items-center flex gap-1',
              className
            )}
          >
            <div className="flex flex-wrap gap-1 flex-1">
              <span
                className={cn(
                  'flex-grow truncate text-left',
                  value?.id ? 'value' : 'placeholder'
                )}
              >
                {value?.id ? displayCity(value) : 'Select city...'}
              </span>

              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : open ? (
                <ChevronUp className="h-4 w-4 opacity-50" />
              ) : (
                <ChevronDown className="h-4 w-4 opacity-50" />
              )}
              {value?.id && allowClear && (
                <span className="cursor-pointer">
                  <X onClick={clearSelection} className="h-4 w-4" />
                </span>
              )}
            </div>
          </div>
        </PopoverTrigger>

        <PopoverContent
          align="start"
          side="bottom"
          className="
            relative
            z-10
            overflow-y-auto
            rounded-t-none
            bg-white
            p-0
            !text-base
            w-full
            max-w-none
          "
          style={{ minWidth: 'var(--radix-popover-trigger-width)' }}
        >
          <Command className="w-full">
            <CommandInput
              placeholder="Search city..."
              value={searchTerm}
              onValueChange={setSearchTerm}
              className="border-0"
            />
            <CommandList>
              <CommandEmpty>No cities found.</CommandEmpty>
              <CommandGroup className="w-full">
                {cities.map((c) => (
                  <CommandItem
                    key={c.id}
                    value={c.name}
                    onSelect={() => handleSelect(c)}
                    className="w-full flex items-center justify-start cursor-pointer hoverStyles"
                  >
                    {renderOption(c)}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

CityAutocomplete.displayName = 'HFNCityAutocomplete';
