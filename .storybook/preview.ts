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
          { value: 'primary', title: 'Primary (blue)' },
          { value: 'primary-teel', title: 'Primary‐Teel' },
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
