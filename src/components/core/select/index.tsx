import * as React from 'react';
import * as RadixSelect from '@radix-ui/react-select';

export type SelectOption = {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode | string;
  newTab?: boolean;
};

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  placeholder?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * A forwardRef wrapper around Radix Select.Trigger (a button under the hood).
 * Accepts an array of { value, label } so you can pass in static or dynamically
 * fetched options.
 */
export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      options,
      value,
      placeholder = 'Select…',
      onValueChange,
      disabled = false,
      className,
    },
    ref
  ) => {
    return (
      <RadixSelect.Root
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
      >
        <RadixSelect.Trigger
          ref={ref}
          className={className}
          aria-label="Select an option"
        >
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon /* you can put your own chevron icon here */ />
        </RadixSelect.Trigger>

        <RadixSelect.Portal>
          <RadixSelect.Content>
            <RadixSelect.ScrollUpButton>▲</RadixSelect.ScrollUpButton>
            <RadixSelect.Viewport>
              {options.map((opt) => (
                <RadixSelect.Item
                  key={opt.value}
                  value={opt.value}
                  className="radix-item"
                >
                  <RadixSelect.ItemText>{opt.label}</RadixSelect.ItemText>
                  <RadixSelect.ItemIndicator>✓</RadixSelect.ItemIndicator>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
            <RadixSelect.ScrollDownButton>▼</RadixSelect.ScrollDownButton>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    );
  }
);

Select.displayName = 'HFNSelect';
