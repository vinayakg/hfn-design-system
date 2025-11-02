import { AppSidebar, type NavItem } from '@/components/core/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '../Header';

const myMenu: NavItem[] = [
  {
    title: 'Getting Started',
    items: [
      {
        title: 'Developers',
        url: '/getting-started#developers',
        isActive: false,
      },
      {
        title: 'Designers',
        url: '/getting-started#designers',
        isActive: false,
      },
      {
        title: 'Content writers',
        url: '/getting-started#content-writer',
        isActive: false,
      },
    ],
    url: '/getting-started',
  },
  { title: 'Installation', url: '/installation' },
  { title: 'Tokens', url: '/tokens' },
  { title: 'Layout', url: '/layouts' },
  { title: 'Core Components', url: '/components' },
  { title: 'Blocks', url: '/blocks' },
  { title: 'Elements', url: '/elements' },
  { title: 'Inspiration', url: '/inspiration' },
  { title: 'VSCode', url: '/vscode' },
  { title: 'Help', url: '/help' },
  { title: 'Report Issues', url: '/report-issues' },
];

interface SidebarLayoutProps {
  children: React.ReactNode;
}

export const SidebarLayout = ({ children }: SidebarLayoutProps) => (
  <SidebarProvider>
    <AppSidebar menuData={myMenu} />
    <SidebarInset>
      <Header />
      {children}
    </SidebarInset>
  </SidebarProvider>
);
