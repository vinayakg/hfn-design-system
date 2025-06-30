import type { ProcessOptions } from 'postcss';
import tailwindcss from '@tailwindcss/postcss';
import autoprefixer from 'autoprefixer';

const config = {
  plugins: {
    '@tailwindcss/postcss': tailwindcss(),
    autoprefixer: autoprefixer(),
  },
} as ProcessOptions;

export default config;
