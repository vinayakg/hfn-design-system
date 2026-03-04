// .storybook/manager.ts
import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'HFN Design System',
    brandUrl: '/',
    brandImage: '/logo-black.png',
    textColor: '#000',
    barTextColor: '#000',
  }),
});
