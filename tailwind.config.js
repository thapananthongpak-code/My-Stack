/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media',
  content: ['./src/app/**/*.{js,jsx,ts,tsx}', './src/components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#11181C', dark: '#ECEDEE' },
        surface: { DEFAULT: '#fff', dark: '#151718' },
        tint: { DEFAULT: '#0a7ea4', dark: '#fff' },
        card: { DEFAULT: '#F7F7FA', dark: '#1E2022' },
      },
    },
  },
  plugins: [],
};
