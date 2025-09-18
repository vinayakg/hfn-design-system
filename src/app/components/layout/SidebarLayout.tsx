import { AppSidebar, type NavItem } from '@/components/core/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '../Header';

const myMenu: NavItem[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Developers', url: '#', isActive: false },
      { title: 'Designers', url: '#', isActive: false },
      { title: 'Content writers', url: '#', isActive: false },
    ],
  },
  { title: 'Installation', url: '#' },
  { title: 'Tokens', url: '#' },
  { title: 'Layout', url: '#' },
  { title: 'Core Components', url: '#' },
  { title: 'Blocks', url: '#' },
  { title: 'Elements', url: '#' },
  { title: 'Inspiration', url: '#' },
  { title: 'VSCode', url: '#' },
  { title: 'Help', url: '#' },
  { title: 'Report Issues', url: '#' },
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
