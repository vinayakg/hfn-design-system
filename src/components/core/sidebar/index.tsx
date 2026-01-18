import * as React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarProvider,
} from '@/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { HFNIcon, IconName } from '../icon';
import './sidebar.css';

/* ------------------------------------------------------------------ */
/* Types */
/* ------------------------------------------------------------------ */

export interface SidebarSubItem {
  id: string;
  label: string;
  href: string;
  icon?: IconName;
}

export interface SidebarItem {
  id: string;
  label: string;
  href?: string;
  icon?: IconName;
  items?: SidebarSubItem[];
}

export interface HFNSidebarProps extends React.ComponentProps<typeof Sidebar> {
  menu: SidebarItem[];
  activePath?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  renderLink?: (href: string, children: React.ReactNode) => React.ReactNode;
  onItemSelect?: (item: SidebarItem) => void;
}

/* ------------------------------------------------------------------ */
/* Component */
/* ------------------------------------------------------------------ */

export const HFNSidebar = React.forwardRef<HTMLDivElement, HFNSidebarProps>(
  ({ menu, activePath, renderLink, className, ...sidebarProps }, ref) => {
    const renderAnchor = (href: string, children: React.ReactNode) =>
      renderLink ? renderLink(href, children) : <a href={href}>{children}</a>;

    return (
      <SidebarProvider>
        <Sidebar
          ref={ref}
          {...sidebarProps}
          className={`custom-sidebar bg-[var(--color-primary)] text-[var(--color-text-primary)] ${
            className ?? ''
          }`}
        >
          <SidebarContent className="gap-0">
            {/* Mobile Close Button */}
            <div className="md:hidden p-2 flex justify-end">
              <button
                onClick={() => sidebarProps.onOpenChange?.(false)}
                aria-label="Close sidebar"
              >
                <HFNIcon name="x" color="currentColor" />
              </button>
            </div>
            {menu.map((group) => {
              const isGroupActive = group.href === activePath;

              /* -------- Plain link -------- */
              if (group.href && !group.items?.length) {
                return (
                  <SidebarMenu key={group.id}>
                    <SidebarMenuItem>
                      <SidebarMenuButton asChild isActive={isGroupActive}>
                        {renderAnchor(
                          group.href,
                          <div className="flex items-center">
                            {group.icon && (
                              <div className="hfn-mr-2">
                                <HFNIcon
                                  name={group.icon}
                                  color="currentColor"
                                />
                              </div>
                            )}
                            <span>{group.label}</span>
                          </div>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                );
              }

              /* -------- Collapsible group -------- */
              return (
                <Collapsible key={group.id} className="group/collapsible">
                  <SidebarGroup>
                    <SidebarGroupLabel asChild>
                      <CollapsibleTrigger className="flex items-center cursor-pointer">
                        {group?.icon && (
                          <div className="hfn-mr-2">
                            <HFNIcon name={group.icon} color="currentColor" />
                          </div>
                        )}
                        <span>{group.label}</span>
                        <span className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90">
                          <HFNIcon name="chevron-right" color="currentColor" />
                        </span>
                      </CollapsibleTrigger>
                    </SidebarGroupLabel>

                    <CollapsibleContent>
                      <SidebarGroupContent>
                        <SidebarMenu>
                          {group.items?.map((item) => (
                            <SidebarMenuItem key={item.id}>
                              <SidebarMenuButton
                                asChild
                                isActive={item.href === activePath}
                              >
                                {renderAnchor(
                                  item.href,
                                  <span>{item.label}</span>
                                )}
                              </SidebarMenuButton>
                            </SidebarMenuItem>
                          ))}
                        </SidebarMenu>
                      </SidebarGroupContent>
                    </CollapsibleContent>
                  </SidebarGroup>
                </Collapsible>
              );
            })}
          </SidebarContent>

          <SidebarRail />
        </Sidebar>
      </SidebarProvider>
    );
  }
);

HFNSidebar.displayName = 'HFNSidebar';
