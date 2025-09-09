import React from 'react';
import { AccordionItem, HFNAccordion } from '../../../index';

export interface FAQProps {
  items: AccordionItem[];
  className?: string;
  defaultValue?: React.ComponentProps<typeof HFNAccordion>['defaultValue'];
  emptyMessage?: string;
}

export const FAQ: React.FC<FAQProps> = ({
  items,
  className,
  defaultValue = [],
  emptyMessage = 'No FAQs available.',
}) => {
  if (!items || items.length === 0) {
    return <p className={className}>{emptyMessage}</p>;
  }

  return (
    <div className={className}>
      <HFNAccordion
        type="multiple"
        defaultValue={defaultValue as string[]}
        items={items}
        variant="list"
      />
    </div>
  );
};

FAQ.displayName = 'HFNFAQ';
