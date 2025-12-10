// src/components/core/header/index.tsx
import React, { ComponentType, forwardRef, ReactNode, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import UserProfile from './UserProfile';
import { SmartLink } from '@/components/shared/SmartLink';
import './style.scss';
import { ContainerProps } from '@/components/shared/Container';
import { Container } from '@/components/shared/Container';

type MenuItem = {
  id: number;
  text: string;
  url: string;
  newTab?: boolean;
  subItems?: MenuItem[];
};

type Locale = {
  code: string;
  label: string;
  icon?: ReactNode | string;
  link?: string;
  newTab?: boolean;
};

export interface User {
  name: string;
  email: string;
  photo_url?: string;
  abhyas_stage?: string;
}

export type LinkComponentProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export type HeaderProps = {
  logo?: {
    url?: string;
    alt?: string;
    width?: number;
    height?: number;
    imageSrc: string;
  };
  menuItems?: MenuItem[];
  locales?: Locale[];
  selectedLocale?: string;
  onLocaleChange?: (code: string) => void;
  onSignIn?: () => void;
  onSignOut?: () => void;
  user?: User | null;
  containerSize?: ContainerProps['size'];
  /** Optional override for link rendering */
  LinkComponent?: ComponentType<LinkComponentProps>;
} & React.HTMLAttributes<HTMLElement>;

// Recursive renderer for desktop menus
const DesktopMenu: React.FC<{
  items: MenuItem[];
  LinkComponent?: ComponentType<LinkComponentProps>;
}> = ({ items, LinkComponent }) => (
  <>
    {items.map((item) =>
      item.subItems && item.subItems.length > 0 ? (
        <div key={item.id} className="relative group">
          <button className="flex items-center px-3 py-2 text-sm font-medium hover:bg-[#c0daee]">
            {item.text}
            <ChevronDown className="ml-1 h-4 w-4" />
          </button>
          <div className="absolute left-0 mt-2 w-48 rounded-md bg-white shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
            <DesktopMenu items={item.subItems} LinkComponent={LinkComponent} />
          </div>
        </div>
      ) : (
        <SmartLink
          key={item.id}
          href={item.url}
          newTab={item.newTab || false}
          className="block px-3 py-2 text-sm font-medium hover:bg-[#c0daee]"
          LinkComponent={LinkComponent}
        >
          {item.text}
        </SmartLink>
      )
    )}
  </>
);

// Recursive renderer for mobile menus
const MobileMenu: React.FC<{
  items: MenuItem[];
  openSubMenus: string[];
  toggleSubMenu: (id: string) => void;
  LinkComponent?: ComponentType<LinkComponentProps>;
}> = ({ items, openSubMenus, toggleSubMenu, LinkComponent }) => (
  <>
    {items.map((item) =>
      item.subItems && item.subItems.length > 0 ? (
        <div key={item.id}>
          <button
            className="w-full flex justify-between items-center px-4 py-2 text-sm font-medium hover:bg-[#c0daee]"
            onClick={() => toggleSubMenu(String(item.id))}
          >
            {item.text}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                openSubMenus.includes(String(item.id)) ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openSubMenus.includes(String(item.id)) && (
            <div className="pl-6">
              <MobileMenu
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
          href={item.url}
          newTab={item.newTab || false}
          className="block px-4 py-2 text-sm hover:bg-[#c0daee]"
          LinkComponent={LinkComponent}
        >
          {item.text}
        </SmartLink>
      )
    )}
  </>
);

/**
 * Minimal reusable Header component with forwardRef.
 */
export const Header = forwardRef<HTMLElement, HeaderProps>(
  (
    {
      logo,
      menuItems = [],
      locales = [],
      selectedLocale,
      onLocaleChange,
      onSignIn,
      onSignOut,
      user,
      LinkComponent,
      containerSize = 'lg',
      ...props
    },
    ref
  ) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openSubMenus, setOpenSubMenus] = useState<string[]>([]);

    const toggleSubMenu = (id: string) => {
      setOpenSubMenus((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    };

    return (
      <header
        ref={ref}
        className="sticky top-0 z-50 bg-white border-b-2 border-[var(--color-border-primary)]"
        {...props}
      >
        <Container size={containerSize}>
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            {logo && (
              <SmartLink
                href={logo.url || '/'}
                className="block px-3 py-2 text-sm font-medium"
                LinkComponent={LinkComponent}
              >
                <div className="cursor-pointer">
                  <img
                    src={logo.imageSrc}
                    alt={logo.alt || 'Logo'}
                    width={logo.width || 120}
                    height={logo.height || 40}
                    className="hfn-logo"
                  />
                </div>
              </SmartLink>
            )}

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-2">
              <DesktopMenu items={menuItems} LinkComponent={LinkComponent} />
            </nav>

            {/* Right section */}
            <div className="flex items-center gap-3">
              {/* Locale selector */}
              {locales.length > 0 && (
                <select
                  className="border rounded hfn-p-1 hfn-mx-1 text-sm uppercase"
                  value={selectedLocale}
                  onChange={(e) => {
                    const code = e.target.value;
                    const locale = locales.find((l) => l.code === code);
                    if (locale?.link) {
                      if (locale.newTab) {
                        window.open(locale.link, '_blank');
                      } else {
                        window.location.href = locale.link;
                      }
                    } else {
                      onLocaleChange?.(code);
                    }
                  }}
                >
                  {locales.map((locale) => (
                    <option key={locale.code} value={locale.code}>
                      {locale.code}
                    </option>
                  ))}
                </select>
              )}

              {/* User / Auth */}
              {!user ? (
                <button
                  className="px-3 py-2 cursor-pointer text-sm font-medium hover:bg-[#c0daee]"
                  onClick={onSignIn}
                >
                  Sign In
                </button>
              ) : (
                <UserProfile
                  user={user}
                  onSignOut={() => onSignOut?.()}
                  onMyAccount={() => {}}
                />
              )}

              {/* Mobile toggle */}
              <button
                type="button"
                className="md:hidden p-2 hover:bg-[#c0daee] rounded"
                onClick={() => setIsMenuOpen((prev) => !prev)}
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile nav */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-[var(--color-border-primary)] bg-white">
            <MobileMenu
              items={menuItems}
              openSubMenus={openSubMenus}
              toggleSubMenu={toggleSubMenu}
              LinkComponent={LinkComponent}
            />
          </div>
        )}
      </header>
    );
  }
);

Header.displayName = 'HFNHeader';
export default Header;
