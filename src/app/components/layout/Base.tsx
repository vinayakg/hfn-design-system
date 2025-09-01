import { ToasterProvider } from '@/components/core/toaster';
import React from 'react';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div>
      <ToasterProvider>{children}</ToasterProvider>
    </div>
  );
};

export default Layout;
