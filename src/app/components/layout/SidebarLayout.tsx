import { AppSidebar, type NavItem } from '@/components/core/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '../Header';

const myMenu: NavItem[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Home', url: '/', isActive: false },
      { title: 'Installation', url: '/install', isActive: false },
    ],
  },
  {
    title: 'Typography',
    items: [
      { title: 'Headings', url: '/heading' },
      { title: 'Text', url: '/text' },
      { title: 'Icon', url: '/icons' },
      { title: 'Shadows', url: '/shadows' },
      { title: 'Spacing', url: '/spacing' },
    ],
  },
  {
    title: 'Core Component',
    items: [{ title: 'Button', url: '/core/button' }],
  },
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
