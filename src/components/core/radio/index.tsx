// src/components/core/radio/index.tsx
import * as React from 'react';
import * as RadixRadio from '@radix-ui/react-radio-group';
import clsx from 'clsx';

export type RadioGroupProps = Omit<
  React.ComponentPropsWithoutRef<typeof RadixRadio.Root>,
  'onValueChange'
> & {
  orientation?: 'horizontal' | 'vertical';
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

const ORIENTATIONS = {
  horizontal: 'flex space-x-4',
  vertical: 'flex flex-col space-y-2',
};

export const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadixRadio.Root>,
  RadioGroupProps
>(
  (
    {
      orientation = 'horizontal',
      defaultValue,
      value,
      onValueChange,
      disabled = false,
      className,
      ...rest
    },
    ref
  ) => (
    <RadixRadio.Root
      {...rest}
      ref={ref}
      orientation={orientation}
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      className={clsx(
        ORIENTATIONS[orientation],
        disabled && 'opacity-50',
        className
      )}
    />
  )
);
RadioGroup.displayName = 'HFNRadioGroup';

export type RadioProps = Omit<
  React.ComponentPropsWithoutRef<typeof RadixRadio.Item>,
  'onCheckedChange'
> & {
  value: string;
  label?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md';
};

const SIZE_MAP = {
  sm: {
    item: 'w-[16px] h-[16px]',
    indicator: 'w-[8px] h-[8px]',
  },
  md: {
    item: 'w-[20px] h-[20px]',
    indicator: 'w-[8px] h-[8px]',
  },
};

export const Radio = React.forwardRef<
  React.ElementRef<typeof RadixRadio.Item>,
  RadioProps
>(
  (
    {
      id: providedId,
      value,
      label,
      disabled = false,
      className,
      size = 'md',
      ...rest
    },
    ref
  ) => {
    const reactId = React.useId();
    const id = providedId ?? `radio-${reactId}`;
    const { item: itemSize, indicator: indicatorSize } = SIZE_MAP[size];

    const item = (
      <RadixRadio.Item
        {...rest}
        ref={ref}
        id={id}
        value={value}
        disabled={disabled}
        className={clsx(
          // size
          itemSize,
          // base styles
          'rounded-full border flex items-center justify-center cursor-pointer',
          'transition-colors duration-150 ease-in-out',
          // state styles
          'border-gray-300 bg-white',
          'data-[state=checked]:border-[var(--theme-color-primary)]',
          'data-[state=checked]:bg-[var(--theme-notification-bg)]',
          'hover:bg-[var(--theme-notification-bg)]',
          // disabled
          disabled && 'opacity-50 cursor-not-allowed',
          // user override
          className
        )}
      >
        <RadixRadio.Indicator
          className={clsx(
            indicatorSize,
            'bg-[var(--theme-color-primary)] rounded-full'
          )}
        />
      </RadixRadio.Item>
    );

    if (!label) {
      return item;
    }

    return (
      <label
        htmlFor={id}
        className={clsx(
          'flex items-center space-x-2 cursor-pointer',
          disabled && 'cursor-not-allowed'
        )}
      >
        {item}
        <span>{label}</span>
      </label>
    );
  }
);
Radio.displayName = 'HFNRadio';
