import React, { ComponentType, forwardRef, ReactNode } from 'react';
import { HFNIcon, IconName } from '../icon';
import { LinkComponentProps } from '../header';
import { SmartLink } from '@/components/shared/SmartLink';

export type SeparatorType = 'arrow' | 'slash' | 'dash';

export interface BreadcrumbItem {
  title: ReactNode;
  href?: string;
  active?: boolean;
  icon?: IconName;
  iconSize?: number;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separatorType?: SeparatorType;
  className?: string;
  LinkComponent?: ComponentType<LinkComponentProps>;
}

const defaultSep = (
  <HFNIcon name="chevron-right" size={18} color="currentColor" />
);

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
  (
    { items, separatorType = 'arrow', LinkComponent, className, ...rest },
    ref
  ) => {
    const sep = getSep(separatorType);

    return (
      <nav ref={ref} aria-label="Breadcrumb" className={className} {...rest}>
        <ol className="flex items-center text-l">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            const isCurrent = item.active ?? isLast;
            const key = item.href ?? `${item.title}-${idx}`;

            return (
              <li key={key} className="flex items-center">
                {idx > 0 && (
                  <span className="px-2 flex items-center">{sep}</span>
                )}
                <div className="flex items-center">
                  {item?.icon && (
                    <span className="hfn-mr-1 flex items-center">
                      <HFNIcon
                        name={item.icon}
                        size={item?.iconSize || 16}
                        color="currentColor"
                      />
                    </span>
                  )}
                  {item.href && !isCurrent ? (
                    <SmartLink
                      href={item.href}
                      className="focus:outline-none rounded px-1"
                      LinkComponent={LinkComponent}
                    >
                      {item.title}
                    </SmartLink>
                  ) : (
                    <span aria-current={isCurrent ? 'page' : undefined}>
                      {item.title}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumb.displayName = 'HFNBreadcrumb';
