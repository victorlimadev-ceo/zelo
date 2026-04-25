/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E8F5E9',
          100: '#C8E6C9',
          200: '#A5D6A7',
          300: '#81C784',
          400: '#66BB6A',
          500: '#2E7D32',
          600: '#27632A',
          700: '#1B5E20',
          800: '#145A1E',
          900: '#0D4F1A',
        },
        background: '#F9FAFB',
        card: '#FFFFFF',
      },
    },
  },
  plugins: [],
};
