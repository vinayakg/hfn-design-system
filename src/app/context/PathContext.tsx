'use client';

import { createContext, useContext } from 'react';
import { useLocation } from 'react-router-dom';

const PathContext = createContext<string>('');

export const usePath = () => useContext(PathContext);

export const PathProvider = ({ children }: { children: React.ReactNode }) => {
  const { pathname, hash } = useLocation();

  const fullPath = hash ? `${pathname}${hash}` : pathname;

  return (
    <PathContext.Provider value={fullPath}>{children}</PathContext.Provider>
  );
};
