import React, { ComponentType, forwardRef, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import UserProfile from './UserProfile';
import { SmartLink } from '@/components/shared/SmartLink';
import './style.scss';
import { ContainerProps } from '@/components/shared/Container';
import { Container } from '@/components/shared/Container';
import { ButtonProps, HFNButton, HFNSelect } from '@/index';
import { HFNIcon, IconName } from '../icon';
import { SelectOption } from '../select';

type MenuItem = {
  id: number;
  text: string;
  url: string;
  newTab?: boolean;
  subItems?: MenuItem[];
  onMenuItemClick?: (item: MenuItem) => void;
};

export interface User {
  name: string;
  email: string;
  photo_url?: string;
  abhyas_stage?: string;
  display_avatar?: boolean;
}

export type LinkComponentProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

type logoProps = {
  url?: string;
  alt?: string;
  width?: number;
  height?: number;
  imageSrc: string;
};

export type HeaderProps = {
  /** Common click event callback for header */
  actionButtonCallback?: (value: string) => void;

  logo?: logoProps | Array<logoProps>;
  menuItems?: MenuItem[];
  locales?: Array<{
    value: string;
    label: string;
    icon?: IconName;
    link?: string;
  }>;
  selectedLocale?: SelectOption;
  onLocaleChange?: (code: SelectOption) => void;
  onSignIn?: () => void;
  onSignOut?: () => void;
  onMenuToggle?: (isOpen: boolean) => void;
  showMobileToggleMenu?: boolean;
  user?: User | null;
  containerSize?: ContainerProps['size'];
  singInAvailable?: boolean;
  headerButton?: ButtonProps | null;
  myAccountButtonProps?: ButtonProps | null;
  enableNotification?: boolean;
  enableSearch?: boolean;
  isAdmin?: boolean;
  headerText?: React.ReactNode;
  /** Optional override for link rendering */
  LinkComponent?: ComponentType<LinkComponentProps>;
} & React.HTMLAttributes<HTMLElement>;

const DesktopMenu: React.FC<{
  items: MenuItem[];
  LinkComponent?: ComponentType<LinkComponentProps>;
}> = ({ items, LinkComponent }) => (
  <>
    {items.map((item) =>
      item.subItems && item.subItems.length > 0 ? (
        <div key={item.id} className="relative group">
          <button className="flex items-center px-3 py-2 text-base font-medium hover:bg-[#c0daee]">
            {item.text}
            <ChevronDown className="ml-1 h-4 w-4" />
          </button>
          <div className="absolute left-0 mt-2 w-56 rounded-md bg-white shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
            <DesktopMenu items={item.subItems} LinkComponent={LinkComponent} />
          </div>
        </div>
      ) : (
        <SmartLink
          key={item.id}
          href={item.url || '#'}
          newTab={item.newTab || false}
          className="block px-3 py-2 text-base font-medium hover:bg-[#c0daee]"
          LinkComponent={LinkComponent}
          onClick={(e) => {
            if (!item.url) {
              e.preventDefault();
              item.onMenuItemClick?.(item);
            }
          }}
        >
          {item.text}
        </SmartLink>
      )
    )}
  </>
);

const MobileMenu: React.FC<{
  items: MenuItem[];
  openSubMenus: string[];
  toggleSubMenu: (id: string) => void;
  LinkComponent?: ComponentType<LinkComponentProps>;
  closeMenu: () => void;
}> = ({ items, openSubMenus, toggleSubMenu, LinkComponent, closeMenu }) => (
  <>
    {items.map((item) =>
      item.subItems && item.subItems.length > 0 ? (
        <div key={item.id}>
          <button
            className="w-full flex justify-between items-center px-4 py-2 text-base font-medium hover:bg-[#c0daee]"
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
                closeMenu={closeMenu}
              />
            </div>
          )}
        </div>
      ) : (
        <SmartLink
          key={item.id}
          href={item.url || '#'}
          newTab={item.newTab || false}
          className="block px-4 py-2 text-base hover:bg-[#c0daee]"
          LinkComponent={LinkComponent}
          onClick={(e) => {
            if (!item.url) {
              e.preventDefault();
              item.onMenuItemClick?.(item);
            }
            closeMenu();
          }}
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
      onMenuToggle,
      user,
      LinkComponent,
      containerSize = 'lg',
      singInAvailable = true,
      headerButton = null,
      myAccountButtonProps = null,
      enableNotification = null,
      enableSearch = false,
      isAdmin = false,
      headerText = null,
      actionButtonCallback,
      showMobileToggleMenu = true,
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
        className="sticky top-0 z-20 bg-white border-b-2 border-[var(--color-border-primary)]"
        {...props}
      >
        <Container size={containerSize}>
          <div className="flex h-16 items-center justify-between">
            {/* Logo + headerText */}
            <div className="flex items-center">
              {logo &&
                (Array.isArray(logo) ? logo : [logo]).map((l, idx) => (
                  <SmartLink
                    key={idx}
                    href={l.url || '/'}
                    className={`block px-1 py-2 text-base font-medium ${
                      idx > 0 ? 'border-l border-gray-300' : ''
                    }`}
                    LinkComponent={LinkComponent}
                  >
                    <div className="cursor-pointer">
                      <img
                        src={l.imageSrc}
                        alt={l.alt || 'Logo'}
                        width={l.width || 140}
                        height={l.height || 40}
                        className="hfn-logo"
                      />
                    </div>
                  </SmartLink>
                ))}
              {headerText && (
                <div className="hidden md:block hfn-ml-2 hfn-pl-2 border-l border-gray-300 text-xs md:text-lg">
                  {headerText}
                </div>
              )}
            </div>

            {/* Desktop nav */}
            {!isAdmin && (
              <nav className="hidden lg:flex items-center gap-1">
                <DesktopMenu items={menuItems} LinkComponent={LinkComponent} />
              </nav>
            )}

            {/* Right section */}
            <div className="flex items-center gap-1">
              {/* Locale selector */}
              {locales.length > 0 && (
                <HFNSelect
                  onChange={(e: SelectOption) => {
                    onLocaleChange?.(e);
                  }}
                  selected={selectedLocale}
                  multiple={false}
                  options={locales}
                  placeholder="Locale"
                />
              )}
              {enableSearch && (
                <div
                  className="hfn-ml-2 cursor-pointer"
                  onClick={() => actionButtonCallback('search')}
                >
                  <HFNIcon name="search" color="currentColor" size={14} />
                </div>
              )}

              {enableNotification && (
                <div
                  className="hfn-ml-2 cursor-pointer"
                  onClick={() => actionButtonCallback('notification')}
                >
                  <HFNIcon name="bell" color="currentColor" size={14} />
                </div>
              )}

              {/* User / Auth */}
              {singInAvailable &&
                !headerButton &&
                (!user ? (
                  <button
                    className="px-1 py-2 min-w-[80px] cursor-pointer text-base font-medium hover:bg-[#c0daee] w-full"
                    onClick={onSignIn}
                  >
                    Sign In
                  </button>
                ) : (
                  <UserProfile
                    user={user}
                    onSignOut={() => onSignOut?.()}
                    myAccountButton={myAccountButtonProps}
                  />
                ))}
              {headerButton && (
                <div className="hidden lg:block">
                  <HFNButton {...headerButton} />
                </div>
              )}

              {/* Mobile toggle */}
              {showMobileToggleMenu && (
                <button
                  type="button"
                  className="lg:hidden p-2 hover:bg-[#c0daee] rounded"
                  onClick={() => {
                    setIsMenuOpen((prev) => {
                      const next = !prev;
                      onMenuToggle?.(next);
                      return next;
                    });
                  }}
                >
                  <Menu className="h-6 w-6" />
                </button>
              )}
            </div>
          </div>
        </Container>

        {/* Mobile nav */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-[var(--color-border-primary)] bg-white">
            <MobileMenu
              items={menuItems}
              openSubMenus={openSubMenus}
              toggleSubMenu={toggleSubMenu}
              LinkComponent={LinkComponent}
              closeMenu={() => setIsMenuOpen(false)}
            />
          </div>
        )}
      </header>
    );
  }
);

Header.displayName = 'HFNHeader';
export default Header;
