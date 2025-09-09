import React, { forwardRef, ReactNode } from 'react';
import { HFNIcon } from '../icon';

export type SeparatorType = 'arrow' | 'slash' | 'dash';

export interface BreadcrumbItem {
  title: ReactNode;
  href?: string;
  active?: boolean;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separatorType?: SeparatorType;
  className?: string;
}

const defaultSep = <HFNIcon name="chevron-right" size={18} />;

function getSep(type: SeparatorType) {
  switch (type) {
    case 'slash':
      return '/';
    case 'dash':
      return '-';
    default:
      return defaultSep;
  }
}

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  ({ items, separatorType = 'arrow', className, ...rest }, ref) => {
    const sep = getSep(separatorType);

    return (
      <nav ref={ref} aria-label="Breadcrumb" className={className} {...rest}>
        <ol className="flex items-center text-sm">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            const isCurrent = item.active ?? isLast;
            const key = item.href ?? `${item.title}-${idx}`;

            return (
              <li key={key} className="flex items-center">
                {idx > 0 && <span className="px-1">{sep}</span>}
                {item.href && !isCurrent ? (
                  <a
                    href={item.href}
                    className="focus:outline-none rounded px-1"
                  >
                    {item.title}
                  </a>
                ) : (
                  <span aria-current={isCurrent ? 'page' : undefined}>
                    {item.title}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumb.displayName = 'HFNBreadcrumb';
