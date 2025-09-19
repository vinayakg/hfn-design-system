// src/components/core/badge/index.tsx
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import clsx from 'clsx';

type Color = 'auto' | 'gray' | 'primary' | 'red' | 'green' | 'yellow';

type Variant = 'solid' | 'subtle' | 'outline';

type Size = 'sm' | 'md' | 'lg';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * color theme for the badge
   * @default 'gray'
   */
  color?: Color;
  /**
   * style variant
   * @default 'solid'
   */
  variant?: Variant;
  /**
   * one of three sizes: small / medium / large
   * @default 'md'
   */
  size?: Size;
  /**
   * rendered before the text
   */
  startDecorator?: React.ReactNode;
  /**
   * rendered after the text
   */
  endDecorator?: React.ReactNode;
  /**
   * optional text/children inside the badge
   */
  children?: React.ReactNode;
  iconOnly?: boolean;
}

const colorStyles: Record<Color, Record<Variant, string>> = {
  auto: {
    solid:
      'bg-[var(--theme-notification-bg)] text-[var(--theme-color-primary)]',
    subtle: 'bg-[var(--theme-color-primary)] text-[var(--color-white)]',
    outline:
      'border border-[var(--theme-notification-bg)] text-[var(--theme-notification-bg)] bg-[var(--color-white)]',
  },
  gray: {
    solid: 'bg-[var(--color-gray-50)] hfn-text-normal',
    subtle: 'bg-[var(--color-gray-800)] text-[var(--color-white)]',
    outline:
      'border border-[var(--color-gray-800)] text-[var(--color-gray-800)] bg-[var(--color-white)]',
  },
  primary: {
    solid: 'bg-[var(--color-primary-50)] text-[var(--color-primary-300)]',
    subtle: 'bg-[var(--color-primary-300)] text-[var(--color-white)]',
    outline:
      'border border-[var(--color-primary-300)] text-[var(--color-primary-300)] bg-[var(--color-white)]',
  },
  red: {
    solid: 'bg-[var(--color-error-50)] text-[var(--color-error-300)]',
    subtle: 'bg-[var(--color-error-300)] text-[var(--color-white)]',
    outline:
      'border border-[var(--color-error-300)] text-[var(--color-error-300)] bg-[var(--color-white)]',
  },
  green: {
    solid: 'bg-[var(--color-accent-50)] text-[var(--color-accent-300)]',
    subtle: 'bg-[var(--color-accent-300)] text-[var(--color-white)]',
    outline:
      'border border-[var(--color-accent-300)] text-[var(--color-accent-300)] bg-[var(--color-white)]',
  },
  yellow: {
    solid: 'bg-[var(--color-warning-50)] text-[var(--color-warning-300)]',
    subtle: 'bg-[var(--color-warning-300)] text-[var(--color-white)]',
    outline:
      'border border-[var(--color-warning-300)] text-[var(--color-warning-300)] bg-[var(--color-white)]',
  },
};

const sizeStyles: Record<Size, string> = {
  sm: 'text-xs px-2 py-0.5', // 10px font, slimmer padding
  md: 'text-sm px-2.5 py-0.5', // 12px font
  lg: 'text-base px-3 py-1', // 14px font, more padding
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (props, forwardedRef) => {
    const {
      color = 'gray',
      variant = 'solid',
      size = 'md',
      startDecorator,
      endDecorator,
      children,
      iconOnly = false,
      className,
      ...rest
    } = props;

    const variantClass = colorStyles[color][variant];
    const sizeClass = sizeStyles[size];
    const radiusClass = iconOnly ? 'rounded-full icon-only' : 'rounded-2xl';

    return (
      <span
        ref={forwardedRef}
        className={clsx(
          'inline-flex items-center select-none whitespace-nowrap',
          radiusClass,
          variantClass,
          sizeClass,
          className
        )}
        {...rest}
      >
        {/* If you want the decorator to inherit font-size & color, wrap it in a Slot */}
        {startDecorator && (
          <Slot className="mr-2 inline-flex items-center">
            {startDecorator}
          </Slot>
        )}

        {children && !iconOnly && <span className="mx-1">{children}</span>}

        {endDecorator && (
          <Slot className="ml-2 inline-flex items-center">{endDecorator}</Slot>
        )}
      </span>
    );
  }
);

Badge.displayName = 'HFNBadge';
export default Badge;
