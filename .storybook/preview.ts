import type { Preview } from '@storybook/react';
import '../src/index.css';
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
          { value: 'primary', title: 'Primary (Royal Blue)' },
          { value: 'teel', title: 'Deep Teal' },
          { value: 'secondary', title: 'Secondary (Vivid Violet)' },
          { value: 'burugundy', title: 'Burugundy' },
          { value: 'warm', title: 'Warm' },
          { value: 'black', title: 'Black' },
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
