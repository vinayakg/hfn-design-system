import type { Preview } from '@storybook/react';
import '../src/index.css';
import '../src/style/utilities/index.scss';

const preview: Preview = {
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
