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
import './style.scss';

interface Props {
  value?: string; // controlled value (ISO string)
  defaultValue?: Date; // uncontrolled initial
  onChange?: (iso: string) => void;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  formatStr?: string; // new: date‐fns format string
}

const InputCalendar = React.forwardRef<HTMLButtonElement, Props>(
  (
    {
      value,
      defaultValue,
      onChange,
      placeholder = 'Select a date',
      disabled,
      minDate,
      maxDate,
      formatStr = 'MM/dd/yyyy', // default format
    },
    ref
  ) => {
    // Are we controlled by props.value or self‐managed?
    const isControlled = value !== undefined;

    // local state used only if uncontrolled
    const [internalDate, setInternalDate] = React.useState<Date | undefined>(
      defaultValue
    );

    // Popover open state is still always internal
    const [isOpen, setIsOpen] = React.useState(false);

    // Decide what date to show as "selected"
    const selectedDate = React.useMemo<Date | undefined>(() => {
      if (isControlled) {
        const d = new Date(value!);
        return isNaN(d.getTime()) ? undefined : d;
      }
      return internalDate;
    }, [isControlled, value, internalDate]);

    // Common handler for any calendar pick
    const handleSelect = (date: Date | undefined) => {
      if (!date) return;
      if (!isControlled) {
        setInternalDate(date);
      }
      onChange?.(date.toISOString());
      setIsOpen(false);
    };

    // disables dates outside [minDate, maxDate]
    const isDateDisabled = (d: Date) => {
      const day = new Date(d);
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

    // formatting helper
    const displayValue = selectedDate
      ? format(selectedDate, formatStr)
      : placeholder;

    return (
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          ref={ref}
          className="w-full cursor-pointer"
          disabled={disabled}
        >
          <div className="relative flex items-center justify-between p-2 border rounded">
            <span>{displayValue}</span>
            <CalendarDays />
          </div>
        </PopoverTrigger>
        <PopoverContent side="bottom">
          <Calendar
            mode="single"
            selected={selectedDate}
            defaultMonth={selectedDate || new Date()}
            onSelect={handleSelect}
            disabled={isDateDisabled}
          />
        </PopoverContent>
      </Popover>
    );
  }
);

InputCalendar.displayName = 'InputCalendar';
export { InputCalendar };
