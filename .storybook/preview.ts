import type { Preview } from '@storybook/react';
// import '../src/index.css';
import '../src/style/utilities/index.scss';
import './preview.css';
import { withStoryDecorator } from './decorators/StoryDecorator';

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Select theme',
      description: 'Global theme for components',
      defaultValue: 'primary',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'theme-primary', title: 'Primary' },
          { value: 'theme-secondary', title: 'Secondary' },
          { value: 'theme-teal', title: 'Teal' },
          { value: 'theme-burugundy', title: 'Burugundy' },
          { value: 'theme-warm', title: 'Warm' },
          { value: 'theme-black', title: 'Black' },
        ],
        showName: true,
      },
    },
  },
  decorators: [withStoryDecorator],
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    options: {
      storySort: {
        order: ['Introduction', 'Tokens', 'Layout', 'Components'],
      },
    },
  },
};

export default preview;
