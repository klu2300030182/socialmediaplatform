/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        indus: {
          primary: '#4c1d95', // Purple from logo
          secondary: '#7c3aed',
          gradient: {
            from: '#f97316', // Orange
            via: '#ec4899', // Pink
            to: '#a855f7', // Purple
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    }
  },
  plugins: [],
};
