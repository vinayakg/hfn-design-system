// src/components/core/app-sidebar/index.tsx
import * as React from 'react';
import { Link } from 'react-router-dom';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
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
} from '@/components/ui/sidebar';
import './sidebar.css';
import { HFNIcon } from '../icon';
import { usePath } from '@/app/context/PathContext';

export interface SubItem {
  title: string;
  url: string;
  isActive?: boolean;
}

export interface NavItem {
  title: string;
  url?: string;
  isActive?: boolean;
  items?: SubItem[];
}

export interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  menuData: NavItem[];
}

export function AppSidebar({ menuData, ...sidebarProps }: AppSidebarProps) {
  const currentPath = usePath();
  return (
    <Sidebar
      {...sidebarProps}
      className="custom-sidebar bg-[var(--color-primary)] text-[var(--color-text-primary)]"
    >
      <SidebarContent className="gap-0">
        {menuData.map((group) => {
          const menuIsActive = group.url === currentPath;
          // plain link if no submenu
          if (group.url && !(group.items && group.items.length)) {
            return (
              <SidebarMenu key={group.title}>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={menuIsActive}>
                    <Link to={group.url}>{group.title}</Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            );
          }

          // collapsible group
          return (
            <Collapsible
              key={group.title}
              title={group.title}
              defaultOpen
              className="group/collapsible"
            >
              <SidebarGroup>
                <SidebarGroupLabel
                  asChild
                  className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
                >
                  <CollapsibleTrigger asChild>
                    {group.url ? (
                      <Link to={group.url} className="flex items-center w-full">
                        {/* {group.title} */}
                        <span className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90">
                          <HFNIcon name="chevron-right" />
                        </span>
                      </Link>
                    ) : (
                      <div className="flex items-center w-full">
                        {group.title}
                        <span className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90">
                          <HFNIcon name="chevron-right" />
                        </span>
                      </div>
                    )}
                  </CollapsibleTrigger>
                </SidebarGroupLabel>

                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.items?.map((item) => {
                        const submenuIsActive = item.url === currentPath;
                        return (
                          <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                              asChild
                              isActive={submenuIsActive}
                            >
                              <Link to={item.url}>{item.title}</Link>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        );
                      })}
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
  );
}
