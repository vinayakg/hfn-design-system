// src/components/core/radio/index.tsx
'use client';

import * as React from 'react';
import * as RadixRadio from '@radix-ui/react-radio-group';
import clsx from 'clsx';

//
// TYPES
//
export type RadioOption = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
  size?: 'sm' | 'md';
};

export type RadioGroupProps = Omit<
  React.ComponentPropsWithoutRef<typeof RadixRadio.Root>,
  'onValueChange'
> & {
  orientation?: 'horizontal' | 'vertical';
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  readonly?: boolean;
  className?: string;
  options?: RadioOption[];
};

const ORIENTATIONS = {
  horizontal: 'flex space-x-4',
  vertical: 'flex flex-col space-y-2',
};

//
// RADIO GROUP
//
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
      readonly = false,
      className,
      options,
      ...rest
    },
    ref
  ) => {
    const isControlled = value !== undefined;

    // ✅ Prevent changes when readonly is true
    const handleChange = (val: string) => {
      if (readonly) return;
      onValueChange?.(val);
    };

    return (
      <RadixRadio.Root
        {...rest}
        ref={ref}
        orientation={orientation}
        disabled={disabled}
        className={clsx(
          ORIENTATIONS[orientation],
          disabled && 'opacity-70',
          className
        )}
        {...(isControlled
          ? { value, onValueChange: handleChange }
          : { defaultValue })}
      >
        {options?.map((opt) => (
          <Radio
            key={opt.value}
            value={opt.value}
            label={opt.label}
            disabled={opt.disabled ?? disabled}
            readonly={readonly}
            size={opt.size ?? 'md'}
          />
        ))}
      </RadixRadio.Root>
    );
  }
);

RadioGroup.displayName = 'HFNRadioGroup';

//
// RADIO ITEM
//
export type RadioProps = Omit<
  React.ComponentPropsWithoutRef<typeof RadixRadio.Item>,
  'onCheckedChange'
> & {
  value: string;
  label?: React.ReactNode;
  disabled?: boolean;
  readonly?: boolean;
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
      readonly = false,
      className,
      size = 'md',
      ...rest
    },
    ref
  ) => {
    const reactId = React.useId();
    const id = providedId ?? `radio-${reactId}`;
    const { item: itemSize, indicator: indicatorSize } = SIZE_MAP[size];

    const READONLY_CLASSES =
      readonly && !disabled
        ? 'pointer-events-none cursor-default opacity-70'
        : '';

    // Prevent change via click/keyboard when readonly
    const blockInteraction = (e: React.SyntheticEvent) => {
      if (readonly) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const item = (
      <RadixRadio.Item
        {...rest}
        ref={ref}
        id={id}
        value={value}
        disabled={disabled}
        data-readonly={readonly ? 'true' : undefined}
        onKeyDown={blockInteraction}
        onClick={blockInteraction}
        className={clsx(
          // size
          itemSize,
          // base styles
          'rounded-full border flex items-center justify-center',
          'transition-colors duration-150 ease-in-out',
          'border-gray-300 bg-white',
          'data-[state=checked]:border-[var(--theme-color-primary)]',
          'data-[state=checked]:bg-[var(--theme-notification-bg)]',
          'hover:bg-[var(--theme-notification-bg)]',
          // disabled or readonly
          disabled && 'opacity-50 cursor-not-allowed',
          READONLY_CLASSES,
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

    if (!label) return item;

    return (
      <label
        htmlFor={id}
        className={clsx(
          'flex items-center space-x-2 select-none',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer',
          readonly && 'pointer-events-none opacity-70'
        )}
      >
        {item}
        <span>{label}</span>
      </label>
    );
  }
);

Radio.displayName = 'HFNRadio';
