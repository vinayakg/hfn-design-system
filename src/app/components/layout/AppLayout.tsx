import * as React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { HFNSidebar } from '@/components/core/sidebar';
import { Header } from '../Header';
import { sidebarMenu } from '@/app/data/sidebarMenu';

export const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header – full width */}
      <Header onToggleSidebar={() => setSidebarOpen((o) => !o)} />

      {/* Body now scrollable: sidebar + content */}
      <main className="flex flex-1 overflow-auto min-h-0">
        {/* Sidebar */}
        <HFNSidebar
          menu={sidebarMenu}
          open={sidebarOpen}
          onOpenChange={setSidebarOpen}
          activePath={location.pathname}
          style={
            {
              '--sidebar-width': '16rem',
              '--sidebar-width-icon': '4rem',
              marginTop: '3rem',
            } as React.CSSProperties
          }
        />

        {/* Page content */}
        <div className="flex-1 p-4 min-w-0">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
