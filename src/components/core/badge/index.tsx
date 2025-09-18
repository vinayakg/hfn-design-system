import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import clsx from 'clsx';

type Color =
  | 'gray'
  | 'blue'
  | 'red'
  | 'green'
  | 'yellow'
  | 'purple'
  | 'indigo'
  | 'pink';

type Variant = 'solid' | 'subtle' | 'outline';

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
}

const colorStyles: Record<Color, Record<Variant, string>> = {
  gray: {
    solid: 'bg-gray-600 text-white',
    subtle: 'bg-gray-100 text-gray-800',
    outline: 'border border-gray-600 text-gray-600 bg-transparent',
  },
  blue: {
    solid: 'bg-blue-600 text-white',
    subtle: 'bg-blue-100 text-blue-800',
    outline: 'border border-blue-600 text-blue-600 bg-transparent',
  },
  red: {
    solid: 'bg-red-600 text-white',
    subtle: 'bg-red-100 text-red-800',
    outline: 'border border-red-600 text-red-600 bg-transparent',
  },
  green: {
    solid: 'bg-green-600 text-white',
    subtle: 'bg-green-100 text-green-800',
    outline: 'border border-green-600 text-green-600 bg-transparent',
  },
  yellow: {
    solid: 'bg-yellow-500 text-white',
    subtle: 'bg-yellow-100 text-yellow-800',
    outline: 'border border-yellow-500 text-yellow-500 bg-transparent',
  },
  purple: {
    solid: 'bg-purple-600 text-white',
    subtle: 'bg-purple-100 text-purple-800',
    outline: 'border border-purple-600 text-purple-600 bg-transparent',
  },
  indigo: {
    solid: 'bg-indigo-600 text-white',
    subtle: 'bg-indigo-100 text-indigo-800',
    outline: 'border border-indigo-600 text-indigo-600 bg-transparent',
  },
  pink: {
    solid: 'bg-pink-600 text-white',
    subtle: 'bg-pink-100 text-pink-800',
    outline: 'border border-pink-600 text-pink-600 bg-transparent',
  },
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (props, forwardedRef) => {
    const {
      color = 'gray',
      variant = 'solid',
      startDecorator,
      endDecorator,
      children,
      className,
      ...rest
    } = props;

    const variantClass = colorStyles[color][variant];

    return (
      <span
        ref={forwardedRef}
        className={clsx(
          'inline-flex items-center rounded-full text-xs font-medium',
          'select-none whitespace-nowrap px-2 py-0.5',
          variantClass,
          className
        )}
        {...rest}
      >
        {/* if you want the decorator to inherit the font-size & color, wrap it in a Slot */}
        {startDecorator && (
          <Slot className="mr-1 inline-flex items-center">
            {startDecorator}
          </Slot>
        )}

        {children && <span>{children}</span>}

        {endDecorator && (
          <Slot className="ml-1 inline-flex items-center">{endDecorator}</Slot>
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;
