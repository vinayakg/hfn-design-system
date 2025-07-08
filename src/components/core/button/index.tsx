// components/ui/button.tsx
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

const buttonVariants = cva(
  'inline-flex justify-center items-center font-bold rounded-[8px]',
  {
    variants: {
      variant: {
        primary:
          'bg-[var(--color-btn-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-btn-primary-hover)]',
        secondary:
          'bg-[var(--color-gray-50)] text-[var(--color-gray-800)] hover:bg-[var(--color-gray-100)]',
        warning:
          'bg-[var(--color-warning-300)] text-[var(--color-white)] hover:bg-[var(--color-warning-400)]',
        success:
          'bg-[var(--color-accent-300)] text-[var(--color-white)] hover:bg-[var(--color-accent-400)]',
        error:
          'bg-[var(--color-error-300)] text-[var(--color-white)] hover:bg-[var(--color-error-400)]',
        outline:
          'border border-[var(--color-btn-primary)] text-[var(--color-btn-primary)] hover:bg-[var(--color-btn-outline-hover)]',
        text: 'text-[var(--color-btn-primary)]',
      },
      size: {
        l: 'text-base px-[22px] py-[11px] ',
        m: 'text-sm px-[16px] py-[6px]',
        s: 'text-xs px-[10px] py-[4px]',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'l',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  label?: string;
  iconName?: string;
  iconClass?: string;
  iconPosition?: 'left' | 'right';
}

const HFNButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      label,
      iconName,
      iconClass = 'text-white',
      iconPosition = 'left',
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const icon = iconName ? (
      <Icon name={iconName} size={16} className={iconClass} />
    ) : null;
    return (
      <Button
        className={cn(buttonVariants({ variant, size }), className)}
        variant="primary"
        size="l"
        ref={ref}
        onClick={onClick}
        {...props}
      >
        {icon && iconPosition === 'left' && icon}
        {children ?? label}
        {icon && iconPosition === 'right' && icon}
      </Button>
    );
  }
);

HFNButton.displayName = 'Button';

export { HFNButton };
