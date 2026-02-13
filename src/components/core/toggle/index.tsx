// src/components/core/toggle/index.tsx
import * as React from 'react';
import * as Switch from '@radix-ui/react-switch';
import clsx from 'clsx';

export type ToggleProps = Omit<
  React.ComponentPropsWithoutRef<typeof Switch.Root>,
  'onCheckedChange'
> & {
  /**
   * If provided, will render a <label> around the toggle and text.
   */
  label?: React.ReactNode;
  /**
   * Where to place the label relative to the switch.
   */
  labelPosition?: 'left' | 'right';
  /**
   * Extra props to spread on the <label> element.
   */
  labelProps?: React.LabelHTMLAttributes<HTMLLabelElement>;
  size?: 'md' | 'lg';
  variant?: 'default' | 'auto';
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  readonly?: boolean;
};

const TRACK_SIZES = {
  md: 'w-9 h-5',
  lg: 'w-11 h-6',
};

const THUMB_SIZES = {
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
};

const VARIANT_TRACK = {
  default: 'bg-gray-300 data-[state=checked]:bg-[var(--color-primary-300)]',
  auto: 'bg-gray-300 data-[state=checked]:bg-[var(--theme-color-primary)]',
};

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      label,
      labelPosition = 'right',
      labelProps,
      size = 'md',
      variant = 'default',
      className,
      onCheckedChange,
      disabled = false,
      readonly = false,
      ...rest
    },
    ref
  ) => {
    // wrap the user's callback so that if readonly is true we never call it
    const handleCheckedChange = React.useCallback(
      (next: boolean) => {
        if (readonly) return;
        onCheckedChange?.(next);
      },
      [readonly, onCheckedChange]
    );

    // prevent the space/enter key from toggling if readonly
    const handleKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (
      e
    ) => {
      if (readonly && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        e.stopPropagation();
      }
      labelProps?.onKeyDown?.(
        e as unknown as React.KeyboardEvent<HTMLLabelElement>
      );
    };

    const switchControl = (
      <Switch.Root
        {...rest}
        ref={ref}
        disabled={disabled} // only truly disable if disabled===true
        onCheckedChange={handleCheckedChange}
        onKeyDown={handleKeyDown}
        aria-readonly={readonly} // for a11y
        className={clsx(
          'relative shrink-0 rounded-full transition-colors duration-200 ease-in-out',
          // we still want a pointer cursor even when readonly
          readonly ? 'cursor-default' : 'cursor-pointer',
          disabled || readonly ? 'opacity-50' : '',
          TRACK_SIZES[size],
          VARIANT_TRACK[variant],
          className
        )}
      >
        <Switch.Thumb
          className={clsx(
            'block bg-white rounded-full shadow transform duration-200 ease-in-out',
            THUMB_SIZES[size],
            size === 'md'
              ? 'data-[state=checked]:translate-x-[18px] data-[state=unchecked]:translate-x-[2px]'
              : 'data-[state=checked]:translate-x-[22px] data-[state=unchecked]:translate-x-[2px]'
          )}
        />
      </Switch.Root>
    );

    if (!label) {
      return switchControl;
    }

    return (
      <label
        {...labelProps}
        className={clsx(
          'inline-flex items-center select-none text-sm',
          // if you want the label itself not to be clickable, remove pointer
          readonly ? 'cursor-default' : 'cursor-pointer',
          labelProps?.className
        )}
      >
        {labelPosition === 'left' && <span className="mr-2">{label}</span>}
        {switchControl}
        {labelPosition === 'right' && <span className="ml-2">{label}</span>}
      </label>
    );
  }
);

Toggle.displayName = 'HFNToggle';
