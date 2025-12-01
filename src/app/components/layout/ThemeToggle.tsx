// components/ThemeToggle.tsx
'use client';

import { useTheme } from '@/context/ThemeContext';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <select
      value={theme}
      onChange={(e) => setTheme(e.target.value as 'blue' | 'green')}
    >
      <option value="blue">Blue</option>
      <option value="green">Green</option>
    </select>
  );
}
