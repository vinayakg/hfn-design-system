// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // Point at every file that might contain Tailwind class names
  content: [
    './src/**/*.{js,jsx,ts,tsx,mdx}', // JS/TSX/MDX in your src folder
    './components/**/*.{js,jsx,ts,tsx,mdx}', // if you have a components directory
    './stories/**/*.{js,jsx,ts,tsx,mdx}', // optional if you keep stories in /stories
  ],
  theme: {
    extend: {
      colors: {
        // these map your CSS-vars to tailwind keys
        primary: 'var(--theme-color-primary)',
        'notification-bg': 'var(--theme-notification-bg)',
      },
    },
  },
  plugins: [
    // if you use the forms plugin or other official plugins, add them here
    // require('@tailwindcss/forms'),
  ],
  // JIT is the default in v3+, arbitrary variants like data-[state=checked] work out of the box
  // but if you’re on Tailwind v2 you’d add:
  // mode: 'jit',
};
