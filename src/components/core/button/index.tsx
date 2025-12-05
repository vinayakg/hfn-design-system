import * as React from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { HFNIcon, IconName } from '@/components/core/icon';

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center',
    'rounded-md font-medium',
    'transition-colors',
    'focus:outline-none',
    'cursor-pointer',
    'disabled:opacity-50 disabled:cursor-not-allowed',
  ].join(' '),
  {
    variants: {
      variant: {
        solid: '',
        outline: '',
        text: '',
      },
      color: {
        auto: '',
        primary: '',
        secondary: '',
        warning: '',
        success: '',
        error: '',
        default: '',
      },
      size: {
        sm: 'px-2 py-1 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
      },
    },
    compoundVariants: [
      {
        variant: 'solid',
        color: 'primary',
        class:
          'bg-[var(--color-primary-300)] text-[var(--color-white)] hover:bg-[var(--color-primary-400)]',
      },
      {
        variant: 'solid',
        color: 'secondary',
        class:
          'bg-[var(--color-secondary-300)] text-[var(--color-white)] hover:bg-[var(--color-secondary-400)]',
      },
      {
        variant: 'solid',
        color: 'warning',
        class:
          'bg-[var(--color-warning-300)] text-[var(--color-white)] hover:bg-[var(--color-warning-400)]',
      },
      {
        variant: 'solid',
        color: 'success',
        class:
          'bg-[var(--color-accent-300)] text-[var(--color-white)] hover:bg-[var(--color-accent-400)]',
      },
      {
        variant: 'solid',
        color: 'error',
        class:
          'bg-[var(--color-error-300)] text-[var(--color-white)] hover:bg-[var(--color-error-400)]',
      },
      {
        variant: 'solid',
        color: 'default',
        class:
          'bg-[var(--color-gray-50)] text-[var(--color-black)] hover:bg-[var(--color-gray-100)]',
      },
      // OUTLINE
      {
        variant: 'outline',
        color: 'primary',
        class:
          'border border-[var(--color-primary-100)] text-[var(--color-primary-300)] hover:bg-[var(--color-primary-50)] focus:outline-none',
      },
      {
        variant: 'outline',
        color: 'secondary',
        class:
          'border border-[var(--color-secondary-200)] text-[var(--color-secondary-300)] hover:bg-[var(--color-secondary-50)] focus:outline-none',
      },
      {
        variant: 'outline',
        color: 'warning',
        class:
          'border border-[var(--color-warning-100)] text-[var(--color-warning-300)] hover:bg-[var(--color-warning-50)] focus:outline-none',
      },
      {
        variant: 'outline',
        color: 'success',
        class:
          'border border-[var(--color-accent-100)] text-[var(--color-accent-300)] hover:bg-[var(--color-accent-50)] focus:outline-none',
      },
      {
        variant: 'outline',
        color: 'error',
        class:
          'border border-[var(--color-error-100)] text-[var(--color-error-300)] hover:bg-[var(--color-error-50)] focus:outline-none',
      },
      {
        variant: 'outline',
        color: 'default',
        class:
          'border border-[var(--color-gray-100)] text-[var(--color-gray-300)] hover:bg-[var(--color-gray-50)] focus:outline-none',
      },
      // TEXT - Varinat
      {
        variant: 'text',
        color: 'primary',
        class:
          'text-[var(--color-primary-300)] hover:bg-[var(--color-primary-50)] focus:outline-none',
      },
      {
        variant: 'text',
        color: 'secondary',
        class:
          'text-[var(--color-secondary-300)] hover:bg-[var(--color-secondary-50)] focus:outline-none',
      },
      {
        variant: 'text',
        color: 'warning',
        class:
          'text-[var(--color-warning-300)] hover:bg-[var(--color-warning-50)] focus:outline-none',
      },
      {
        variant: 'text',
        color: 'success',
        class:
          'text-[var(--color-accent-300)] hover:bg-[var(--color-accent-50)] focus:outline-none',
      },
      {
        variant: 'text',
        color: 'error',
        class:
          'text-[var(--color-error-300)] hover:bg-[var(--color-error-50)] focus:outline-none',
      },
      {
        variant: 'text',
        color: 'default',
        class:
          'text-[var(--color-gray-300)] hover:bg-[var(--color-gray-50)] focus:outline-none',
      },

      {
        variant: 'solid',
        color: 'auto',
        class:
          'bg-[var(--theme-color-primary)] text-[var(--theme-color-secondary-text)] hover:bg-[var(--theme-color-primary-hover)]',
      },
      {
        variant: 'outline',
        color: 'auto',
        class:
          'border border-[var(--theme-color-primary)] text-[var(--theme-secondary-primary)] hover:bg-[var(--theme-color-primary-hover)] hover:text-[var(--theme-color-secondary-text)]',
      },
      {
        variant: 'text',
        color: 'auto',
        class: 'text-[var(--theme-color-primary)] hover:underline',
      },
    ],
    defaultVariants: {
      variant: 'solid',
      color: 'auto',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'>,
    VariantProps<typeof buttonVariants> {
  label?: string;
  iconName?: IconName;
  iconPosition?: 'left' | 'right';
}

const HFNButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      color = 'auto',
      size,
      disabled,
      label,
      iconName,
      iconPosition = 'left',
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const combinedClassName = cn(
      buttonVariants({ variant, color, size }),
      className
    );

    const textColorClass =
      combinedClassName.split(' ').find((cls) => cls.startsWith('text-')) ??
      'text-white';

    const icon = iconName ? (
      <span
        className={cn(
          'inline-flex items-center justify-center',
          iconPosition === 'left' ? 'mr-2' : 'ml-2'
        )}
      >
        <HFNIcon name={iconName} size={18} color={textColorClass} />
      </span>
    ) : null;

    console.log(icon);

    return (
      <button
        className={combinedClassName}
        disabled={disabled}
        ref={ref}
        onClick={onClick}
        {...props}
      >
        {icon && iconPosition === 'left' && icon}
        {children ?? label}
        {icon && iconPosition === 'right' && icon}
      </button>
    );
  }
);

HFNButton.displayName = 'HFNButton';

export { HFNButton };
