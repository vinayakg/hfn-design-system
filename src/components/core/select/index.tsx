import * as React from 'react';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export interface SelectOption {
  value: string;
  label: string;
  leading?: React.ReactNode;
}

export interface InputSelectProps {
  name: string;
  options: SelectOption[];
  className?: string;
  onChange?: (_value: SelectOption) => void;
  onBlur?: () => void;
  value?: SelectOption;
  placeholder?: string;
  disabled?: boolean;
  setError?: (_error: string) => void;
}

const InputSelect = React.forwardRef<HTMLButtonElement, InputSelectProps>(
  (
    {
      name,
      options,
      className,
      onChange,
      onBlur,
      value,
      placeholder,
      disabled,
      ...props
    },
    ref
  ) => {
    const handleValueChange = (newValue: string) => {
      const selectedOption = options.find((o) => o.value === newValue);
      if (selectedOption) {
        onChange?.(selectedOption);
      }
    };

    return (
      <div className={className}>
        {/* the actual Radix/Select trigger */}
        <Select
          name={name}
          onValueChange={handleValueChange}
          value={value ? value.value : ''}
          onOpenChange={() => onBlur?.()}
          disabled={disabled}
        >
          <SelectTrigger
            ref={ref}
            className={cn(
              'h-[40px] w-full rounded-[8px] bg-white px-3 py-2 !text-base text-[#4C4748] placeholder:text-gray-400 cursor-pointer',
              disabled && 'cursor-not-allowed opacity-50',
              'selectTrigger'
            )}
            {...props}
          >
            {/* Render the leading icon  label of the selected value */}
            <SelectValue
              placeholder={placeholder}
              className="flex items-center text-[12px] text-[#4C4748]"
            >
              <div className="flex items-center w-full">
                {value?.leading && (
                  <span className="mr-2 flex-shrink-0">{value.leading}</span>
                )}
                <span className="flex-1 truncate">
                  {value?.label ?? placeholder}
                </span>
              </div>
            </SelectValue>
          </SelectTrigger>

          {/* The dropdown items */}
          <SelectContent className="z-50 !max-h-[200px] rounded-[8px] border border-gray-200 bg-white shadow-md">
            {options.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                className="hoverStyles font-poppins cursor-pointer"
              >
                <div className="flex items-center">
                  {option.leading && (
                    <span className="mr-2 flex-none">{option.leading}</span>
                  )}
                  <span className="flex-1">{option.label}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }
);

InputSelect.displayName = 'HFNInputSelect';
export { InputSelect };
