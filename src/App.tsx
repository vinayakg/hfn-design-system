import { Separator } from '@/components/ui/separator';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { AppSidebar, type NavItem } from './components/core/app-sidebar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Install from './app/pages/Install';
import Home from './app/pages/Home';

const myMenu: NavItem[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Home', url: '/', isActive: false },
      { title: 'Installation', url: '/install', isActive: false },
    ],
  },
  {
    title: 'Components',
    items: [
      { title: 'Button', url: '/docs/button' },
      { title: 'Modal', url: '/docs/modal' },
    ],
  },
];

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar menuData={myMenu} />
      <SidebarInset>
        <header className="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="font-semibold">Design System</h1>
        </header>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/install" element={<Install />} />
          </Routes>
        </BrowserRouter>
      </SidebarInset>
    </SidebarProvider>
  );
}
