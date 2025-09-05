import { cva } from 'class-variance-authority';
import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { CheckIcon } from 'lucide-react';

const checkboxStyles = cva(
  [
    'rounded border border-[#B7B9BB]',
    'hover:border-[#039] hover:bg-[#E6EBF5]',
    'focus:outline-none focus:border-[#95AAD5]',
    'data-[state=checked]:bg-[#E6EBF5]',
    'data-[state=checked]:border-[#039]',
  ],
  {
    variants: {
      size: {
        sm: 'h-4 w-4',
        md: 'h-5 w-5',
        lg: 'h-6 w-6',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label: string;
  defaultChecked?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, size, ...props }, ref) => (
  <label className="inline-flex items-center space-x-2 cursor-pointer">
    <CheckboxPrimitive.Root
      ref={ref}
      className={checkboxStyles({ size, className })}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        className="
          flex items-center justify-center
          text-transparent
          data-[state=checked]:text-[#039]
        "
      >
        <CheckIcon className="h-4 w-4" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
    {label && <span className="select-none text-sm">{label}</span>}
  </label>
));

Checkbox.displayName = 'HFNCheckbox';
