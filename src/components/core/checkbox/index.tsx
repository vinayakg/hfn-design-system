// src/components/core/checkbox/index.tsx
import { cva } from 'class-variance-authority';
import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { CheckIcon, Minus } from 'lucide-react';

const checkboxStyles = cva(
  // base styles for shape, layout, focus‐outline, etc
  ['rounded', 'focus:outline-none', 'cursor-pointer'],
  {
    variants: {
      size: {
        sm: 'h-4 w-4',
        md: 'h-5 w-5',
        lg: 'h-6 w-6',
      },
      color: {
        // "primary" is exactly your original colors
        default: [
          'border border-[#B7B9BB]',
          'hover:border-[#039] hover:bg-[#E6EBF5]',
          'focus:border-[#95AAD5]',
          'data-[state=checked]:bg-[#E6EBF5]',
          'data-[state=checked]:border-[#039]',
          'data-[state=checked]:text-[#039]',
        ],
        // add as many other named colors as you like:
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
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label?: string;
  defaultChecked?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'auto' | 'default';
}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, size, color, ...props }, ref) => (
  <label className="inline-flex items-center space-x-2 cursor-pointer">
    <CheckboxPrimitive.Root
      ref={ref}
      className={checkboxStyles({ size, color, className })}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center">
        {props.checked === 'indeterminate' ? (
          <Minus className="h-4 w-4" />
        ) : (
          <CheckIcon className="h-4 w-4" />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
    {label && <span className="select-none text-sm">{label}</span>}
  </label>
));

Checkbox.displayName = 'HFNCheckbox';
