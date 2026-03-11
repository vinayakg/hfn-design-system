import * as React from 'react';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import {
  Command,
  CommandInput,
  CommandList,
  CommandItem,
} from '@/components/ui/command';
import {
  type CountryCode,
  parsePhoneNumberFromString,
} from 'libphonenumber-js';
import { getCountryCallingCode } from 'libphonenumber-js/max';
import ReactCountryFlag from 'react-country-flag';
import countries from '../../../data/countries.json';

interface PhoneInputChange {
  countryCode: CountryCode;
  phoneNumber: string;
  isValid: boolean;
  dialCode: string;
}

interface CountryData {
  englishShortName: string;
  frenchShortName: string;
  countryCode: CountryCode | any; // eslint-disable-line @typescript-eslint/no-explicit-any
  alpha3Code: string;
  numeric: number;
}

export interface PhoneInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  name?: string;
  required?: boolean;
  error?: string;
  onChange?: (_data: PhoneInputChange) => void;
  setError?: (_err: string) => void;
  country?: CountryCode;
  className?: string;
}

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      name,
      required,
      error,
      onChange,
      className,
      country = 'IN',
      value,
      ...props
    },
    ref
  ) => {
    const countriesData: CountryData[] = countries;
    const [selectedCountry, setSelectedCountry] =
      React.useState<CountryCode>(country);
    const [phoneNumber, setPhoneNumber] = React.useState<string>(
      String(value || '')
    );
    const [isValid, setIsValid] = React.useState(true);
    const [open, setOpen] = React.useState(false);
    const [searchTerm, setSearchTerm] = React.useState('');
    const disabled = props?.disabled || false;
    const readOnly = props?.readOnly || false;
    React.useEffect(() => {
      if (country) setSelectedCountry(country);
    }, [country]);

    // Custom filtering logic to prioritize countries starting with search term
    const filteredCountries = React.useMemo(() => {
      if (!searchTerm.trim()) {
        return countriesData;
      }

      const searchLower = searchTerm.toLowerCase();

      return countriesData
        .filter((country) =>
          country.englishShortName.toLowerCase().includes(searchLower)
        )
        .sort((a, b) => {
          const aName = a.englishShortName.toLowerCase();
          const bName = b.englishShortName.toLowerCase();

          // Check if country name starts with search term
          const aStartsWith = aName.startsWith(searchLower);
          const bStartsWith = bName.startsWith(searchLower);

          // If one starts with search term and the other doesn't, prioritize the one that starts with it
          if (aStartsWith && !bStartsWith) return -1;
          if (!aStartsWith && bStartsWith) return 1;

          // If both start with search term or neither does, sort alphabetically
          return aName.localeCompare(bName);
        });
    }, [countriesData, searchTerm]);

    const handleCountryChange = (newCountry: CountryCode) => {
      setSelectedCountry(newCountry);
      validatePhoneNumber(phoneNumber, newCountry);
      setOpen(false);
      setSearchTerm(''); // Clear search when country is selected
    };

    const handlePhoneNumberChange = (
      e: React.ChangeEvent<HTMLInputElement>
    ) => {
      const newValue = e.target.value.replace(/\D/g, '');
      setPhoneNumber(newValue);
      validatePhoneNumber(newValue, selectedCountry);
    };

    const validatePhoneNumber = (number: string, countryCode: CountryCode) => {
      if (number.length === 0) {
        setIsValid(true);
        onChange?.({
          countryCode,
          phoneNumber: number,
          isValid: false,
          dialCode: getCountryCallingCode(countryCode),
        });
        return;
      }
      try {
        const phoneNumber = parsePhoneNumberFromString(number, countryCode);
        const valid = phoneNumber ? phoneNumber.isValid() : false;
        setIsValid(valid);
        onChange?.({
          countryCode,
          phoneNumber: number,
          isValid: valid,
          dialCode: getCountryCallingCode(countryCode),
        });
      } catch {
        setIsValid(false);
        onChange?.({
          countryCode,
          phoneNumber: number,
          isValid: false,
          dialCode: getCountryCallingCode(countryCode),
        });
      }
    };

    return (
      <div className={className}>
        <div className="flex items-start gap-1">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild disabled={disabled || readOnly}>
              <button
                className={cn(
                  'countryCode text-[#333] text-sm h-[40px] min-w-[80px] rounded-[8px] border border-[var(--color-border)] bg-white px-2 py-2 !text-base text-[#4C4748] cursor-pointer',
                  disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                )}
              >
                <span className="flex items-center gap-2 text-[#333] text-sm">
                  <ReactCountryFlag
                    countryCode={selectedCountry}
                    svg
                    className="h-4 w-6 rounded-sm object-contain"
                  />
                  <span className="text-[#333] text-sm">
                    +{getCountryCallingCode(selectedCountry)}
                  </span>
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent
              className="popover-size relative z-10 overflow-y-auto rounded-t-none bg-white p-0 text-[#333] text-sm"
              align="start"
              side="bottom"
            >
              <Command shouldFilter={false}>
                <CommandInput
                  placeholder="Search country"
                  value={searchTerm}
                  onValueChange={setSearchTerm}
                  className="border-0"
                />
                <CommandList>
                  {filteredCountries.map((country) => (
                    <CommandItem
                      key={country.countryCode}
                      value={country.englishShortName}
                      onSelect={() => handleCountryChange(country.countryCode)}
                      className="hoverStyles cursor-pointer"
                    >
                      <ReactCountryFlag
                        countryCode={country.countryCode}
                        svg
                        className="h-4 w-6 rounded-sm object-contain"
                      />
                      <span className="ml-2">
                        +{getCountryCallingCode(country.countryCode)}{' '}
                        {country.englishShortName}
                      </span>
                    </CommandItem>
                  ))}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <Input
            type="tel"
            name={name}
            id={name}
            ref={ref}
            required={required}
            value={phoneNumber}
            onChange={handlePhoneNumberChange}
            className={cn(
              'h-[40px] rounded-[8px] bg-white px-3 py-2 text-[#333] text-sm text-[#0A0A0B] placeholder:text-gray-400',
              `${error ? 'error-field border border-red-500' : 'border border-[var(--color-border)]'}`,
              !isValid && phoneNumber && 'border-red-500'
            )}
            placeholder="98765xxxxx"
            {...props}
          />
        </div>
        {(error || (!isValid && phoneNumber)) && (
          <p className="required text-red-600 mt-1 text-sm">
            {error || 'Please enter a valid phone number'}
          </p>
        )}
      </div>
    );
  }
);

PhoneInput.displayName = 'HFNPhoneInput';
