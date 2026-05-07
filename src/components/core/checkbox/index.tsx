import { cva } from 'class-variance-authority';
import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { CheckIcon } from 'lucide-react';

const checkboxStyles = cva(
  ['rounded', 'focus:outline-none', 'cursor-pointer', 'shrink-0'],
  {
    variants: {
      size: {
        sm: 'h-4 w-4',
        md: 'h-5 w-5',
        lg: 'h-6 w-6',
      },
      color: {
        default: [
          'border border-[#B7B9BB]',
          'hover:border-[#039] hover:bg-[#E6EBF5]',
          'focus:border-[#95AAD5]',
          'data-[state=checked]:bg-[#E6EBF5]',
          'data-[state=checked]:border-[#039]',
          'data-[state=checked]:text-[#039]',
        ],
        auto: [
          'border border-[#B7B9BB]',
          'hover:border-[#fff] hover:bg-[var(--theme-color-primary)]',
          'data-[state=checked]:bg-[var(--theme-color-primary)]',
          'data-[state=checked]:text-[var(--theme-color-secondary-text)]',
        ],
      },
    },
    defaultVariants: {
      size: 'md',
      color: 'auto',
    },
  }
);

export interface CheckboxProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
    'onChange'
  > {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  readonly?: boolean; // note: lowercase or camelCase—your call
  size?: 'sm' | 'md' | 'lg';
  color?: 'auto' | 'default';
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(
  (
    {
      label,
      size,
      color,
      checked,
      onChange,
      disabled = false,
      readonly = false,
      className,
      ...props
    },
    ref
  ) => {
    const wrapperClasses = [
      'inline-flex items-start space-x-2 cursor-pointer',
      disabled && 'cursor-not-allowed opacity-60',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <label className={wrapperClasses}>
        <CheckboxPrimitive.Root
          ref={ref}
          className={checkboxStyles({ size, color, className })}
          checked={checked}
          disabled={disabled}
          onCheckedChange={(state) => {
            // if disabled or readonly, do nothing
            if (disabled || readonly) return;
            // push a fake input-style event to your onChange
            onChange?.({
              target: { checked: Boolean(state), value: Boolean(state) },
            } as unknown as React.ChangeEvent<HTMLInputElement>);
          }}
          aria-readonly={readonly}
          {...props}
        >
          <CheckboxPrimitive.Indicator className="flex items-center justify-center">
            <CheckIcon className="h-4 w-4" />
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>

        {label && <span className="select-none text-sm">{label}</span>}
      </label>
    );
  }
);

Checkbox.displayName = 'HFNCheckbox';
