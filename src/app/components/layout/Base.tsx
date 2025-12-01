import React from 'react';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="w-full px-4 md:px-6 lg:px-8 py-6 pb-30 max-w-7xl mx-auto">
      {children}
    </div>
  );
};

export default Layout;
