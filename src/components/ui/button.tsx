import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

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
        ghost: 'hover:bg-accent hover:text-accent-foreground',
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

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
