'use client';

import React, { ComponentType } from 'react';
import { useState, useEffect } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  useSidebar,
} from '@/components/ui/sidebar';
import { LinkComponentProps, SmartLink } from '@/components/shared/SmartLink';
import { HFNIcon, IconName } from '../icon';
import { HFNTooltip } from '@/index';

// ─── Types ────────────────────────────────────────────────────────────────────

export type SidebarMenuItem = {
  id: number;
  text: string;
  url: string;
  icon?: string;
  newTab?: boolean;
  subItems?: SidebarMenuItem[];
  onMenuItemClick?: (item: SidebarMenuItem) => void;
};

export type SidebarPropsType = {
  menuItems?: SidebarMenuItem[];
  defaultOpen?: boolean;
  topOffset?: number;
  LinkComponent?: ComponentType<LinkComponentProps>;
};

// ─── Nav Item ─────────────────────────────────────────────────────────────────

type NavItemProps = {
  item: SidebarMenuItem;
  activeId: number | null;
  setActiveId: (id: number) => void;
  LinkComponent?: ComponentType<LinkComponentProps>;
};

const NavItem = ({
  item,
  activeId,
  setActiveId,
  LinkComponent,
}: NavItemProps) => {
  const [open, setOpen] = useState(false);
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';
  const Icon = item.icon as IconName;
  const isActive = activeId === item.id;

  if (!item.subItems?.length) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          asChild
          isActive={isActive}
          data-active={isActive}
          style={{ backgroundColor: isActive ? '#e6ebf5' : undefined }}
          className={`!data-[active=true]:bg-[#e6ebf5] rounded-lg hfn-mb-2 hover:bg-[#e6ebf5]`}
          onClick={(e) => {
            if (!item.url) {
              e.preventDefault();
              item.onMenuItemClick?.(item);
            }
            setActiveId(item.id);
          }}
        >
          <SmartLink
            href={item.url || '/'}
            newTab={item.newTab || false}
            LinkComponent={LinkComponent}
          >
            {Icon && collapsed ? (
              <HFNTooltip
                side="right"
                sideOffset={18}
                content={item.text}
                variant="default"
              >
                <HFNIcon color="auto" name={Icon} size={15} />
              </HFNTooltip>
            ) : (
              Icon && <HFNIcon color="auto" name={Icon} size={15} />
            )}
            <span className="hfn-ml-2">{item.text}</span>
          </SmartLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        onClick={(e) => {
          setOpen((v) => !v);
          setActiveId(item.id);
          if (!item.url) {
            e.preventDefault();
            item.onMenuItemClick?.(item);
          }
        }}
        data-active={isActive}
        isActive={isActive}
        style={{ backgroundColor: isActive ? '#e6ebf5' : undefined }}
        className={`!data-[active=true]:bg-[#e6ebf5] cursor-pointer hfn-mb-2 rounded-lg hover:bg-[#e6ebf5]`}
      >
        {Icon && collapsed ? (
          <HFNTooltip
            side="right"
            sideOffset={18}
            content={item.text}
            variant="default"
          >
            <HFNIcon color="auto" name={Icon} size={15} />
          </HFNTooltip>
        ) : (
          Icon && <HFNIcon color="auto" name={Icon} size={15} />
        )}
        <span className="flex-1 hfn-ml-2">{item.text}</span>
        {!collapsed && (
          <HFNIcon
            color="auto"
            name={open ? 'chevron-down' : 'chevron-right'}
            size={14}
            className="transition-all duration-200"
          />
        )}
      </SidebarMenuButton>

      <div
        style={{
          overflow: 'hidden',
          maxHeight: open && !collapsed ? 500 : 0,
          transition: 'max-height .2s ease',
        }}
      >
        <SidebarMenuSub>
          {item.subItems.map((sub) => (
            <SidebarMenuSubItem key={sub.id} className="hfn-mb-2 rounded-lg">
              <SidebarMenuSubButton
                asChild
                data-active={activeId === sub.id}
                isActive={activeId === sub.id}
                style={{
                  backgroundColor: activeId === sub.id ? '#e6ebf5' : undefined,
                }}
                className={`!data-[active=true]:bg-[#e6ebf5] rounded-lg`}
                onClick={(e) => {
                  setActiveId(sub.id);
                  if (!sub.url) {
                    e.preventDefault();
                    sub.onMenuItemClick?.(sub);
                  }
                }}
              >
                <SmartLink
                  href={sub.url || '/'}
                  newTab={sub.newTab || false}
                  LinkComponent={LinkComponent}
                >
                  {sub.icon && (
                    <HFNIcon
                      color="auto"
                      name={sub.icon as IconName}
                      size={15}
                    />
                  )}
                  <span>{sub.text}</span>
                </SmartLink>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </div>
    </SidebarMenuItem>
  );
};

// ─── Desktop border toggle ────────────────────────────────────────────────────
// CHANGED: position: fixed → position: absolute so the button anchors to the
// sidebar's right border (via the relative wrapper) instead of the viewport.
// topOffset is no longer needed here.

type SidebarBorderToggleProps = {
  isMobile: boolean;
};

const SidebarBorderToggle = ({ isMobile }: SidebarBorderToggleProps) => {
  const { toggleSidebar, state, openMobile } = useSidebar();
  const collapsed = state === 'collapsed';

  // Mobile: fixed position tracking the Sheet open state
  if (isMobile) {
    return (
      <button
        onClick={toggleSidebar}
        style={{
          position: 'fixed',
          top: 100,
          left: openMobile ? 'calc(16rem - 2px)' : 0,
          zIndex: 99,
          background: '#e6ebf5',
          width: '25px',
          transition: 'left 0.2s ease-linear',
          // borderRadius: '0 9999px 9999px 0',
        }}
        className="hfn-py-4 hfn-px-2 size-8 flex items-center justify-center border border-white rounded-tr-md rounded-br-md cursor-pointer"
      >
        <HFNIcon
          color="auto"
          name={openMobile ? 'chevron-left' : 'chevron-right'}
          size={12}
        />
      </button>
    );
  }

  // Desktop: absolute inside relative wrapper — anchors to sidebar right border
  return (
    <button
      onClick={toggleSidebar}
      style={{
        position: 'absolute',
        top: 6,
        right: -14,
        zIndex: 18,
        background: '#e6ebf5',
      }}
      className="size-7 rounded-full bg-[#e6ebf5] flex items-center justify-center shadow-md border-2 border-white cursor-pointer"
    >
      <HFNIcon
        color="auto"
        name={collapsed ? 'chevron-right' : 'chevron-left'}
        size={12}
      />
    </button>
  );
};

// ─── Inner layout ─────────────────────────────────────────────────────────────

type SidebarLayoutProps = Pick<SidebarPropsType, 'menuItems'> & {
  isMobile: boolean;
  activeId: number | null;
  setActiveId: (id: number) => void;
  topOffset?: number;
  LinkComponent?: ComponentType<LinkComponentProps>;
};

const SidebarLayout = ({
  menuItems,
  isMobile,
  activeId,
  setActiveId,
  topOffset,
  LinkComponent,
}: SidebarLayoutProps) => (
  <>
    {/* CHANGED: relative wrapper so SidebarBorderToggle (absolute) anchors to the sidebar gap's right edge */}
    <div className="relative">
      <Sidebar
        collapsible="icon"
        style={{
          position: 'sticky',
          top: topOffset,
          // height: height ?? `calc(100svh - ${topOffset}px`,
          backgroundColor: 'hsl(var(--sidebar, 0 0% 100%))',
        }}
        className="!bg-white [background-color:#fff]"
      >
        <SidebarContent
          className={`${isMobile ? 'pt-4' : 'pt-6'} !bg-white`}
          style={{
            overflowY: 'auto',
          }}
        >
          <SidebarGroup>
            <SidebarMenu className="hfn-px-2 hfn-mt-2">
              {(menuItems ?? []).map((item) => (
                <NavItem
                  key={item.id}
                  item={item}
                  activeId={activeId}
                  setActiveId={setActiveId}
                  LinkComponent={LinkComponent}
                />
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>

      {/* Toggle is now inside the relative wrapper — anchors to sidebar right border */}
      {!isMobile && <SidebarBorderToggle isMobile={isMobile} />}
    </div>

    <SidebarInset>
      {/* {children && <div className="p-4">{children}</div>} */}
    </SidebarInset>

    {/* Mobile circle toggle — fixed, tracks Sheet open state */}
    {isMobile && <SidebarBorderToggle isMobile={isMobile} />}
  </>
);

// ─── SidebarModule ────────────────────────────────────────────────────────────

const findActiveId = (
  items: SidebarMenuItem[],
  pathname: string
): number | null => {
  for (const item of items) {
    if (item.url && pathname === item.url) return item.id;
    if (item.subItems) {
      for (const sub of item.subItems) {
        if (sub.url && pathname === sub.url) return sub.id;
      }
    }
  }
  return null;
};

export const SidebarModule = ({
  menuItems = [],
  defaultOpen = true,
  topOffset = 0,
  LinkComponent,
}: SidebarPropsType) => {
  const [activeId, setActiveIdState] = useState<number | null>(() => {
    if (typeof window === 'undefined') return null;
    const currentPath = window.location.pathname;
    return findActiveId(menuItems, currentPath);
  });
  const [isMobile, setIsMobile] = useState(false);

  // Re-sync when pathname prop changes (SPA navigation)
  useEffect(() => {
    const syncFromUrl = () => {
      const idFromUrl = findActiveId(menuItems, window.location.pathname);
      if (idFromUrl) setActiveIdState(idFromUrl);
    };

    syncFromUrl(); // run once on mount

    // Listen for popstate (back/forward navigation)
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [menuItems]);

  const setActiveId = (id: number) => {
    setActiveIdState(id);
  };

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      style={
        {
          '--sidebar-width': '260px',
          '--sidebar': '0 0% 100%',
          ...(isMobile && { '--sidebar': '0 0% 100%' }),
        } as React.CSSProperties
      }
    >
      <SidebarLayout
        menuItems={menuItems}
        isMobile={isMobile}
        activeId={activeId}
        setActiveId={setActiveId}
        topOffset={topOffset}
        LinkComponent={LinkComponent}
      />
    </SidebarProvider>
  );
};

SidebarModule.displayName = 'HFNSidebar';
export default SidebarModule;
