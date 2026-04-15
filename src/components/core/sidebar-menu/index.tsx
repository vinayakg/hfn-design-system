import React from 'react';
import { ChevronDown } from 'lucide-react';
import { SmartLink } from '@/components/shared/SmartLink';

type MenuItem = {
  id: string | number;
  text: string;
  url?: string;
  icon?: React.ReactNode;
  newTab?: boolean;
  subItems?: MenuItem[];
};

export type LinkComponentProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

type HFNSidebarMenuProps = {
  items: MenuItem[];
  openSubMenus: Record<string, boolean>; // map instead of array
  toggleSubMenu: (key: string) => void;
  LinkComponent?: React.ComponentType<LinkComponentProps>;
};

export const HFNSidebarMenu = ({
  items,
  openSubMenus,
  toggleSubMenu,
  LinkComponent,
}: HFNSidebarMenuProps) => {
  return (
    <>
      {items.map((item) =>
        item.subItems?.length ? (
          <div key={item.id}>
            <button
              className="w-full flex justify-between px-4 py-2 hover:bg-gray-100"
              onClick={() => toggleSubMenu(String(item.id))}
            >
              {item.text}
              <ChevronDown
                className={`${
                  openSubMenus[String(item.id)] ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openSubMenus[String(item.id)] && (
              <div className="pl-4">
                <HFNSidebarMenu
                  items={item.subItems}
                  openSubMenus={openSubMenus}
                  toggleSubMenu={toggleSubMenu}
                  LinkComponent={LinkComponent}
                />
              </div>
            )}
          </div>
        ) : (
          <SmartLink
            key={item.id}
            href={item.url || '#'}
            newTab={item.newTab || false}
            className="block px-3 py-2 text-base font-medium hover:bg-[#c0daee]"
            LinkComponent={LinkComponent}
          >
            {item.text}
          </SmartLink>
        )
      )}
    </>
  );
};
