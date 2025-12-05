'use client';

import { AppSidebar, type NavItem } from '@/components/core/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '../Header';
import { PathProvider } from '@/app/context/PathContext';

const myMenu: NavItem[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Developers', url: '/getting-started#developers' },
      { title: 'Designers', url: '/getting-started#designers' },
      { title: 'Content writers', url: '/getting-started#content-writer' },
    ],
  },
  { title: 'Installation', url: '/installation' },
  { title: 'Tokens', url: '/tokens' },
  { title: 'Layout', url: '/layouts' },
  { title: 'Components', url: '/components' },
  { title: 'Blocks', url: '/blocks' },
  { title: 'Elements', url: '/elements' },
  { title: 'Inspiration', url: '/inspiration' },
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
