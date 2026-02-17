import React from 'react';
import { AccordionItem, HFNAccordion } from '../../../index';

export interface FAQProps {
  items: AccordionItem[];
  triggerClass?: string;
  className?: string;
  defaultValue?: React.ComponentProps<typeof HFNAccordion>['defaultValue'];
  emptyMessage?: string;
  borderColor?: string;
}

export const FAQ: React.FC<FAQProps> = ({
  items,
  className,
  triggerClass = '',
  emptyMessage = 'No FAQs available.',
  borderColor,
}) => {
  if (!items || items.length === 0) {
    return <p className={className}>{emptyMessage}</p>;
  }

  return (
    <div className={className}>
      <HFNAccordion
        type="single"
        triggerClassName={triggerClass}
        items={items}
        variant="list"
        borderColor={borderColor}
      />
    </div>
  );
};

FAQ.displayName = 'HFNFAQ';
