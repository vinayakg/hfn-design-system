// lib/themes.ts
export const themes = {
  blue: {
    '--color-primary': 'var(--color-primary-200)',
    '--color-btn-primary': 'var(--color-primary-300)',
    '--color-btn-primary-hover': 'var(--color-primary-400)',
    '--color-btn-outline-hover': 'var(--color-primary-50)',
    '--color-text-primary': '#fff',
    '--color-border': 'var(--color-primary-75)',
    '--color-secondary': 'var(--color-secondary-300)',
  },
  green: {
    '--color-primary': 'var(--color-primary-teel-300)',
    '--color-btn-primary': 'var(--color-primary-teel-300)',
    '--color-btn-primary-hover': 'var(--color-primary-teel-400)',
    '--color-btn-outline-hover': 'var(--color-primary-teel-50)',
    '--color-text-primary': '#fff',
    '--color-border': 'var(--color-primary-teel-75)',
    '--color-secondary': 'var(--color-tertiary-300)',
  },
} as const;

export type ThemeName = keyof typeof themes;
