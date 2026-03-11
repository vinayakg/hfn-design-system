import * as React from 'react';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from 'lucide-react';
import { DayButton, DayPicker, getDefaultClassNames } from 'react-day-picker';

import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = 'label',
  buttonVariant = 'ghost',
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>['variant'];
  headerBgColor?: string;
}) {
  const defaultClassNames = getDefaultClassNames();
  const isRange = props.mode === 'range';

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        'bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent',
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      mode={props.mode}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString('default', { month: 'short' }),

        formatWeekdayName: (date) =>
          date
            .toLocaleDateString('en-US', { weekday: 'short' })
            .charAt(0)
            .toUpperCase(),

        ...formatters,
      }}
      classNames={{
        root: cn('w-fit', defaultClassNames.root),
        months: cn(
          'relative flex flex-col gap-2',
          // Range mode: show two months side by side
          isRange && 'sm:flex-row',
          defaultClassNames.months
        ),
        month: cn('flex w-full flex-col gap-4', defaultClassNames.month),
        nav: cn(
          isRange
            ? 'absolute inset-x-0 top-2 flex items-center justify-between px-3 pointer-events-none'
            : 'absolute right-3 top-2 flex items-center gap-6',
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          'h-[--cell-size] w-[--cell-size] select-none p-0 aria-disabled:opacity-50',
          isRange && 'pointer-events-auto',
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          'h-[--cell-size] w-[--cell-size] select-none p-0 aria-disabled:opacity-50',
          isRange && 'pointer-events-auto',
          defaultClassNames.button_next
        ),
        month_caption: cn(
          'flex items-center w-full',
          isRange ? 'justify-center' : 'justify-between',
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          'flex items-center gap-2',
          !isRange && 'mr-auto cursor-pointer',
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          'relative rounded-md !border-transparent',
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          'bg-popover absolute inset-0 opacity-0 cursor-pointer',
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          'select-none font-medium',
          captionLayout === 'label'
            ? 'text-sm'
            : '[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5',
          defaultClassNames.caption_label
        ),
        table: 'w-full border-collapse',
        weekdays: cn('flex', defaultClassNames.weekdays),
        weekday: cn(
          'text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] text-gray-200 font-normal mb-2',
          defaultClassNames.weekday
        ),
        week: cn(
          'mt-2 flex w-full last:mb-8',
          // Range mode: no gap between cells so the highlight spans cleanly
          isRange ? '' : '',
          defaultClassNames.week
        ),
        week_number_header: cn(
          'w-[--cell-size] select-none',
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          'text-muted-foreground select-none text-[0.8rem]',
          defaultClassNames.week_number
        ),
        day: cn(
          'group/day relative aspect-square h-full w-full select-none p-0 text-center',
          // Range mode: remove the connected bar rounding overrides — each cell is independently rounded
          isRange
            ? ''
            : '[&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md',
          defaultClassNames.day
        ),
        // Range mode: no background band — rely solely on DayButton circle styling
        range_start: cn(
          isRange ? '' : 'bg-accent rounded-l-md',
          defaultClassNames.range_start
        ),
        range_middle: cn(
          isRange ? '' : 'rounded-none',
          defaultClassNames.range_middle
        ),
        range_end: cn(
          isRange ? '' : 'bg-accent rounded-r-md',
          defaultClassNames.range_end
        ),
        today: cn(
          'bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none',
          defaultClassNames.today
        ),
        outside: cn(
          'text-muted-foreground aria-selected:text-muted-foreground text-gray-200',
          defaultClassNames.outside
        ),
        disabled: cn(
          'text-muted-foreground opacity-50',
          defaultClassNames.disabled
        ),
        hidden: cn('invisible', defaultClassNames.hidden),
        caption: 'flex items-center justify-between w-full',
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          );
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === 'left') {
            return (
              <ChevronLeftIcon className={cn('size-4', className)} {...props} />
            );
          }

          if (orientation === 'right') {
            return (
              <ChevronRightIcon
                className={cn('size-4', className)}
                {...props}
              />
            );
          }

          return (
            <ChevronDownIcon className={cn('size-4', className)} {...props} />
          );
        },
        DayButton: (dayButtonProps) => (
          <CalendarDayButton {...dayButtonProps} isRange={isRange} />
        ),
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-[--cell-size] items-center justify-center text-center">
                {children}
              </div>
            </td>
          );
        },
        ...components,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  isRange,
  ...props
}: React.ComponentProps<typeof DayButton> & { isRange?: boolean }) {
  const defaultClassNames = getDefaultClassNames();

  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  // In range mode every selected date (start, middle, end) gets the same
  // solid filled circle — matching the mockup where all selected dates look identical.
  const rangeSelected =
    modifiers.range_start || modifiers.range_end || modifiers.range_middle;

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        !isRange &&
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      // Custom attribute so we can target "any selected day in range mode"
      data-range-selected={isRange && rangeSelected}
      className={cn(
        // ── Shared base ──────────────────────────────────────────────────────
        'group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-[--cell-size] flex-col gap-1 font-normal leading-none group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70',

        // ── Non-range mode (original behaviour) ──────────────────────────────
        !isRange && [
          'data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground',
          'data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-middle=true]:rounded-none',
          'data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:rounded-md',
          'data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:rounded-md',
        ],

        // ── Range mode: every selected date = solid filled circle ─────────────
        // All three variants (start / middle / end) get identical pill styling
        isRange && [
          // Filled circle for ALL selected range dates
          'data-[range-selected=true]:bg-[#1a2b6b] data-[range-selected=true]:text-white data-[range-selected=true]:rounded-full',
          // Ensure middle dates are also fully rounded (override any inherited reset)
          'data-[range-middle=true]:rounded-full data-[range-middle=true]:bg-[#1a2b6b] data-[range-middle=true]:text-white',
          'data-[range-start=true]:rounded-full data-[range-start=true]:bg-[#1a2b6b] data-[range-start=true]:text-white',
          'data-[range-end=true]:rounded-full data-[range-end=true]:bg-[#1a2b6b] data-[range-end=true]:text-white',
        ],

        defaultClassNames.day,
        className
      )}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton };
