'use client';

import { AppSidebar, type NavItem } from '@/components/core/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '../Header';
import { PathProvider } from '@/app/context/PathContext';

const myMenu: NavItem[] = [
  {
    title: 'Getting Started',
    url: '/getting-started',
  },
  { title: 'Installation', url: '/installation' },
  { title: 'Tokens', url: '/tokens' },
  { title: 'Layout', url: '/layouts' },
  { title: 'Components', url: '/components' },
  { title: 'Blocks', url: '/blocks' },
  { title: 'Elements', url: '/elements' },
  { title: 'Inspiration', url: '/inspiration' },
  { title: 'Quick Start', url: '/quick-start' },
  { title: 'Logo', url: '/logo' },
  { title: 'VSCode', url: '/vscode-extension' },
  { title: 'Help', url: '/help' },
];

interface SidebarLayoutProps {
  children: React.ReactNode;
}

export const SidebarLayout = ({ children }: SidebarLayoutProps) => {
  return (
    <SidebarProvider>
      <PathProvider>
        <AppSidebar menuData={myMenu} />
        <SidebarInset>
          <Header />
          {children}
        </SidebarInset>
      </PathProvider>
    </SidebarProvider>
  );
};
