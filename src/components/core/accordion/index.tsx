// src/components/core/accordion/index.tsx
import React, { forwardRef } from 'react';
import clsx from 'clsx';
import * as RadixAccordion from '@radix-ui/react-accordion';
import type {
  AccordionSingleProps as RadixAccordionSingleProps,
  AccordionMultipleProps as RadixAccordionMultipleProps,
} from '@radix-ui/react-accordion';
import { HFNIcon } from '../icon';

export interface AccordionItem {
  id: string;
  header: React.ReactNode;
  content: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export type AccordionVariant = 'card' | 'list';

//
// 1) Single mode props (collapsible allowed, defaultValue is string)
//
export interface SingleAccordionProps
  // omit both children *and* the original `type`
  extends Omit<RadixAccordionSingleProps, 'children' | 'type'> {
  type?: 'single'; // now it’s safe to make it optional
  defaultValue?: string;
  collapsible?: boolean;
  variant?: AccordionVariant;
  /** Additional classes for the trigger button */
  triggerClassName?: string;
  items: AccordionItem[];
  borderColor?: string;
}
//
// 2) Multiple mode props (no collapsible, defaultValue is string[])
//
export interface MultipleAccordionProps
  extends Omit<RadixAccordionMultipleProps, 'children'> {
  type: 'multiple';
  defaultValue?: string[];
  variant?: AccordionVariant;
  /** Additional classes for the trigger button */
  triggerClassName?: string;
  items: AccordionItem[];
  borderColor?: string;
}

//
// 3) Our component can be called in either mode
//
export type AccordionProps = SingleAccordionProps | MultipleAccordionProps;
const defaultBorderColor = '#e5e7eb';
const ITEM_STYLES: Record<AccordionVariant, string> = {
  card: 'mt-4 overflow-hidden shadow-sm shadow-[1px_1px_2px_0_rgba(133,133,133,0.30)]',
  list: 'border-b border-[#e5e7eb]',
};

const BASE_TRIGGER =
  'group flex flex-1 hfn-p-4 cursor-pointer items-center justify-between text-left focus:outline-none disabled:cursor-not-allowed disabled:opacity-50';

const TRIGGER_VARIANTS: Record<AccordionVariant, string> = {
  card: 'font-semibold bg-[var(--Samantic-White,#FFF)]',
  list: 'font-semibold bg-transparent border-b-0 shadow-none',
};

//
// 4) Component implementation
//
const _Accordion = forwardRef<
  React.ElementRef<typeof RadixAccordion.Root>,
  AccordionProps
>((props, ref) => {
  // 1) pull off the fields that exist on both variants
  const {
    items,
    className,
    variant = 'card',
    triggerClassName = 'px-4 py-2',
    borderColor,
  } = props;

  // 2) now narrow on the discriminant
  const isMultiple = props.type === 'multiple';

  let rootProps: RadixAccordionSingleProps | RadixAccordionMultipleProps;
  if (isMultiple) {
    const { type, defaultValue, ...rest } = props;
    rootProps = { type, defaultValue, ...rest };
  } else {
    const { defaultValue, collapsible = true, ...rest } = props;
    rootProps = {
      type: 'single',
      defaultValue,
      collapsible,
      ...rest,
    };
  }
  const borderCol = borderColor ? borderColor : defaultBorderColor;
  let itemsStyles = ITEM_STYLES;
  if (borderColor) {
    itemsStyles = {
      ...itemsStyles,
      list: `border-b`,
    };
  }

  const renderItems = () =>
    items.map((item) => (
      <RadixAccordion.Item
        key={item.id}
        value={item.id}
        disabled={item.disabled}
        className={itemsStyles[variant]}
        style={{ borderBottomColor: `${borderCol}` }}
      >
        <RadixAccordion.Header className="flex">
          <RadixAccordion.Trigger
            className={clsx(
              BASE_TRIGGER,
              TRIGGER_VARIANTS[variant],
              triggerClassName
            )}
          >
            <span className="flex items-center space-x-2">
              {item.icon && <span className="text-gray-500">{item.icon}</span>}
              <span>{item.header}</span>
            </span>
            <span className="h-5 w-5 transition-transform duration-200 group-data-[state=open]:rotate-180">
              <HFNIcon name="chevron-down" />
            </span>
          </RadixAccordion.Trigger>
        </RadixAccordion.Header>
        <RadixAccordion.Content
          className={clsx(
            'px-4 py-3 font-normal',
            'overflow-hidden transition-all',
            'data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up'
          )}
        >
          {item.content}
        </RadixAccordion.Content>
      </RadixAccordion.Item>
    ));

  return (
    <RadixAccordion.Root
      ref={ref}
      className={clsx(`border-t space-y-2`, className)}
      style={{ borderTopColor: `${borderCol}` }}
      {...rootProps}
    >
      {renderItems()}
    </RadixAccordion.Root>
  );
});

//
// 5) Give it a proper displayName for React DevTools
//
_Accordion.displayName = 'HFNAccordion';

export const Accordion = _Accordion;
