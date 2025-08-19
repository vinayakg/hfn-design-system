// context/ThemeContext.tsx
import { createContext, useContext, useEffect, useState } from 'react';
import { themes, type ThemeName } from '@/lib/themes';

type ThemeContextType = {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<ThemeName>('blue');

  useEffect(() => {
    const vars = themes[theme];
    const root = document.documentElement;
    if (vars)
      Object.entries(vars).forEach(([key, val]) =>
        root.style.setProperty(key, val)
      );
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return context;
};
