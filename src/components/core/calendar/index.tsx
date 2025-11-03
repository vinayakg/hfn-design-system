// src/components/core/calendar/index.tsx
import * as React from 'react';
import { format } from 'date-fns';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarDays } from 'lucide-react';
import type { DateRange } from 'react-day-picker';
import './style.scss';

type SingleValue = string;
type RangeValue = [string, string];

interface Props {
  /** Single‐date ISO string or range of two ISO strings */
  value?: SingleValue | RangeValue;
  /** Uncontrolled default value – Date or [Date, Date] */
  defaultValue?: Date | [Date, Date];
  onChange?: (iso: SingleValue | RangeValue) => void;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  formatStr?: string;
  /** Choose between single date or date‐range */
  mode?: 'single' | 'range';
}

const InputCalendar = React.forwardRef<HTMLButtonElement, Props>(
  (
    {
      value,
      defaultValue,
      onChange,
      placeholder = 'Select date',
      disabled,
      minDate,
      maxDate,
      formatStr = 'MM/dd/yyyy',
      mode = 'single',
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [isOpen, setIsOpen] = React.useState(false);

    const initialValue = React.useMemo<Date | DateRange | undefined>(() => {
      if (!defaultValue) return undefined;
      if (Array.isArray(defaultValue)) {
        const [from, to] = defaultValue;
        return { from, to }; // Convert tuple → DateRange
      }
      return defaultValue; // single date
    }, [defaultValue]);

    // internal state for uncontrolled use
    const [internal, setInternal] = React.useState<
      Date | DateRange | undefined
    >(initialValue);

    // parse controlled value into Date(s)
    const parsedControlled = React.useMemo<Date | DateRange | undefined>(() => {
      if (!isControlled) return undefined;
      if (mode === 'single') {
        const d = new Date(value as string);
        return isNaN(d.getTime()) ? undefined : d;
      } else {
        const [start, end] = value as RangeValue;
        const s = start ? new Date(start) : undefined;
        const e = end ? new Date(end) : undefined;
        return s && e ? { from: s, to: e } : undefined;
      }
    }, [isControlled, value, mode]);

    // selected value for Calendar
    const selected = isControlled ? parsedControlled : internal;

    // disable min/max dates
    const isDateDisabled = (date: Date): boolean => {
      const day = new Date(date);
      day.setHours(0, 0, 0, 0);

      if (minDate) {
        const mn = new Date(minDate);
        mn.setHours(0, 0, 0, 0);
        if (day < mn) return true;
      }
      if (maxDate) {
        const mx = new Date(maxDate);
        mx.setHours(0, 0, 0, 0);
        if (day > mx) return true;
      }
      return false;
    };

    // handle date change
    const handleSelect = (date: Date | DateRange | undefined) => {
      if (!date) return;
      if (mode === 'single') {
        const d = date as Date;
        if (!isControlled) setInternal(d);
        onChange?.(d.toISOString());
      } else {
        const range = date as DateRange;
        if (!range.from || !range.to) return;
        if (!isControlled) setInternal(range);
        onChange?.([range.from.toISOString(), range.to.toISOString()]);
      }
      setIsOpen(false);
    };

    // formatted display value
    const displayValue =
      selected && mode === 'single'
        ? format(selected as Date, formatStr)
        : selected && mode === 'range'
          ? (() => {
              const range = selected as DateRange;
              if (!range.from || !range.to) return placeholder;
              return `${format(range.from, formatStr)} – ${format(
                range.to,
                formatStr
              )}`;
            })()
          : placeholder;

    return (
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          ref={ref}
          asChild
          disabled={disabled}
          className="w-full cursor-pointer"
        >
          <div className="relative flex items-center justify-between p-2 border rounded bg-white">
            <span>{displayValue}</span>
            <CalendarDays className="w-4 h-4 opacity-70" />
          </div>
        </PopoverTrigger>
        <PopoverContent side="bottom" className="bg-white p-0 calendar-wrapper">
          {mode === 'single' ? (
            <Calendar
              mode="single"
              selected={selected as Date | undefined}
              defaultMonth={(selected as Date) ?? new Date()}
              onSelect={(d) => handleSelect(d as Date)}
              disabled={isDateDisabled}
              captionLayout="dropdown"
            />
          ) : (
            <Calendar
              mode="range"
              selected={selected as DateRange | undefined}
              defaultMonth={(selected as DateRange)?.from ?? new Date()}
              onSelect={(range) => handleSelect(range as DateRange)}
              disabled={isDateDisabled}
              numberOfMonths={2}
              captionLayout="dropdown"
            />
          )}
        </PopoverContent>
      </Popover>
    );
  }
);

InputCalendar.displayName = 'InputCalendar';
export { InputCalendar };
