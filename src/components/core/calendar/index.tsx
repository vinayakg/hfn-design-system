// src/components/core/calendar/index.tsx
import * as React from 'react';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarDays } from 'lucide-react';
import type { DateRange } from 'react-day-picker';
import './style.scss';
import { formatDate } from '@/lib/date';
import { useEffect } from 'react';
import { HFNIcon } from '../icon';

type SingleValue = string;
type RangeValue = [string, string];

export interface InputCalendarProps {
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
  error?: boolean;
  /** Choose between single date or date‐range */
  mode?: 'single' | 'range';
  readonly?: boolean;
  headerVariant?: string;
  headerBgColor?: string;
}

const colorStyles = {
  auto: 'bg-[var(--theme-color-primary)]',
  gray: 'bg-[var(--color-gray-800)]',
  primary: 'bg-[var(--color-primary-500)]',
  red: 'bg-[var(--color-error-500)]',
  green: 'bg-[var(--color-accent-500)]',
  yellow: 'bg-[var(--color-warning-500)]',
};

const Header = ({
  date,
  variant = 'top',
  colorBg = 'auto',
}: {
  date?: Date;
  variant?: string;
  colorBg?: string;
}) => {
  if (variant === 'left') {
    return (
      <div
        className={`${colorBg} flex flex-col justify-start justify-between text-white px-4 py-5 min-w-[170px] rounded-l-lg`}
      >
        <div className="text-xs text-gray-50">SELECT DATE</div>
        <div className="hfn-mt-16">
          <div className="text-lg font-medium">
            {date ? formatDate(date, 'dd/MM') : formatDate(new Date(), 'dd/MM')}
          </div>

          <div className="text-3xl font-medium mt-1">
            {date ? formatDate(date, 'dd') : formatDate(new Date(), 'dd')}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${colorBg} flex flex-col px-4 py-3 border-b text-white rounded-t-lg`}
    >
      <div className="text-xs text-gray-50 hfn-mt-2">SELECT DATE</div>
      <div className="text-lg font-medium hfn-mt-4">
        {date ? (
          <>
            {formatDate(date, 'dd/MM')} {formatDate(date, 'dd')}
          </>
        ) : (
          <>
            {formatDate(new Date(), 'dd/MM')} {formatDate(new Date(), 'dd')}
          </>
        )}
      </div>
    </div>
  );
};

const InputCalendar = React.forwardRef<HTMLButtonElement, InputCalendarProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      placeholder = 'Select date',
      disabled,
      error = false,
      readonly = false,
      minDate,
      maxDate,
      formatStr = 'MM/dd/yyyy',
      mode = 'single',
      headerVariant = 'top',
      headerBgColor = 'auto',
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const [isOpen, setIsOpen] = React.useState(false);
    const colorBg = colorStyles[headerBgColor] || colorStyles.auto;
    const [isMobile, setIsMobile] = React.useState(false);
    const effectiveHeaderVariant = isMobile ? 'top' : headerVariant;
    useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth < 768);
      };

      checkMobile();
      window.addEventListener('resize', checkMobile);

      return () => window.removeEventListener('resize', checkMobile);
    }, []);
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
        ? formatDate(selected as Date, formatStr)
        : selected && mode === 'range'
          ? (() => {
              const range = selected as DateRange;
              if (!range.from || !range.to) return placeholder;
              return `${formatDate(range.from, formatStr)} – ${formatDate(
                range.to,
                formatStr
              )}`;
            })()
          : placeholder;

    const headerDate =
      mode === 'single'
        ? (selected as Date | undefined)
        : (selected as DateRange | undefined)?.from;

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!isControlled) {
        setInternal(undefined);
      }
      onChange?.(['', '']);
      setIsOpen(false);
    };

    return (
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          ref={ref}
          disabled={disabled || readonly}
          className="w-full"
        >
          <div
            className={[
              'relative flex items-center text-[#333] text-sm justify-between p-2 rounded bg-white w-full',
              error
                ? 'border border-red-500'
                : 'border border-[var(--color-border)]',
              disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
            ].join(' ')}
          >
            <span>{displayValue}</span>
            <div className="flex gap-2">
              <span onClick={handleClear}>
                {mode !== 'single' && (
                  <HFNIcon color="#000000" name="x" size={14} />
                )}
              </span>
              <CalendarDays className="w-4 h-4 opacity-70" />
            </div>
          </div>
        </PopoverTrigger>
        <PopoverContent
          side="bottom"
          className={[
            'bg-white p-0 calendar-wrapper border-0',
            effectiveHeaderVariant === 'left' ? 'flex' : 'block',
          ].join(' ')}
        >
          {mode === 'single' && (
            <Header
              date={headerDate}
              variant={effectiveHeaderVariant}
              colorBg={colorBg}
            />
          )}
          <div className="p-2">
            {mode === 'single' ? (
              <Calendar
                mode="single"
                selected={selected as Date | undefined}
                defaultMonth={(selected as Date) ?? new Date()}
                onSelect={(d) => handleSelect(d as Date)}
                disabled={isDateDisabled}
                captionLayout="dropdown"
                headerBgColor={colorBg}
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
                headerBgColor=""
              />
            )}
          </div>
        </PopoverContent>
      </Popover>
    );
  }
);

InputCalendar.displayName = 'InputCalendar';
export { InputCalendar };
