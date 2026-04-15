// src/components/core/tabs/index.tsx
import React, { forwardRef } from 'react';
import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';
import { HFNIcon, IconName } from '../icon';
import { HFNButton } from '../button';

type RootProps = React.ComponentProps<typeof RadixTabs.Root>;
type ListProps = React.ComponentProps<typeof RadixTabs.List>;
type TriggerProps = React.ComponentProps<typeof RadixTabs.Trigger>;
type ContentProps = React.ComponentProps<typeof RadixTabs.Content>;

export interface HFNTabItem {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  title?: string;
  icon?: IconName;
  iconWidth?: number;
  triggerProps?: TriggerProps;
  contentProps?: ContentProps;
  disabled?: boolean;
}

export interface TabColors {
  border?: string;
  activeBorder?: string;
  activeText?: string;
  hoverBg?: string;
  activeBg?: string;
  thumb?: string;
}

export type TabVariant = 'line' | 'enclosed' | 'solid-rounded';
export type TabSize = 'sm' | 'md' | 'lg';

export interface HFNTabProps extends Omit<RootProps, 'children'> {
  /** Optional header/title for the entire Tabs component */
  header?: React.ReactNode;
  items: HFNTabItem[];
  listProps?: ListProps;
  variant?: TabVariant;
  size?: TabSize;
  colors?: TabColors;
  triggerMinWidth?: string | number;
  listAlignment?: 'left' | 'center' | 'right';
  /** Callback for View All button click; if provided, button is shown */
  onViewAll?: () => void;
}

const DEFAULT_COLORS: Required<TabColors> = {
  border: 'var(--tab-border, #94979a)',
  activeBorder: 'var(--tab-active-border, #003399)',
  activeText: 'var(--theme-color-secondary-text, #fff)',
  hoverBg: 'var(--tab-hover-bg, #F3F4F6)',
  activeBg: 'var(--theme-color-primary, #003399)',
  thumb: '#D1D5DB',
};

export const Tabs = forwardRef<
  React.ElementRef<typeof RadixTabs.Root>,
  HFNTabProps
>(function Tabs(
  {
    items,
    listProps,
    variant = 'line',
    colors,
    size = 'md',
    triggerMinWidth,
    listAlignment = 'left',
    header,
    onViewAll,
    className: rootClass,
    ...rootProps
  },
  ref
) {
  const c = { ...DEFAULT_COLORS, ...colors };

  const rootStyle: React.CSSProperties = {
    '--tab-borderDefault': c.border,
    '--tab-activeBorder': c.activeBorder,
    '--tab-activeText': c.activeText,
    '--tab-hoverBg': c.hoverBg,
    '--tab-activeBg': c.activeBg,
    '--tab-thumb': c.thumb,
  } as React.CSSProperties;

  const orientation = rootProps.orientation ?? 'horizontal';
  const hasHeader = header != null;
  const isVertical = orientation === 'vertical';

  const rootCN = clsx(isVertical ? 'flex h-full' : 'w-full', rootClass);

  const listCN = clsx(
    listProps?.className,
    isVertical ? 'flex flex-col' : 'flex flex-nowrap overflow-x-auto', // removed flex-wrap
    'items-center',
    'scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[var(--tab-thumb)]',
    'border-[var(--tab-borderDefault)]'
  );

  const sizeClasses: Record<TabSize, string> = {
    sm: 'px-4 py-1 text-[12px] leading-[18px]',
    md: 'px-4 py-2 text-[14px] leading-[22px]',
    lg: 'px-4 py-3 text-[16px] leading-[24px]',
  };

  const triggerBase = clsx(
    sizeClasses[size],
    'not-italic font-medium justify-center inline-flex items-center space-x-2 cursor-pointer text-center',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none'
  );

  const triggerVariants: Record<TabVariant, string> = {
    line: clsx(
      isVertical
        ? 'min-w min-w-[120px] border-r-1 border-[var(--tab-borderDefault)] data-[state=active]:border-[var(--tab-activeBg)] data-[state=active]:border-r-2'
        : 'border-b-1 border-[var(--tab-borderDefault)] data-[state=active]:border-[var(--tab-activeBg)] data-[state=active]:border-b-2',
      'data-[state=active]:text-[var(--tab-activeBg)]'
    ),

    enclosed: clsx(
      isVertical
        ? 'min-w min-w-[120px] border-r border-[var(--tab-borderDefault)] hover:bg-[var(--tab-hoverBg)]'
        : 'border-b border-[var(--tab-borderDefault)] hover:bg-[var(--tab-hoverBg)]',
      'data-[state=active]:bg-[var(--tab-activeBg)] data-[state=active]:text-[var(--tab-activeText)]',
      isVertical
        ? 'min-w min-w-[120px] rounded-l-[8px] data-[state=active]:border data-[state=active]:border-r-0 data-[state=active]:border-[var(--tab-activeBorder)]'
        : 'rounded-t-[8px] data-[state=active]:border data-[state=active]:border-b-0 data-[state=active]:border-[var(--tab-activeBorder)]'
    ),

    'solid-rounded': clsx(
      isVertical
        ? 'min-w min-w-[120px] hover:bg-[var(--tab-hoverBg)]'
        : 'hover:bg-[var(--tab-hoverBg)]',
      'data-[state=active]:bg-[var(--tab-activeBg)] data-[state=active]:text-[var(--tab-activeText)] rounded-[8px]',
      isVertical ? 'min-w min-w-[120px] mb-2' : 'mr-2'
    ),
  };

  const contentCN = clsx('hfn-py-4', isVertical && 'flex-1');

  return (
    <RadixTabs.Root
      ref={ref}
      {...rootProps}
      className={rootCN}
      style={rootStyle}
    >
      <div
        className={clsx(
          'flex flex-col sm:flex-row sm:items-center',
          hasHeader
            ? 'justify-between'
            : listAlignment === 'left'
              ? 'justify-start'
              : listAlignment === 'right'
                ? 'justify-end'
                : 'justify-center'
        )}
      >
        {hasHeader && <div className="mb-2 sm:mb-0 sm:mr-4">{header}</div>}
        <RadixTabs.List {...listProps} className={listCN}>
          {items.map((item) => {
            // allow either item.disabled or triggerProps.disabled to win
            const isDisabled = item.triggerProps?.disabled ?? item.disabled;
            const triggerStyle = {
              ...item.triggerProps?.style,
              ...(triggerMinWidth != null ? { minWidth: triggerMinWidth } : {}),
            };
            return (
              <RadixTabs.Trigger
                key={item.id}
                value={item.id}
                title={item.title}
                disabled={isDisabled}
                {...item.triggerProps}
                style={triggerStyle}
                className={clsx(
                  triggerBase,
                  triggerVariants[variant],
                  // user-defined className from triggerProps
                  item.triggerProps?.className
                )}
              >
                {item.icon && (
                  <span className="inline-flex items-center justify-center">
                    <HFNIcon
                      name={item.icon}
                      size={item?.iconWidth || 18}
                      color="currentColor"
                    />
                  </span>
                )}
                <span>{item.label}</span>
              </RadixTabs.Trigger>
            );
          })}
        </RadixTabs.List>
      </div>
      {onViewAll && (
        <div className="text-right hfn-mb-4">
          <HFNButton
            variant="text"
            color="primary"
            label="View All"
            className="font-bold"
            onClick={onViewAll}
          />
        </div>
      )}
      {items.map((item) => (
        <RadixTabs.Content
          key={item.id}
          value={item.id}
          {...item.contentProps}
          className={clsx(
            item?.content ? contentCN : '',
            item.contentProps?.className
          )}
        >
          {item.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
});

Tabs.displayName = 'HFNTab';
