// .storybook/decorators/StoryDecorator.tsx
import type { Decorator } from '@storybook/react';
import { useEffect, ReactNode } from 'react';
import './StoryDecorator.scss';

interface ThemeWrapperProps {
  theme: string;
  children: ReactNode;
}
function ThemeWrapper({ theme, children }: ThemeWrapperProps) {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return <div className="sb-story-decorator">{children}</div>;
}

export const withStoryDecorator: Decorator = (Story, context) => {
  const theme = context.globals.theme as string;
  return (
    <ThemeWrapper theme={theme}>
      <Story />
    </ThemeWrapper>
  );
};
