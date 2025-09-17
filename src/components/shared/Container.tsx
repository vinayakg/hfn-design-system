import React, { forwardRef, HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const containerVariants = cva(
  'mx-auto w-full px-4', // shared styles
  {
    variants: {
      size: {
        sm: 'hfn-container-sm',
        md: 'hfn-container-md',
        lg: 'hfn-container-lg',
        xl: 'hfn-container-xl',
      },
    },
    defaultVariants: {
      size: 'lg',
    },
  }
);

export interface ContainerProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ size, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={containerVariants({ size, className })}
        {...props}
      />
    );
  }
);

Container.displayName = 'Container';
