'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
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
  className?: string;
  defaultCountry?: string;
  defaultValue?: City | null;
  value?: City | null;
  onChange?: (val: City) => void;
  dataFetchUrl?: string;
  allowClear?: boolean;
  error?: boolean;
  disabled?: boolean;
  readonly?: boolean;
}

export const CityAutocomplete: React.FC<CityAutocompleteProps> = ({
  className,
  defaultCountry,
  defaultValue,
  value = null,
  onChange,
  dataFetchUrl = '',
  allowClear = false,
  error = false,
  disabled = false,
  readonly = false,
}) => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);

  //  Caches (per component instance)
  const cityByIdCache = useRef<Record<string | number, City>>({});
  const searchCache = useRef<Record<string, City[]>>({});

  const displayCity = useCallback((city: City) => {
    const parts = city.complete_name
      ? city.complete_name.split('/').reverse().slice(1)
      : [];
    const suffix = parts.length ? `, ${parts.join(', ')}` : '';
    return `${city.name}${suffix}`;
  }, []);

  const clearSelection = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSearchTerm('');
    setCities([]);
    onChange?.({ id: '', name: '' });
  };

  /* -------------------------------------------------------------------------- */
  /*                      Load by ID (avoid duplicate calls)                  */
  /* -------------------------------------------------------------------------- */
  const fetchCityById = useCallback(
    async (cityId: string | number) => {
      if (!cityId) return null;

      //  Use cache if available
      if (cityByIdCache.current[cityId]) {
        return cityByIdCache.current[cityId];
      }

      try {
        const res = await fetch(`${dataFetchUrl}/cities/id/${cityId}.json`);
        const fullCity = (await res.json()) as City;

        //  cache it
        cityByIdCache.current[cityId] = fullCity;
        return fullCity;
      } catch {
        return null;
      }
    },
    [dataFetchUrl]
  );

  /* -------------------------------------------------------------------------- */
  /*                    Sync when value or defaultValue changes               */
  /* -------------------------------------------------------------------------- */
  useEffect(() => {
    const citySource = value ?? defaultValue;
    if (!citySource) return;

    setSearchTerm('');

    //  Already has full details → no need to fetch
    if (citySource.complete_name && citySource.state) {
      return;
    }

    //  Otherwise fetch details by ID
    if (citySource.id) {
      setLoading(true);

      fetchCityById(citySource.id)
        .then((full) => {
          const finalCity = full ?? citySource;
          onChange?.(finalCity);
          setSearchTerm(displayCity(finalCity));
        })
        .finally(() => setLoading(false));
    }
  }, [value, defaultValue, displayCity, onChange, fetchCityById]);

  /* -------------------------------------------------------------------------- */
  /*                        Debounced Search (cached)                        */
  /* -------------------------------------------------------------------------- */

  useDebounce(
    async () => {
      if (searchTerm.length < 3) {
        setCities([]);
        return;
      }

      const prefix = searchTerm.slice(0, 3).toLowerCase();
      const key = `${defaultCountry ?? ''}_${prefix}`;

      // Use cached results
      if (searchCache.current[key]) {
        setCities(searchCache.current[key]);
        return;
      }

      setLoading(true);
      try {
        const countrySegment = defaultCountry ? `${defaultCountry}/` : '';
        const res = await fetch(
          `${dataFetchUrl}/cities/${countrySegment}${prefix}.json`
        );
        const list = (await res.json()) as City[];
        let cityList = list;

        if (prefix?.startsWith('hyd')) {
          const HYD_ID = 817194;

          const hydItem = list?.find((item) => item?.id === HYD_ID);

          cityList = hydItem
            ? [hydItem, ...list.filter((item) => item?.id !== HYD_ID)]
            : list;
        }

        // Cache results
        searchCache.current[key] = cityList;
        setCities(cityList);
      } catch {
        setCities([]);
      } finally {
        setLoading(false);
      }
    },
    500,
    [searchTerm, defaultCountry, dataFetchUrl]
  );

  /* -------------------------------------------------------------------------- */
  /*                            Select City                                   */
  /* -------------------------------------------------------------------------- */
  const handleSelect = useCallback(
    (city: City) => {
      onChange?.(city);
      setSearchTerm(displayCity(city));
      setCities([]);
      setOpen(false);
    },
    [onChange, displayCity]
  );

  /* -------------------------------------------------------------------------- */

  return (
    <div className={className}>
      <Popover
        open={open}
        onOpenChange={(isOpen) => {
          setOpen(isOpen);

          if (!isOpen) {
            // Clear search + results when closing
            setSearchTerm('');
            setCities([]);
          }
        }}
      >
        <PopoverTrigger
          disabled={disabled || readonly}
          className={cn(
            'w-full trigger-wrapper text-[#333] text-sm h-[40px] min-w-[80px] rounded-[8px] border border-[var(--color-border)] bg-white px-2 py-2 !text-base text-[#4C4748] cursor-pointer',
            error ? 'border-red-500' : 'border-[var(--color-border)]',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          <div className="flex items-center w-full justify-between">
            {/* GROUP the text + X button so they stay together */}
            <div className="flex items-center gap-1 truncate flex-1">
              <span className="truncate">
                {value?.id ? displayCity(value) : 'Select city...'}
              </span>
              {value?.id && allowClear && !readonly && (
                <X
                  className="h-4 w-4 cursor-pointer"
                  onClick={clearSelection}
                  style={{
                    pointerEvents: disabled || readonly ? 'none' : undefined,
                  }}
                />
              )}
            </div>

            {/* arrow / loader is the only other element, so it sticks to the right */}
            {loading ? (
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
          className="
            relative
            z-10
            overflow-y-auto
            rounded-t-none
            bg-white
            p-0
            text-[#333] text-sm
            w-full
            border-[var(--color-border)]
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
              disabled={disabled || readonly}
              readOnly={readonly}
            />
            <CommandList>
              <CommandEmpty>No cities found.</CommandEmpty>
              <CommandGroup>
                {cities.map((city) => (
                  <CommandItem
                    key={city.id}
                    value={city.name}
                    disabled={disabled || readonly}
                    onSelect={() => !readonly && handleSelect(city)}
                    className="cursor-pointer"
                  >
                    <div>
                      <div className="text-[#333] text-sm">{city.name}</div>
                      <div className="text-[#333] text-sm">
                        {city.complete_name
                          ?.split('/')
                          .reverse()
                          .slice(1)
                          .join(', ')}
                      </div>
                    </div>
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
