'use client';

import * as React from 'react';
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
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { SmartLink } from '@/components/shared/SmartLink';
import { HFNIcon, IconName } from '../icon';
import { HFNTooltip } from '@/index';

// ─── Types ────────────────────────────────────────────────────────────────────

export type MenuItem = {
  id: number;
  text: string;
  url: string;
  icon?: string;
  newTab?: boolean;
  subItems?: MenuItem[];
  onMenuItemClick?: (item: MenuItem) => void;
};

export type AppSidebarProps = {
  menuItems?: MenuItem[];
  defaultOpen?: boolean;
  // children?: React.ReactNode;
  topOffset?: number;
};

// ─── Nav Item ─────────────────────────────────────────────────────────────────

type NavItemProps = {
  item: MenuItem;
  activeId: number | null;
  setActiveId: (id: number) => void;
};

const NavItem = ({ item, activeId, setActiveId }: NavItemProps) => {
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
          style={{ background: isActive ? '#e6ebf5' : undefined }}
          className={`rounded-lg hfn-mb-2 hover:bg-[#e6ebf5]`}
          onClick={() => setActiveId(item.id)}
        >
          <SmartLink href={item.url || '/'}>
            {Icon && collapsed ? (
              <HFNTooltip
                side="right"
                sideOffset={18}
                content={item.text}
                variant="default"
              >
                <HFNIcon color="auto" name={Icon} size={14} />
              </HFNTooltip>
            ) : (
              Icon && <HFNIcon color="auto" name={Icon} size={14} />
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
        onClick={() => {
          setOpen((v) => !v);
          setActiveId(item.id);
        }}
        style={{ background: isActive ? '#e6ebf5' : undefined }}
        className={`cursor-pointer hfn-mb-2 rounded-lg hover:bg-[#e6ebf5]`}
      >
        {Icon && collapsed ? (
          <HFNTooltip
            side="right"
            sideOffset={18}
            content={item.text}
            variant="default"
          >
            <HFNIcon color="auto" name={Icon} size={14} />
          </HFNTooltip>
        ) : (
          Icon && <HFNIcon color="auto" name={Icon} size={14} />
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
                style={{
                  background: activeId === sub.id ? '#e6ebf5' : undefined,
                }}
                className={`rounded-lg ${activeId === sub.id ? 'bg-[#e6ebf5]' : 'hover:bg-[#e6ebf5]'}`}
                onClick={() => setActiveId(sub.id)}
              >
                <SmartLink href={sub.url || '/'}>
                  {sub.icon && (
                    <HFNIcon
                      color="auto"
                      name={sub.icon as IconName}
                      size={14}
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

type SidebarBorderToggleProps = {
  isMobile: boolean;
  topOffset: number;
};

const SidebarBorderToggle = ({
  isMobile,
  topOffset,
}: SidebarBorderToggleProps) => {
  const { toggleSidebar, state } = useSidebar();
  const collapsed = state === 'collapsed';

  if (isMobile) return null;

  return (
    <button
      onClick={toggleSidebar}
      style={{
        position: 'fixed',
        top: topOffset + 24,
        left: collapsed
          ? 'calc(var(--sidebar-width-icon) - (-6px))'
          : 'calc(var(--sidebar-width) - (-6px))',
        transition: 'left 0.2s ease-linear',
        background: '#e6ebf5',
      }}
      className="z-50 size-7 rounded-full bg-[#e6ebf5] flex items-center justify-center shadow-md border-2 border-white cursor-pointer"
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

type SidebarLayoutProps = Pick<AppSidebarProps, 'menuItems'> & {
  isMobile: boolean;
  activeId: number | null;
  setActiveId: (id: number) => void;
  topOffset?: number;
};

const SidebarLayout = ({
  menuItems,
  isMobile,
  activeId,
  setActiveId,
  topOffset,
}: SidebarLayoutProps) => (
  <>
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
          <SidebarMenu className="hfn-px-2">
            {(menuItems ?? []).map((item) => (
              <NavItem
                key={item.id}
                item={item}
                activeId={activeId}
                setActiveId={setActiveId}
              />
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>

    <SidebarInset>
      {isMobile && (
        <div className="flex items-center p-2">
          <SidebarTrigger />
        </div>
      )}
      {/* {children && <div className="p-4">{children}</div>} */}
    </SidebarInset>
    {!isMobile && (
      <SidebarBorderToggle isMobile={isMobile} topOffset={topOffset} />
    )}
  </>
);

// ─── SidebarModule ────────────────────────────────────────────────────────────

export const SidebarModule = ({
  menuItems = [],
  defaultOpen = true,
  topOffset = 0,
}: AppSidebarProps) => {
  const [activeId, setActiveIdState] = useState<number | null>(() => {
    try {
      const stored = localStorage.getItem('sidebar_active_id');
      return stored ? Number(stored) : null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sidebar_active_id');
      if (stored) setActiveIdState(Number(stored));
    } catch {
      //
    }
  }, []);

  const setActiveId = (id: number) => {
    setActiveIdState(id);
    try {
      localStorage.setItem('sidebar_active_id', String(id));
    } catch {
      //
    }
  };
  const [isMobile, setIsMobile] = useState(false);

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
      />
    </SidebarProvider>
  );
};

SidebarModule.displayName = 'HFNSidebar';
export default SidebarModule;
